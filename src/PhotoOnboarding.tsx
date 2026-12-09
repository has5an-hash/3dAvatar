import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft, ArrowRight, Camera, Check, CircleAlert,
  CloudOff, LoaderCircle, LockKeyhole, ShieldCheck, Sparkles, Trash2,
  Upload, UserRound, X
} from 'lucide-react';
import { FaceLandmarker, FilesetResolver } from '@mediapipe/tasks-vision';
import { fitSelfie } from 'humanforge/human';
import type { HumanConfig, HumanPackage, Landmark } from 'humanforge/human';
import './photo-onboarding.css';

type PhotoSlotId = 'front' | 'left45' | 'right45' | 'leftProfile' | 'rightProfile';
interface PhotoSlot { id: PhotoSlotId; title: string; angle: string; description: string; optional?: boolean; }
interface PhotoQuality { faceDetected: boolean; notes: string[]; }
interface Props {
  pkg: HumanPackage;
  initialGender: 'male' | 'female';
  onComplete: (config: HumanConfig, gender: 'male' | 'female') => void;
  onSkip: () => void;
}

const PHOTO_SLOTS: PhotoSlot[] = [
  { id: 'front', title: 'روبه‌رو', angle: '۰°', description: 'مستقیم به دوربین نگاه کن؛ سر صاف و حالت صورت طبیعی باشد.' },
  { id: 'left45', title: 'زاویه چپ', angle: '۴۵°', description: 'صورت را حدود ۴۵ درجه به چپ بچرخان؛ هر دو چشم تا حدی دیده شوند.' },
  { id: 'right45', title: 'زاویه راست', angle: '۴۵°', description: 'صورت را حدود ۴۵ درجه به راست بچرخان و نور را ثابت نگه دار.' },
  { id: 'leftProfile', title: 'نیم‌رخ چپ', angle: '۹۰°', description: 'نمای نیم‌رخ چپ؛ خط پیشانی، بینی، لب و چانه واضح باشد.' },
  { id: 'rightProfile', title: 'نیم‌رخ راست', angle: 'حدود ۷۰°', description: 'صورت را به سمت راست خودت بچرخان تا نمای نیم‌رخ دیده شود.' }
];

const DB_NAME = 'avatar-studio-private-photos';
const STORE_NAME = 'photos';
const MAX_FILE_BYTES = 12 * 1024 * 1024;
const MAX_IMAGE_SIDE = 1280;

function openPhotoDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) return reject(new Error('ذخیره‌سازی محلی این مرورگر در دسترس نیست.'));
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(STORE_NAME)) request.result.createObjectStore(STORE_NAME);
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function getStoredPhoto(slot: PhotoSlotId): Promise<Blob | null> {
  const db = await openPhotoDb();
  try {
    return await new Promise((resolve, reject) => {
      const request = db.transaction(STORE_NAME, 'readonly').objectStore(STORE_NAME).get(slot);
      request.onsuccess = () => resolve((request.result as Blob | undefined) || null);
      request.onerror = () => reject(request.error);
    });
  } finally { db.close(); }
}

async function putStoredPhoto(slot: PhotoSlotId, blob: Blob): Promise<void> {
  const db = await openPhotoDb();
  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(blob, slot);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error || new Error('ذخیره عکس لغو شد.'));
    });
  } finally { db.close(); }
}

async function deleteStoredPhoto(slot?: PhotoSlotId): Promise<void> {
  const db = await openPhotoDb();
  try {
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      if (slot) tx.objectStore(STORE_NAME).delete(slot);
      else tx.objectStore(STORE_NAME).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } finally { db.close(); }
}

async function canvasFromBlob(blob: Blob): Promise<HTMLCanvasElement> {
  const bitmap = await createImageBitmap(blob, { imageOrientation: 'from-image' });
  const scale = Math.min(1, MAX_IMAGE_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) { bitmap.close(); throw new Error('مرورگر نتوانست تصویر را پردازش کند.'); }
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return canvas;
}

function calculateSharpness(canvas: HTMLCanvasElement): number {
  const width = 96, height = 96;
  const sample = document.createElement('canvas');
  sample.width = width;
  sample.height = height;
  const context = sample.getContext('2d', { willReadFrequently: true });
  if (!context) return 0;
  context.drawImage(canvas, 0, 0, width, height);
  const pixels = context.getImageData(0, 0, width, height).data;
  const gray = new Float32Array(width * height);
  for (let i = 0; i < gray.length; i++) {
    const p = i * 4;
    gray[i] = 0.299 * pixels[p] + 0.587 * pixels[p + 1] + 0.114 * pixels[p + 2];
  }
  let sum = 0, sumSquared = 0, count = 0;
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const i = y * width + x;
      const laplacian = gray[i - width] + gray[i + width] + gray[i - 1] + gray[i + 1] - 4 * gray[i];
      sum += laplacian;
      sumSquared += laplacian * laplacian;
      count++;
    }
  }
  const mean = sum / Math.max(1, count);
  return Math.max(0, sumSquared / Math.max(1, count) - mean * mean);
}

function inspectCanvas(canvas: HTMLCanvasElement, slot: PhotoSlotId, detector: FaceLandmarker | null): PhotoQuality {
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) return { faceDetected: false, notes: ['خواندن تصویر ناموفق بود.'] };
  const image = context.getImageData(0, 0, canvas.width, canvas.height);
  let brightness = 0;
  let samples = 0;
  for (let i = 0; i < image.data.length; i += 4 * 48) {
    brightness += 0.299 * image.data[i] + 0.587 * image.data[i + 1] + 0.114 * image.data[i + 2];
    samples++;
  }
  brightness /= Math.max(1, samples);
  const notes: string[] = [];
  let landmarks: Landmark[] | undefined;
  if (detector) {
    try { landmarks = detector.detectForVideo(canvas, performance.now()).faceLandmarks?.[0] as Landmark[] | undefined; } catch { landmarks = undefined; }
  }
  {
    if (!detector) {
      notes.push('موتور تشخیص هنوز آماده نیست؛ بررسی چهره پس از بارگذاری مدل انجام می‌شود.');
    } else if (!landmarks || landmarks.length < 468) {
      notes.push(slot === 'front'
        ? 'چهره شناسایی نشد؛ مستقیم رو به دوربین بایست و چیزی جلوی صورت نباشد.'
        : 'چهره کامل شناسایی نشد؛ در صورت نیاز این زاویه را دوباره ثبت کن.');
    } else {
      const xs = landmarks.map((point) => point.x);
      const faceWidth = Math.max(...xs) - Math.min(...xs);
      const centerX = (Math.max(...xs) + Math.min(...xs)) / 2;
      if (faceWidth < 0.19) notes.push('صورت در کادر کوچک است؛ دوربین را کمی نزدیک‌تر کن.');
      if (centerX < 0.27 || centerX > 0.73) notes.push('صورت را به مرکز کادر نزدیک‌تر کن.');
      const nose = landmarks[1], eyeA = landmarks[33], eyeB = landmarks[263];
      const eyeDistance = Math.max(0.001, Math.abs(eyeB.x - eyeA.x));
      const yaw = Math.abs(nose.x - (eyeA.x + eyeB.x) / 2) / eyeDistance;
      if (slot === 'front' && yaw > 0.19) notes.push('برای عکس اصلی، صورت را مستقیم‌تر رو به دوربین بگیر.');
      if ((slot === 'left45' || slot === 'right45') && yaw < 0.055) notes.push('برای این نما، سر را کمی بیشتر به یک سمت بچرخان.');
      if ((slot === 'leftProfile' || slot === 'rightProfile') && yaw < 0.12) notes.push('برای نیم‌رخ، صورت را بیشتر به پهلو بچرخان.');
    }
  }
  if (brightness < 48) notes.push('نور تصویر کم است؛ روبه‌روی نور ملایم قرار بگیر.');
  if (brightness > 218) notes.push('نور تصویر زیاد است؛ از نور مستقیم دور شو.');
  if (canvas.width < 512 || canvas.height < 512) notes.push('وضوح عکس پایین است؛ تصویر باکیفیت‌تری انتخاب کن.');
  if (calculateSharpness(canvas) < 24) notes.push('تصویر کمی تار است؛ گوشی را ثابت نگه دار و دوباره عکس بگیر.');
  return { faceDetected: Boolean(landmarks && landmarks.length >= 468), notes };
}

async function fitFromFrontPhoto(
  pkg: HumanPackage,
  blob: Blob,
  detector: FaceLandmarker,
  gender: 'male' | 'female'
): Promise<HumanConfig> {
  const source = await canvasFromBlob(blob);
  const initial = detector.detectForVideo(source, performance.now()).faceLandmarks?.[0] as Landmark[] | undefined;
  if (!initial || initial.length < 468) {
    throw new Error('در عکس روبه‌رو چهره واضحی پیدا نشد. عکس را با نور بهتر و نمای مستقیم دوباره ثبت کن.');
  }
  const xs = initial.map((point) => point.x * source.width);
  const ys = initial.map((point) => point.y * source.height);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const faceWidth = maxX - minX, faceHeight = maxY - minY;
  const side = Math.max(faceWidth, faceHeight) * 1.8;
  const cropX = Math.max(0, Math.min(source.width - 1, minX + faceWidth / 2 - side / 2));
  const cropY = Math.max(0, Math.min(source.height - 1, minY + faceHeight / 2 - side / 2));
  const cropWidth = Math.max(1, Math.min(source.width - cropX, side));
  const cropHeight = Math.max(1, Math.min(source.height - cropY, side));
  const crop = document.createElement('canvas');
  crop.width = Math.max(1, Math.round(cropWidth));
  crop.height = Math.max(1, Math.round(cropHeight));
  const context = crop.getContext('2d', { willReadFrequently: true });
  if (!context) throw new Error('آماده‌سازی تصویر چهره ناموفق بود.');
  context.drawImage(source, cropX, cropY, cropWidth, cropHeight, 0, 0, crop.width, crop.height);
  const refined = detector.detectForVideo(crop, performance.now()).faceLandmarks?.[0] as Landmark[] | undefined;
  const useCrop = Boolean(refined && refined.length >= 468);
  const fitCanvas = useCrop ? crop : source;
  const landmarks = useCrop ? refined as Landmark[] : initial;
  const fitContext = fitCanvas.getContext('2d', { willReadFrequently: true });
  if (!fitContext) throw new Error('خواندن تصویر چهره ناموفق بود.');
  const pixels = fitContext.getImageData(0, 0, fitCanvas.width, fitCanvas.height);
  const result = fitSelfie(
    pkg,
    landmarks,
    { width: fitCanvas.width, height: fitCanvas.height },
    { width: fitCanvas.width, height: fitCanvas.height, data: pixels.data },
    { hints: { gender: gender === 'male' ? 1 : 0 } }
  );
  return result.config;
}

export function PhotoOnboarding({ pkg, initialGender, onComplete, onSkip }: Props) {
  const [currentSlot, setCurrentSlot] = useState<PhotoSlotId>('front');
  const [gender, setGender] = useState<'male' | 'female'>(initialGender);
  const [photoUrls, setPhotoUrls] = useState<Partial<Record<PhotoSlotId, string>>>({});
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [engineStatus, setEngineStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [engineError, setEngineError] = useState('');
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [liveFace, setLiveFace] = useState(false);
  const [scanMessage, setScanMessage] = useState('برای شروع، اجازه استفاده از دوربین را بده.');
  const [scanCapturedCount, setScanCapturedCount] = useState(0);
  const [stableProgress, setStableProgress] = useState(0);
  const [scanComplete, setScanComplete] = useState(false);
  const [busy, setBusy] = useState(false);
  const [fitError, setFitError] = useState('');
  const [fitConfig, setFitConfig] = useState<HumanConfig | null>(null);
  const [storageWarning, setStorageWarning] = useState('');
  const detectorRef = useRef<FaceLandmarker | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const blobsRef = useRef<Partial<Record<PhotoSlotId, Blob>>>({});
  const urlsRef = useRef<Partial<Record<PhotoSlotId, string>>>({});
  const stableFramesRef = useRef(0);
  const captureLockRef = useRef(false);
  const lastVideoTimestampRef = useRef(0);

  const activeSlot = PHOTO_SLOTS.find((slot) => slot.id === currentSlot) || PHOTO_SLOTS[0];
  const slotIndex = PHOTO_SLOTS.findIndex((slot) => slot.id === currentSlot);
  const guideDirection = currentSlot === 'left45' || currentSlot === 'leftProfile'
    ? 'left'
    : currentSlot === 'right45' || currentSlot === 'rightProfile'
      ? 'right'
      : 'front';
  const guideText = currentSlot === 'front'
    ? 'مستقیم به دوربین نگاه کن'
    : currentSlot === 'left45'
      ? 'سرت را کمی به چپ خودت بچرخان'
      : currentSlot === 'right45'
        ? 'سرت را کمی به راست خودت بچرخان'
        : currentSlot === 'leftProfile'
          ? 'نیم‌رخ چپ خودت را نشان بده'
          : 'نیم‌رخ راست خودت را نشان بده';
  const capturedCount = PHOTO_SLOTS.filter((slot) => photoUrls[slot.id]).length;
  const progressPercent = Math.min(100, Math.round(scanCapturedCount / PHOTO_SLOTS.length * 100));

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setCameraOpen(false);
    setLiveFace(false);
    setStableProgress(0);
    stableFramesRef.current = 0;
  };

  useEffect(() => {
    let cancelled = false;
    const init = async () => {
      try {
        const base = import.meta.env.BASE_URL;
        const fileset = await FilesetResolver.forVisionTasks(base + 'models/mediapipe/wasm');
        const common = {
          runningMode: 'VIDEO' as const,
          numFaces: 1,
          minFaceDetectionConfidence: 0.55,
          minFacePresenceConfidence: 0.55,
          minTrackingConfidence: 0.5
        };
        let detector: FaceLandmarker;
        try {
          detector = await FaceLandmarker.createFromOptions(fileset, {
            ...common,
            baseOptions: { modelAssetPath: base + 'models/face_landmarker.task', delegate: 'GPU' }
          });
        } catch {
          detector = await FaceLandmarker.createFromOptions(fileset, {
            ...common,
            baseOptions: { modelAssetPath: base + 'models/face_landmarker.task', delegate: 'CPU' }
          });
        }
        if (cancelled) { detector.close(); return; }
        detectorRef.current = detector;
        setEngineStatus('ready');
        setScanMessage('موتور آماده است؛ برای شروع اسکن زنده، دکمه شروع را بزن.');
      } catch (error) {
        if (cancelled) return;
        setEngineStatus('error');
        setEngineError(error instanceof Error ? error.message : 'بارگذاری موتور تشخیص چهره ناموفق بود.');
      }
    };
    void init();
    return () => {
      cancelled = true;
      detectorRef.current?.close();
      detectorRef.current = null;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const restore = async () => {
      const restored: Partial<Record<PhotoSlotId, string>> = {};
      const blobs: Partial<Record<PhotoSlotId, Blob>> = {};
      try {
        for (const slot of PHOTO_SLOTS) {
          const blob = await getStoredPhoto(slot.id);
          if (blob) { blobs[slot.id] = blob; restored[slot.id] = URL.createObjectURL(blob); }
        }
      } catch {
        setStorageWarning('فضای عکس‌های محلی در دسترس نیست؛ عکس‌ها فقط تا پایان این نشست نگهداری می‌شوند.');
      }
      if (cancelled) {
        Object.values(restored).forEach((url) => url && URL.revokeObjectURL(url));
        return;
      }
      blobsRef.current = blobs;
      urlsRef.current = restored;
      setPhotoUrls(restored);
      const count = PHOTO_SLOTS.filter((slot) => blobs[slot.id]).length;
      setScanCapturedCount(count);
      const firstMissing = PHOTO_SLOTS.find((slot) => !blobs[slot.id]);
      if (firstMissing) setCurrentSlot(firstMissing.id);
      if (count === PHOTO_SLOTS.length) {
        setScanComplete(true);
        setScanMessage('هر پنج نمای چهره قبلاً ثبت شده‌اند. می‌توانی آواتار را از عکس‌های ذخیره‌شده بسازی یا اسکن تازه‌ای شروع کنی.');
      }
    };
    void restore();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!cameraOpen || !streamRef.current || !videoRef.current) return;
    videoRef.current.srcObject = streamRef.current;
    void videoRef.current.play().catch(() => setCameraError('پخش تصویر دوربین در مرورگر ممکن نشد.'));
  }, [cameraOpen]);

  const savePhoto = async (slot: PhotoSlotId, blob: Blob) => {
    const old = urlsRef.current[slot];
    if (old) URL.revokeObjectURL(old);
    urlsRef.current[slot] = URL.createObjectURL(blob);
    blobsRef.current[slot] = blob;
    setPhotoUrls({ ...urlsRef.current });
    setFitConfig(null);
    setFitError('');
    try {
      await putStoredPhoto(slot, blob);
      setStorageWarning('');
    } catch {
      setStorageWarning('ذخیره دائمی عکس در این مرورگر ممکن نشد؛ عکس تا پایان نشست در حافظه می‌ماند.');
    }
  };

  const clearPhotos = async (ask = true) => {
    if (ask && !window.confirm('تمام عکس‌های ذخیره‌شده این پروژه از همین مرورگر حذف شوند؟')) return false;
    Object.values(urlsRef.current).forEach((url) => url && URL.revokeObjectURL(url));
    urlsRef.current = {};
    blobsRef.current = {};
    setPhotoUrls({});
    setScanCapturedCount(0);
    setScanComplete(false);
    setFitConfig(null);
    setFitError('');
    try {
      await deleteStoredPhoto();
      setStorageWarning('');
      return true;
    } catch {
      setStorageWarning('حذف کامل عکس‌ها از فضای مرورگر ممکن نشد.');
      return false;
    }
  };

  const startScan = async () => {
    if (!privacyAccepted) {
      setScanMessage('برای پردازش محلی تصاویر، ابتدا تأیید حریم خصوصی را فعال کن.');
      return;
    }
    if (engineStatus !== 'ready') {
      setCameraError(engineStatus === 'error' ? engineError : 'موتور تشخیص هنوز آماده نشده است.');
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError('دوربین در این مرورگر یا اتصال فعلی در دسترس نیست. از عکس جایگزین استفاده کن.');
      return;
    }
    const existing = PHOTO_SLOTS.filter((slot) => blobsRef.current[slot.id]).length;
    if (existing === PHOTO_SLOTS.length) {
      const confirmed = window.confirm('هر پنج زاویه قبلاً ثبت شده‌اند. اسکن جدید، عکس‌های قبلی را جایگزین می‌کند. ادامه می‌دهی؟');
      if (!confirmed) return;
      await clearPhotos(false);
      setCurrentSlot('front');
    } else {
      const firstMissing = PHOTO_SLOTS.find((slot) => !blobsRef.current[slot.id]);
      if (firstMissing) setCurrentSlot(firstMissing.id);
    }
    try {
      setCameraError('');
      setFitConfig(null);
      setFitError('');
      setScanComplete(false);
      stableFramesRef.current = 0;
      captureLockRef.current = false;
      lastVideoTimestampRef.current = 0;
      setStableProgress(0);
      setScanCapturedCount(PHOTO_SLOTS.filter((slot) => blobsRef.current[slot.id]).length);
      streamRef.current = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: { ideal: 'user' },
          width: { ideal: 1280 },
          height: { ideal: 1280 },
          frameRate: { ideal: 30, max: 30 }
        }
      });
      setScanMessage('دوربین فعال شد؛ صورتت را در مرکز قاب قرار بده.');
      setCameraOpen(true);
    } catch (error) {
      setCameraError(error instanceof Error ? error.message : 'دسترسی به دوربین ممکن نشد.');
    }
  };

  const fitAvatar = async () => {
    const front = blobsRef.current.front;
    const detector = detectorRef.current;
    if (!front || !detector) {
      setFitError('عکس روبه‌رو در دسترس نیست. ابتدا اسکن را کامل کن.');
      return;
    }
    setBusy(true);
    setFitError('');
    setScanMessage('در حال ساخت آواتار از تصویر ثبت‌شده، روی همین دستگاه...');
    try {
      const fitted = await fitFromFrontPhoto(pkg, front, detector, gender);
      setFitConfig(fitted);
      setScanMessage('تطبیق اولیه انجام شد. نتیجه را بررسی کن.');
    } catch (error) {
      setFitError(error instanceof Error ? error.message : 'تطبیق چهره ناموفق بود.');
    } finally {
      setBusy(false);
    }
  };

  const handleFallbackFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/') || file.size > MAX_FILE_BYTES) {
      setCameraError('فایل باید یک عکس معتبر با حجم کمتر از ۱۲ مگابایت باشد.');
      return;
    }
    if (!privacyAccepted) {
      setCameraError('ابتدا تأیید حریم خصوصی را فعال کن.');
      return;
    }
    setBusy(true);
    setCameraError('');
    try {
      const canvas = await canvasFromBlob(file);
      const quality = inspectCanvas(canvas, 'front', detectorRef.current);
      if (!quality.faceDetected) throw new Error('در عکس انتخاب‌شده چهره واضحی پیدا نشد.');
      await savePhoto('front', file);
      setScanCapturedCount(1);
      setScanComplete(true);
      await fitAvatar();
    } catch (error) {
      setCameraError(error instanceof Error ? error.message : 'پردازش عکس ناموفق بود.');
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (!cameraOpen || engineStatus !== 'ready' || !detectorRef.current) return;
    let animationFrame = 0;
    let lastProcessTime = 0;
    const sampleCanvas = document.createElement('canvas');
    sampleCanvas.width = 96;
    sampleCanvas.height = 96;
    const sampleContext = sampleCanvas.getContext('2d', { willReadFrequently: true });
    const requiredStableFrames = 8;

    const scanFrame = (time: number) => {
      const video = videoRef.current;
      if (time - lastProcessTime >= 180 && video && video.readyState >= 2 && video.videoWidth > 0) {
        lastProcessTime = time;
        try {
          const timestamp = Math.max(time, lastVideoTimestampRef.current + 1);
          lastVideoTimestampRef.current = timestamp;
          const result = detectorRef.current?.detectForVideo(video, timestamp);
          const landmarks = result?.faceLandmarks?.[0] as Landmark[] | undefined;
          if (!landmarks || landmarks.length < 468) {
            stableFramesRef.current = 0;
            setStableProgress(0);
            setLiveFace(false);
            setScanMessage('صورت را داخل قاب قرار بده؛ بهتر است تنها یک نفر جلوی دوربین باشد.');
          } else {
            setLiveFace(true);
            const xs = landmarks.map((point) => point.x);
            const ys = landmarks.map((point) => point.y);
            const minX = Math.min(...xs), maxX = Math.max(...xs);
            const minY = Math.min(...ys), maxY = Math.max(...ys);
            const faceWidth = maxX - minX;
            const faceHeight = maxY - minY;
            const centerX = (minX + maxX) / 2;
            const eyeA = landmarks[33], eyeB = landmarks[263], nose = landmarks[1];
            const eyeDistance = Math.max(0.001, Math.abs(eyeB.x - eyeA.x));
            const yaw = (nose.x - (eyeA.x + eyeB.x) / 2) / eyeDistance;

            let poseReady = false;
            let instruction = '';
            if (currentSlot === 'front') {
              poseReady = Math.abs(yaw) < 0.12;
              instruction = poseReady ? 'عالیه؛ مستقیم نگاه کن و ثابت بمان.' : 'مستقیم رو به دوربین نگاه کن.';
            } else if (currentSlot === 'left45') {
              poseReady = yaw >= 0.13 && yaw <= 0.52;
              instruction = yaw < 0.13 ? 'سرت را کمی به سمت چپ خودت بچرخان.' : yaw > 0.52 ? 'کمی به روبه‌رو برگرد.' : 'زاویه عالی است؛ ثابت بمان.';
            } else if (currentSlot === 'right45') {
              poseReady = yaw <= -0.13 && yaw >= -0.52;
              instruction = yaw > -0.13 ? 'سرت را کمی به سمت راست خودت بچرخان.' : yaw < -0.52 ? 'کمی به روبه‌رو برگرد.' : 'زاویه عالی است؛ ثابت بمان.';
            } else if (currentSlot === 'leftProfile') {
              poseReady = yaw > 0.48;
              instruction = poseReady ? 'نیم‌رخ چپ مناسب است؛ ثابت بمان.' : 'بیشتر به سمت چپ خودت بچرخان.';
            } else {
              poseReady = yaw < -0.48;
              instruction = poseReady ? 'نیم‌رخ راست مناسب است؛ ثابت بمان.' : 'بیشتر به سمت راست خودت بچرخان.';
            }

            let qualityReady = true;
            if (faceWidth < (currentSlot.includes('Profile') ? 0.11 : 0.17)) {
              qualityReady = false;
              instruction = 'کمی به دوربین نزدیک‌تر شو تا جزئیات صورت ثبت شوند.';
            } else if (centerX < 0.22 || centerX > 0.78 || minY < 0.03 || maxY > 0.97) {
              qualityReady = false;
              instruction = 'صورتت را در مرکز قاب و کامل داخل کادر قرار بده.';
            } else if (sampleContext) {
              sampleContext.clearRect(0, 0, 96, 96);
              sampleContext.drawImage(
                video,
                Math.max(0, minX * video.videoWidth),
                Math.max(0, minY * video.videoHeight),
                Math.max(1, faceWidth * video.videoWidth),
                Math.max(1, faceHeight * video.videoHeight),
                0, 0, 96, 96
              );
              const pixels = sampleContext.getImageData(0, 0, 96, 96).data;
              let brightness = 0;
              for (let i = 0; i < pixels.length; i += 4) {
                brightness += 0.299 * pixels[i] + 0.587 * pixels[i + 1] + 0.114 * pixels[i + 2];
              }
              brightness /= (96 * 96);
              const sharpness = calculateSharpness(sampleCanvas);
              if (brightness < 48) {
                qualityReady = false;
                instruction = 'نور محیط کم است؛ روبه‌روی یک نور ملایم قرار بگیر.';
              } else if (brightness > 220) {
                qualityReady = false;
                instruction = 'نور مستقیم زیاد است؛ کمی از منبع نور فاصله بگیر.';
              } else if (sharpness < 14) {
                qualityReady = false;
                instruction = 'تصویر کمی تار است؛ گوشی را ثابت نگه دار.';
              }
            }

            const ready = poseReady && qualityReady;
            if (ready) {
              stableFramesRef.current += 1;
              const progress = Math.min(100, Math.round(stableFramesRef.current / requiredStableFrames * 100));
              setStableProgress(progress);
              setScanMessage(progress >= 100 ? 'حالت مناسب است؛ عکس به‌صورت خودکار ثبت می‌شود...' : instruction + ' چند لحظه ثابت بمان.');
            } else {
              stableFramesRef.current = 0;
              setStableProgress(0);
              setScanMessage(instruction);
            }

            if (stableFramesRef.current >= requiredStableFrames && !captureLockRef.current) {
              captureLockRef.current = true;
              setScanMessage('عالیه! در حال ثبت خودکار نمای ' + activeSlot.title + '...');
              void (async () => {
                try {
                  const captureCanvas = document.createElement('canvas');
                  captureCanvas.width = video.videoWidth;
                  captureCanvas.height = video.videoHeight;
                  const captureContext = captureCanvas.getContext('2d');
                  if (!captureContext) throw new Error('ثبت تصویر دوربین ممکن نشد.');
                  captureContext.drawImage(video, 0, 0, captureCanvas.width, captureCanvas.height);
                  const blob = await new Promise<Blob | null>((resolve) => captureCanvas.toBlob(resolve, 'image/jpeg', 0.95));
                  if (!blob) throw new Error('ساخت فایل عکس ناموفق بود.');
                  await savePhoto(currentSlot, blob);
                  setScanCapturedCount((count) => Math.min(PHOTO_SLOTS.length, count + 1));
                  const nextSlot = PHOTO_SLOTS[slotIndex + 1];
                  if (nextSlot) {
                    setScanMessage('نمای ' + activeSlot.title + ' ثبت شد. حالا ' + nextSlot.description);
                    setCurrentSlot(nextSlot.id);
                    stableFramesRef.current = 0;
                    setStableProgress(0);
                  } else {
                    setScanMessage('هر پنج نمای چهره ثبت شد. دوربین بسته می‌شود و آواتار در حال آماده‌سازی است...');
                    setScanComplete(true);
                    stopCamera();
                    setBusy(true);
                    try {
                      const front = blobsRef.current.front;
                      if (!front || !detectorRef.current) throw new Error('عکس اصلی یا موتور تشخیص در دسترس نیست.');
                      const fitted = await fitFromFrontPhoto(pkg, front, detectorRef.current, gender);
                      setFitConfig(fitted);
                      setScanMessage('تطبیق اولیه انجام شد. نتیجه را بررسی کن.');
                    } catch (error) {
                      setFitError(error instanceof Error ? error.message : 'ساخت آواتار ناموفق بود.');
                      setScanMessage('اسکن تمام شد، اما تطبیق آواتار نیاز به تلاش دوباره دارد.');
                    } finally {
                      setBusy(false);
                    }
                  }
                } catch (error) {
                  setScanMessage(error instanceof Error ? error.message : 'ثبت خودکار عکس ناموفق بود؛ دوباره ثابت بمان.');
                  stableFramesRef.current = 0;
                  setStableProgress(0);
                } finally {
                  captureLockRef.current = false;
                }
              })();
            }
          }
        } catch (error) {
          stableFramesRef.current = 0;
          setStableProgress(0);
          setScanMessage(error instanceof Error ? 'خطا در تحلیل تصویر زنده: ' + error.message : 'تحلیل تصویر زنده ناموفق بود.');
        }
      }
      animationFrame = requestAnimationFrame(scanFrame);
    };

    animationFrame = requestAnimationFrame(scanFrame);
    return () => cancelAnimationFrame(animationFrame);
  }, [cameraOpen, engineStatus, currentSlot, slotIndex, activeSlot.title, activeSlot.description, pkg, gender]);

  useEffect(() => () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    detectorRef.current?.close();
    Object.values(urlsRef.current).forEach((url) => url && URL.revokeObjectURL(url));
  }, []);

  const removeAllPhotos = async () => {
    if (!window.confirm('تمام عکس‌های ذخیره‌شده این پروژه از همین مرورگر حذف شوند؟')) return;
    const cleared = await clearPhotos(false);
    if (cleared) setScanMessage('تمام عکس‌ها از این مرورگر حذف شدند.');
  };

  return (
    <main className="photo-onboarding" dir="rtl">
      <header className="photo-topbar">
        <div className="photo-brand">
          <div className="photo-brand-mark"><Sparkles size={20} /></div>
          <div><strong>استودیوی آواتار</strong><span>اسکن زنده چهره با دوربین</span></div>
          <span className="photo-beta">نسخه آزمایشی</span>
        </div>
        <button type="button" className="photo-skip-button" onClick={onSkip}>فعلاً رد می‌کنم <ArrowLeft size={16} /></button>
      </header>

      <section className="photo-intro">
        <div>
          <span className="photo-kicker">LIVE FACE SCAN</span>
          <h1>فقط جلوی دوربین بایست؛ <em>بقیه‌اش خودکار است.</em></h1>
          <p>دوربین را یک‌بار روشن کن. راهنما زاویه سر را تشخیص می‌دهد، عکس‌ها را در لحظه مناسب خودکار ثبت می‌کند و در پایان آواتار اولیه را می‌سازد.</p>
          <div className="photo-benefits">
            <span><ShieldCheck size={15} /> پردازش روی دستگاه</span>
            <span><CloudOff size={15} /> بدون آپلود عکس</span>
            <span><Sparkles size={15} /> ثبت خودکار زاویه‌ها</span>
          </div>
        </div>
        <div className="photo-intro-art" aria-hidden="true">
          <div className="photo-orbit orbit-one" /><div className="photo-orbit orbit-two" />
          <div className="photo-art-core"><Camera size={68} strokeWidth={1.1} /></div>
          <span className="photo-art-tag tag-front">LIVE</span><span className="photo-art-tag tag-side">AUTO CAPTURE</span><span className="photo-art-tag tag-scan">5 ANGLES</span>
        </div>
      </section>

      <section className="photo-progress-panel">
        <div className="photo-progress-copy">
          <div><strong>پیشرفت اسکن زنده</strong><span>{scanCapturedCount.toLocaleString('fa-IR')} از ۵ زاویه ثبت شده</span></div>
          <b>{progressPercent.toLocaleString('fa-IR')}٪</b>
        </div>
        <div className="photo-progress-track"><span style={{ width: progressPercent + '%' }} /></div>
      </section>

      <div className="photo-main-grid">
        <aside className="photo-angle-panel">
          <div className="photo-panel-heading"><div><span className="photo-kicker">SCAN SEQUENCE</span><h2>مراحل ثبت خودکار</h2></div><span>۵ نما</span></div>
          <div className="photo-angle-list">
            {PHOTO_SLOTS.map((slot, index) => {
              const isCurrent = currentSlot === slot.id && !scanComplete;
              const isDone = Boolean(photoUrls[slot.id]);
              return (
                <div key={slot.id} className={'photo-angle-item' + (isCurrent ? ' active' : '') + (isDone ? ' completed' : '')}>
                  <span className="photo-angle-thumb">{photoUrls[slot.id] ? <img src={photoUrls[slot.id]} alt="" /> : new Intl.NumberFormat('fa-IR').format(index + 1)}{isDone ? <i><Check size={12} /></i> : null}</span>
                  <span className="photo-angle-text"><strong>{slot.title}</strong><small>{isDone ? 'ثبت شد' : isCurrent ? 'در حال اسکن' : slot.angle}</small></span>
                  {isDone ? <Check size={15} /> : isCurrent && cameraOpen ? <span className="photo-angle-live-dot" /> : null}
                </div>
              );
            })}
          </div>
          <div className="photo-angle-note"><CircleAlert size={16} /><p>سر را آرام بچرخان و هر بار چند لحظه ثابت بمان. سیستم فقط وقتی زاویه، نور و وضوح مناسب باشند عکس می‌گیرد.</p></div>
        </aside>

        <section className="photo-capture-panel">
          <div className="photo-capture-heading">
            <div><span className="photo-kicker">{cameraOpen ? 'LIVE CAMERA • STEP ' + String(slotIndex + 1).padStart(2, '0') : 'CAMERA SCAN'}</span><h2>{cameraOpen ? activeSlot.title : scanComplete ? 'اسکن چهره کامل شد' : 'آماده شروع اسکن'}</h2><p>{cameraOpen ? activeSlot.description : scanComplete ? 'پنج نمای چهره با دوربین ثبت شده‌اند.' : 'با یک بار اجازه دسترسی، تمام نماها پشت سر هم و خودکار ثبت می‌شوند.'}</p></div>
            <span className={'photo-slot-status' + (scanComplete ? ' ready' : '')}>{scanComplete ? 'تکمیل شد' : cameraOpen ? 'دوربین روشن' : 'در انتظار شروع'}</span>
          </div>

          <div className={'photo-camera-frame' + (cameraOpen ? ' camera-active' : '') + (scanComplete ? ' has-photo' : '')}>
            {cameraOpen ? <>
              <video ref={videoRef} autoPlay muted playsInline />
              <div className="photo-camera-overlay">
                <div className={'photo-face-guide pose-' + currentSlot}>
                  <svg className={'photo-guide-head pose-' + currentSlot} viewBox="0 0 160 210" aria-hidden="true">
                    <path className="photo-guide-head-outline" d="M80 12 C48 12 28 37 28 75 L28 91 C28 128 46 154 65 165 L65 190 L95 190 L95 165 C114 154 132 128 132 91 L132 75 C132 37 112 12 80 12Z" />
                    <path className="photo-guide-ear" d="M29 82 C12 73 12 111 33 116 M131 82 C148 73 148 111 127 116" />
                    <path className="photo-guide-eye-line" d="M42 83 Q60 76 74 83 M86 83 Q100 76 118 83" />
                    <path className="photo-guide-center-line" d="M80 32 L80 145" />
                    <path className="photo-guide-nose-line" d="M80 84 L74 112 Q80 117 87 112" />
                    <path className="photo-guide-mouth-line" d="M62 132 Q80 138 98 132" />
                  </svg>
                  <span className="photo-guide-target" />
                </div>
                <div className={'photo-guide-prompt direction-' + guideDirection}>
                  {guideDirection === 'left' ? <ArrowRight size={26} strokeWidth={3} /> : guideDirection === 'right' ? <ArrowLeft size={26} strokeWidth={3} /> : <Camera size={20} />}
                  <strong>{guideText}</strong>
                </div>
                <span className={'photo-live-status' + (liveFace ? ' detected' : '')}><i />{liveFace ? 'چهره شناسایی شد' : 'در انتظار شناسایی چهره'}</span>
              </div>
            </> : scanComplete ? <>
              <div className="photo-scan-complete-art"><div><Check size={42} /></div><strong>۵ زاویه با موفقیت ثبت شد</strong><span>عکس‌ها به‌صورت محلی ذخیره شده‌اند.</span></div>
            </> : <div className="photo-empty-state"><div className="photo-empty-icon"><Camera size={30} /></div><strong>آماده ثبت زنده تصاویر</strong><span>دوربین را روشن کن؛ نیازی به فشردن دکمه عکس‌برداری نیست.</span></div>}
          </div>

          {cameraOpen ? <div className="photo-auto-status">
            <div className="photo-auto-status-line"><span className="photo-auto-pulse" /> <strong>{scanMessage}</strong></div>
            <div className="photo-stability-track"><span style={{ width: stableProgress + '%' }} /></div>
            <small>{stableProgress > 0 ? 'ثابت نگه داشتن سر: ' + stableProgress.toLocaleString('fa-IR') + '٪' : 'منتظر قرار گرفتن در زاویه صحیح...'}</small>
          </div> : <div className="photo-inline-notice">{scanMessage}</div>}

          <div className="photo-capture-actions">
            {cameraOpen ? <button type="button" className="photo-secondary-action" onClick={stopCamera}><X size={16} /> توقف اسکن</button> : scanComplete ? <>
              <button type="button" className="photo-primary-action" onClick={() => void fitAvatar()} disabled={busy || engineStatus !== 'ready'}>
                {busy ? <LoaderCircle size={17} className="photo-spin" /> : <Sparkles size={17} />}{busy ? 'در حال ساخت...' : 'ساخت دوباره آواتار'}
              </button>
              <button type="button" className="photo-secondary-action" onClick={() => void startScan()} disabled={busy || engineStatus !== 'ready'}>اسکن مجدد</button>
            </> : <>
              <button type="button" className="photo-primary-action" onClick={() => void startScan()} disabled={!privacyAccepted || engineStatus !== 'ready' || busy}>
                {engineStatus === 'loading' ? <LoaderCircle size={17} className="photo-spin" /> : <Camera size={17} />}
                {engineStatus === 'loading' ? 'آماده‌سازی دوربین...' : 'شروع اسکن خودکار'}
              </button>
              {cameraError ? <button type="button" className="photo-secondary-action" onClick={() => fileInputRef.current?.click()} disabled={!privacyAccepted || busy}><Upload size={16} /> عکس جایگزین</button> : null}
              <input ref={fileInputRef} className="photo-file-input" type="file" accept="image/jpeg,image/png,image/webp" capture="user" onChange={(event) => void handleFallbackFile(event)} />
            </>}
          </div>

          {cameraError ? <div className="photo-inline-error"><CircleAlert size={15} />{cameraError}</div> : null}
          {fitError ? <div className="photo-fit-error"><CircleAlert size={16} />{fitError}</div> : null}
          {storageWarning ? <div className="photo-inline-notice">{storageWarning}</div> : null}
        </section>
      </div>

      {scanComplete ? (
        <section className="photo-gnm-lab-entry">
          <div>
            <span className="photo-kicker">REAL 3D RECONSTRUCTION TEST</span>
            <strong>آزمایش موتور واقعی ساخت سر سه‌بعدی</strong>
            <p>عکس روبه‌روی ذخیره‌شده را به موتور هندسی GNM بده و مش سه‌بعدی اختصاصی را ببین؛ این بخش آزمایشی است و هنوز حل چندنمایی ندارد.</p>
          </div>
          <button type="button" onClick={() => window.location.assign(window.location.pathname + '?gnm-lab=1')}>
            آزمایش بازسازی واقعی <ArrowLeft size={16} />
          </button>
        </section>
      ) : null}

      <section className="photo-bottom-grid">
        <div className="photo-privacy-card">
          <div className="photo-privacy-icon"><LockKeyhole size={20} /></div>
          <div><strong>حریم خصوصی تصاویر</strong><p>دوربین فقط پس از اجازه تو فعال می‌شود. تشخیص و تطبیق در مرورگر انجام می‌شود و هیچ عکس یا ویدیویی به سرور پروژه ارسال نمی‌شود. تصاویر در فضای محلی همین مرورگر ذخیره می‌شوند.</p>
            <label className="photo-consent"><input type="checkbox" checked={privacyAccepted} onChange={(event) => setPrivacyAccepted(event.target.checked)} /><span>با فعال شدن دوربین و پردازش و ذخیره محلی عکس‌ها موافقم.</span></label>
          </div>
        </div>
        <div className="photo-engine-card">
          <div className="photo-engine-icon">{engineStatus === 'ready' ? <ShieldCheck size={20} /> : engineStatus === 'error' ? <CircleAlert size={20} /> : <LoaderCircle size={20} className="photo-spin" />}</div>
          <div><strong>{engineStatus === 'ready' ? 'موتور تشخیص آماده است' : engineStatus === 'error' ? 'موتور تشخیص بارگذاری نشد' : 'در حال آماده‌سازی موتور تشخیص'}</strong>
            <p>{engineStatus === 'ready' ? 'MediaPipe با حالت پردازش ویدیوی زنده اجرا می‌شود؛ GPU در اولویت و CPU جایگزین است.' : engineStatus === 'error' ? engineError : 'مدل و فایل‌های پردازش محلی در حال بارگذاری هستند.'}</p>
            {engineStatus === 'error' ? <button type="button" onClick={() => window.location.reload()}>تلاش دوباره</button> : null}
          </div>
        </div>
      </section>

      <section className="photo-fit-bar">
        <div className="photo-fit-intro"><span className="photo-kicker">AVATAR BASE</span><strong>مدل پایه آواتار</strong><p>این انتخاب فقط مدل پایه را تعیین می‌کند؛ می‌توانی ظاهر را بعداً در استودیو تغییر بدهی.</p></div>
        <div className="photo-fit-controls">
          <div className="photo-gender-toggle" role="group" aria-label="انتخاب مدل پایه">
            <button type="button" className={gender === 'male' ? 'active' : ''} onClick={() => { setGender('male'); setFitConfig(null); }}>مردانه</button>
            <button type="button" className={gender === 'female' ? 'active' : ''} onClick={() => { setGender('female'); setFitConfig(null); }}>زنانه</button>
          </div>
        </div>
      </section>

      {fitConfig ? <section className="photo-result-panel">
        <div className="photo-result-icon"><Check size={22} /></div>
        <div className="photo-result-copy"><strong>آواتار اولیه آماده است</strong><p>فرم پایه صورت، رنگ پوست و رنگ چشم از عکس روبه‌رو استخراج شده‌اند. در این نسخه، عکس‌های زاویه‌دار ثبت و ذخیره شده‌اند اما هنوز در حل هندسی چندنما استفاده نمی‌شوند؛ جزئیات مو و ریش نیز نیاز به تنظیم دستی دارند.</p></div>
        <button type="button" className="photo-apply-button" onClick={() => onComplete(fitConfig, gender)}>ورود به استودیو <ArrowLeft size={17} /></button>
      </section> : null}

      <div className="photo-future-note"><span><UserRound size={16} /> اسکن تمام‌قد بدن</span><span><Sparkles size={16} /> اسکن دست، انگشت و ناخن</span><small>این مراحل در ادامه پروژه به ویزارد زنده اضافه می‌شوند.</small></div>
      <footer className="photo-footer"><span>پردازش محلی • ثبت خودکار با دوربین</span><button type="button" onClick={() => void removeAllPhotos()}><Trash2 size={14} /> حذف همه عکس‌های ذخیره‌شده</button></footer>
    </main>
  );
}