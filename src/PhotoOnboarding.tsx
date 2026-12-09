import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft, ArrowRight, Camera, Check, ChevronLeft, CircleAlert,
  CloudOff, LoaderCircle, LockKeyhole, ShieldCheck, Sparkles, Trash2,
  Upload, UserRound, X
} from 'lucide-react';
import { FaceLandmarker, FilesetResolver } from '@mediapipe/tasks-vision';
import { fitSelfie } from 'humanforge/human';
import type { HumanConfig, HumanPackage, Landmark } from 'humanforge/human';
import './photo-onboarding.css';

type PhotoSlotId = 'front' | 'left45' | 'right45' | 'leftProfile' | 'rightProfile' | 'backHead';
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
  { id: 'rightProfile', title: 'نیم‌رخ راست', angle: '۹۰°', description: 'نمای نیم‌رخ راست را با فاصله و نور مشابه ثبت کن.' },
  { id: 'backHead', title: 'پشت سر', angle: '۱۸۰°', description: 'برای بررسی حجم و فرم مو؛ این عکس اختیاری است.', optional: true }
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
  if (slot !== 'backHead' && detector) {
    try { landmarks = detector.detect(canvas).faceLandmarks?.[0] as Landmark[] | undefined; } catch { landmarks = undefined; }
  }
  if (slot !== 'backHead') {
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
  const initial = detector.detect(source).faceLandmarks?.[0] as Landmark[] | undefined;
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
  const refined = detector.detect(crop).faceLandmarks?.[0] as Landmark[] | undefined;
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
  const [qualityBySlot, setQualityBySlot] = useState<Partial<Record<PhotoSlotId, PhotoQuality>>>({});
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [engineStatus, setEngineStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [engineError, setEngineError] = useState('');
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [liveFace, setLiveFace] = useState(false);
  const [notice, setNotice] = useState('');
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

  const activeSlot = useMemo(() => PHOTO_SLOTS.find((slot) => slot.id === currentSlot) || PHOTO_SLOTS[0], [currentSlot]);
  const capturedCount = PHOTO_SLOTS.filter((slot) => !slot.optional && photoUrls[slot.id]).length;
  const currentPhoto = photoUrls[currentSlot];
  const currentQuality = qualityBySlot[currentSlot];
  const canFit = Boolean(blobsRef.current.front) && engineStatus === 'ready' && !busy;

  const stopCamera = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setCameraOpen(false);
    setLiveFace(false);
  };

  useEffect(() => {
    let cancelled = false;
    const init = async () => {
      try {
        const base = import.meta.env.BASE_URL;
        const fileset = await FilesetResolver.forVisionTasks(base + 'models/mediapipe/wasm');
        const common = {
          runningMode: 'IMAGE' as const,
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
    };
    void restore();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!cameraOpen || !streamRef.current || !videoRef.current) return;
    videoRef.current.srcObject = streamRef.current;
    void videoRef.current.play().catch(() => setCameraError('پخش تصویر دوربین در مرورگر ممکن نشد.'));
  }, [cameraOpen]);

  useEffect(() => {
    if (!cameraOpen || engineStatus !== 'ready' || !detectorRef.current) return;
    let frame = 0, lastCheck = 0;
    const scan = (time: number) => {
      if (time - lastCheck > 350 && videoRef.current && videoRef.current.readyState >= 2) {
        lastCheck = time;
        try {
          const found = Boolean(detectorRef.current?.detect(videoRef.current).faceLandmarks?.length);
          setLiveFace((previous) => previous === found ? previous : found);
        } catch { setLiveFace(false); }
      }
      frame = requestAnimationFrame(scan);
    };
    frame = requestAnimationFrame(scan);
    return () => cancelAnimationFrame(frame);
  }, [cameraOpen, engineStatus]);

  useEffect(() => () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    detectorRef.current?.close();
    Object.values(urlsRef.current).forEach((url) => url && URL.revokeObjectURL(url));
  }, []);

  const savePhoto = async (slot: PhotoSlotId, blob: Blob, quality: PhotoQuality) => {
    const old = urlsRef.current[slot];
    if (old) URL.revokeObjectURL(old);
    urlsRef.current[slot] = URL.createObjectURL(blob);
    blobsRef.current[slot] = blob;
    setPhotoUrls({ ...urlsRef.current });
    setQualityBySlot((previous) => ({ ...previous, [slot]: quality }));
    setFitConfig(null);
    setFitError('');
    try {
      await putStoredPhoto(slot, blob);
      setStorageWarning('');
    } catch {
      setStorageWarning('ذخیره دائمی عکس در این مرورگر ممکن نشد؛ عکس تا پایان نشست در حافظه می‌ماند.');
    }
    setNotice('عکس «' + (PHOTO_SLOTS.find((item) => item.id === slot)?.title || '') + '» ثبت شد.');
  };

  const handleBlob = async (blob: Blob) => {
    if (!privacyAccepted) { setNotice('ابتدا توضیح حریم خصوصی را تأیید کن.'); return; }
    if (!blob.type.startsWith('image/')) { setNotice('فقط فایل تصویری قابل قبول است.'); return; }
    if (blob.size > MAX_FILE_BYTES) { setNotice('حجم عکس بیشتر از ۱۲ مگابایت است. نسخه کم‌حجم‌تری انتخاب کن.'); return; }
    setBusy(true);
    setNotice('در حال بررسی کیفیت عکس...');
    try {
      const canvas = await canvasFromBlob(blob);
      const quality = inspectCanvas(canvas, currentSlot, detectorRef.current);
      await savePhoto(currentSlot, blob, quality);
      if (quality.notes.length) setNotice('عکس ثبت شد؛ پیشنهادهای اصلاح را پایین صفحه بررسی کن.');
    } catch (error) {
      setNotice(error instanceof Error ? error.message : 'بررسی عکس ناموفق بود.');
    } finally { setBusy(false); }
  };

  const openCamera = async () => {
    if (!privacyAccepted) { setNotice('ابتدا توضیح حریم خصوصی را تأیید کن.'); return; }
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError('دوربین در این مرورگر یا اتصال فعلی در دسترس نیست. از بارگذاری عکس استفاده کن.');
      return;
    }
    try {
      setCameraError('');
      streamRef.current = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: { ideal: 'user' }, width: { ideal: 1280 }, height: { ideal: 1280 } }
      });
      setCameraOpen(true);
    } catch (error) {
      setCameraError(error instanceof Error ? error.message : 'دسترسی به دوربین ممکن نشد.');
    }
  };

  const captureFromCamera = async () => {
    const video = videoRef.current;
    if (!video || video.readyState < 2 || !video.videoWidth) { setCameraError('تصویر دوربین هنوز آماده نیست.'); return; }
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext('2d');
    if (!context) return;
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.94));
    if (blob) await handleBlob(blob);
  };

  const onFileSelected = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (file) await handleBlob(file);
  };

  const removePhoto = async (slot: PhotoSlotId) => {
    const url = urlsRef.current[slot];
    if (url) URL.revokeObjectURL(url);
    delete urlsRef.current[slot];
    delete blobsRef.current[slot];
    setPhotoUrls({ ...urlsRef.current });
    setQualityBySlot((previous) => { const next = { ...previous }; delete next[slot]; return next; });
    setFitConfig(null);
    try { await deleteStoredPhoto(slot); } catch { setStorageWarning('حذف عکس از فضای ذخیره‌سازی مرورگر کامل نشد.'); }
  };

  const removeAllPhotos = async () => {
    if (!window.confirm('تمام عکس‌های ذخیره‌شده این پروژه از همین مرورگر حذف شوند؟')) return;
    Object.values(urlsRef.current).forEach((url) => url && URL.revokeObjectURL(url));
    urlsRef.current = {};
    blobsRef.current = {};
    setPhotoUrls({});
    setQualityBySlot({});
    setFitConfig(null);
    try { await deleteStoredPhoto(); setStorageWarning(''); setNotice('تمام عکس‌ها از این مرورگر حذف شدند.'); }
    catch { setStorageWarning('حذف کامل عکس‌ها از فضای مرورگر ممکن نشد.'); }
  };

  const fitAvatar = async () => {
    const front = blobsRef.current.front;
    const detector = detectorRef.current;
    if (!front || !detector) return;
    setBusy(true);
    setFitError('');
    setNotice('در حال تطبیق هندسه چهره و رنگ‌ها روی همین دستگاه...');
    try {
      setFitConfig(await fitFromFrontPhoto(pkg, front, detector, gender));
      setNotice('تطبیق اولیه چهره انجام شد. نتیجه را بررسی کن.');
    } catch (error) {
      setFitError(error instanceof Error ? error.message : 'تطبیق چهره ناموفق بود.');
    } finally { setBusy(false); }
  };

  const slotIndex = PHOTO_SLOTS.findIndex((slot) => slot.id === currentSlot);
  const previousSlot = () => { if (slotIndex > 0) setCurrentSlot(PHOTO_SLOTS[slotIndex - 1].id); };
  const nextSlot = () => { if (slotIndex < PHOTO_SLOTS.length - 1) setCurrentSlot(PHOTO_SLOTS[slotIndex + 1].id); };

  return (
    <main className="photo-onboarding" dir="rtl">
      <header className="photo-topbar">
        <div className="photo-brand">
          <div className="photo-brand-mark"><Sparkles size={20} /></div>
          <div><strong>استودیوی آواتار</strong><span>ساخت نسخه سه‌بعدی شخصی</span></div>
          <span className="photo-beta">نسخه آزمایشی</span>
        </div>
        <button type="button" className="photo-skip-button" onClick={onSkip}>فعلاً رد می‌کنم <ArrowLeft size={16} /></button>
      </header>

      <section className="photo-intro">
        <div>
          <span className="photo-kicker">YOUR DIGITAL TWIN</span>
          <h1>آواتاری بساز که <em>شبیه خودت</em> باشد.</h1>
          <p>چند عکس واضح از زوایای مختلف بگیر یا بارگذاری کن. موتور تطبیق، فرم اولیه چهره را مستقیماً در مرورگر تنظیم می‌کند.</p>
          <div className="photo-benefits">
            <span><ShieldCheck size={15} /> پردازش روی دستگاه</span>
            <span><CloudOff size={15} /> بدون آپلود عکس</span>
            <span><Sparkles size={15} /> قابل ویرایش در استودیو</span>
          </div>
        </div>
        <div className="photo-intro-art" aria-hidden="true">
          <div className="photo-orbit orbit-one" /><div className="photo-orbit orbit-two" />
          <div className="photo-art-core"><UserRound size={74} strokeWidth={1.1} /></div>
          <span className="photo-art-tag tag-front">FRONT</span><span className="photo-art-tag tag-side">PROFILE</span><span className="photo-art-tag tag-scan">3D SCAN</span>
        </div>
      </section>

      <section className="photo-progress-panel">
        <div className="photo-progress-copy">
          <div><strong>تصاویر چهره</strong><span>{capturedCount.toLocaleString('fa-IR')} از ۵ نمای پیشنهادی ثبت شده</span></div>
          <b>{Math.round(capturedCount / 5 * 100).toLocaleString('fa-IR')}٪</b>
        </div>
        <div className="photo-progress-track"><span style={{ width: Math.min(100, capturedCount / 5 * 100) + '%' }} /></div>
      </section>

      <div className="photo-main-grid">
        <aside className="photo-angle-panel">
          <div className="photo-panel-heading"><div><span className="photo-kicker">PHOTO GUIDE</span><h2>راهنمای زاویه‌ها</h2></div><span>۶ نما</span></div>
          <div className="photo-angle-list">
            {PHOTO_SLOTS.map((slot, index) => (
              <button type="button" key={slot.id} className={'photo-angle-item' + (currentSlot === slot.id ? ' active' : '') + (photoUrls[slot.id] ? ' completed' : '')}
                onClick={() => { stopCamera(); setCurrentSlot(slot.id); setFitConfig(null); }}>
                <span className="photo-angle-thumb">{photoUrls[slot.id] ? <img src={photoUrls[slot.id]} alt="" /> : new Intl.NumberFormat('fa-IR').format(index + 1)}{photoUrls[slot.id] ? <i><Check size={12} /></i> : null}</span>
                <span className="photo-angle-text"><strong>{slot.title}</strong><small>{slot.angle} • {slot.optional ? 'اختیاری' : index === 0 ? 'عکس اصلی' : 'تکمیلی'}</small></span>
                <ChevronLeft size={16} />
              </button>
            ))}
          </div>
          <div className="photo-angle-note"><CircleAlert size={16} /><p>برای ساخت اولیه، عکس روبه‌رو ضروری است. نماهای دیگر برای بررسی فرم صورت و توسعه تطبیق چندزاویه‌ای جمع‌آوری می‌شوند.</p></div>
        </aside>

        <section className="photo-capture-panel">
          <div className="photo-capture-heading">
            <div><span className="photo-kicker">STEP {String(slotIndex + 1).padStart(2, '0')} / 06</span><h2>{activeSlot.title} <small>{activeSlot.angle}</small></h2><p>{activeSlot.description}</p></div>
            <span className={'photo-slot-status' + (currentPhoto ? ' ready' : '')}>{currentPhoto ? 'ثبت شده' : activeSlot.optional ? 'اختیاری' : 'در انتظار عکس'}</span>
          </div>

          <div className={'photo-camera-frame' + (cameraOpen ? ' camera-active' : '') + (currentPhoto && !cameraOpen ? ' has-photo' : '')}>
            {cameraOpen ? <>
              <video ref={videoRef} autoPlay muted playsInline />
              <div className="photo-camera-overlay"><div className="photo-face-guide" />
                <span className={'photo-live-status' + (liveFace ? ' detected' : '')}><i />{engineStatus === 'ready' ? liveFace ? 'چهره در کادر شناسایی شد' : 'صورت را داخل قاب قرار بده' : 'در انتظار موتور تشخیص'}</span>
              </div>
            </> : currentPhoto ? <>
              <img className="photo-preview-image" src={currentPhoto} alt={'عکس ' + activeSlot.title} />
              <span className="photo-preview-label"><Check size={14} /> پیش‌نمایش عکس ثبت‌شده</span>
            </> : <div className="photo-empty-state"><div className="photo-empty-icon"><Camera size={30} /></div><strong>هنوز عکسی برای این زاویه ثبت نشده</strong><span>از دوربین استفاده کن یا یک عکس واضح بارگذاری کن.</span></div>}
          </div>

          <div className="photo-capture-actions">
            {cameraOpen ? <>
              <button type="button" className="photo-primary-action" onClick={() => void captureFromCamera()} disabled={busy}><Camera size={17} /> ثبت عکس</button>
              <button type="button" className="photo-secondary-action" onClick={stopCamera}><X size={16} /> بستن دوربین</button>
            </> : <>
              <button type="button" className="photo-primary-action" onClick={() => void openCamera()} disabled={!privacyAccepted || engineStatus === 'loading'}><Camera size={17} /> باز کردن دوربین</button>
              <button type="button" className="photo-secondary-action" onClick={() => fileInputRef.current?.click()} disabled={!privacyAccepted || busy}><Upload size={16} /> بارگذاری عکس</button>
              <input ref={fileInputRef} className="photo-file-input" type="file" accept="image/jpeg,image/png,image/webp" capture="user" onChange={(event) => void onFileSelected(event)} />
            </>}
            {currentPhoto && !cameraOpen ? <button type="button" className="photo-icon-action" onClick={() => void removePhoto(currentSlot)} title="حذف عکس"><Trash2 size={16} /></button> : null}
          </div>

          {cameraError ? <div className="photo-inline-error"><CircleAlert size={15} />{cameraError}</div> : null}
          {notice ? <div className="photo-inline-notice">{notice}</div> : null}
          {currentQuality?.notes?.length ? <div className="photo-quality-card"><strong><CircleAlert size={16} /> پیشنهادهای بهبود عکس</strong><ul>{currentQuality.notes.map((note, index) => <li key={index}>{note}</li>)}</ul></div> : currentPhoto ? <div className="photo-quality-ok"><Check size={15} /> عکس ثبت شده است. اگر وضوح و نور مناسب است، به زاویه بعدی برو.</div> : null}

          <div className="photo-capture-footer">
            <button type="button" className="photo-step-button" onClick={previousSlot} disabled={slotIndex === 0}><ArrowRight size={16} /> قبلی</button>
            <span>{new Intl.NumberFormat('fa-IR').format(slotIndex + 1)} از ۶</span>
            <button type="button" className="photo-step-button" onClick={nextSlot} disabled={slotIndex === 5}>زاویه بعدی <ArrowLeft size={16} /></button>
          </div>
        </section>
      </div>

      <section className="photo-bottom-grid">
        <div className="photo-privacy-card">
          <div className="photo-privacy-icon"><LockKeyhole size={20} /></div>
          <div><strong>حریم خصوصی عکس‌ها</strong><p>عکس‌ها فقط در همین مرورگر و فضای محلی دستگاه ذخیره می‌شوند. هیچ عکس یا ویدیویی به سرور پروژه ارسال نمی‌شود. فایل موتور تشخیص نیز از خود پروژه بارگذاری می‌شود.</p>
            <label className="photo-consent"><input type="checkbox" checked={privacyAccepted} onChange={(event) => setPrivacyAccepted(event.target.checked)} /><span>متوجه شدم و با پردازش و ذخیره محلی عکس‌ها موافقم.</span></label>
            {storageWarning ? <small className="photo-storage-warning">{storageWarning}</small> : null}
          </div>
        </div>
        <div className="photo-engine-card">
          <div className="photo-engine-icon">{engineStatus === 'ready' ? <ShieldCheck size={20} /> : engineStatus === 'error' ? <CircleAlert size={20} /> : <LoaderCircle size={20} className="photo-spin" />}</div>
          <div><strong>{engineStatus === 'ready' ? 'موتور تشخیص آماده است' : engineStatus === 'error' ? 'موتور تشخیص بارگذاری نشد' : 'در حال آماده‌سازی موتور تشخیص'}</strong>
            <p>{engineStatus === 'ready' ? 'MediaPipe روی دستگاه اجرا می‌شود؛ عکس‌ها به سرویس بیرونی ارسال نمی‌شوند.' : engineStatus === 'error' ? engineError : 'مدل و فایل‌های پردازش محلی در حال بارگذاری هستند.'}</p>
            {engineStatus === 'error' ? <button type="button" onClick={() => window.location.reload()}>تلاش دوباره</button> : null}
          </div>
        </div>
      </section>

      <section className="photo-fit-bar">
        <div className="photo-fit-intro"><span className="photo-kicker">CREATE YOUR AVATAR</span><strong>آماده ساخت نسخه سه‌بعدی هستی؟</strong><p>برای تطبیق اولیه، عکس روبه‌رو کافی است؛ تکمیل زاویه‌های دیگر به بررسی بهتر کمک می‌کند.</p></div>
        <div className="photo-fit-controls">
          <div className="photo-gender-toggle" role="group" aria-label="انتخاب مدل پایه">
            <button type="button" className={gender === 'male' ? 'active' : ''} onClick={() => { setGender('male'); setFitConfig(null); }}>مردانه</button>
            <button type="button" className={gender === 'female' ? 'active' : ''} onClick={() => { setGender('female'); setFitConfig(null); }}>زنانه</button>
          </div>
          <button type="button" className="photo-build-button" onClick={() => void fitAvatar()} disabled={!canFit}>
            {busy ? <LoaderCircle size={17} className="photo-spin" /> : <Sparkles size={17} />}{busy ? 'در حال ساخت...' : 'ساخت آواتار از عکس'}
          </button>
        </div>
      </section>

      {fitError ? <div className="photo-fit-error"><CircleAlert size={16} />{fitError}</div> : null}
      {fitConfig ? <section className="photo-result-panel">
        <div className="photo-result-icon"><Check size={22} /></div>
        <div className="photo-result-copy"><strong>تطبیق اولیه چهره انجام شد</strong><p>فرم پایه صورت، رنگ پوست و رنگ چشم از عکس روبه‌رو استخراج شده‌اند. مو، ریش و جزئیات ظریف هنوز نیاز به تنظیم دستی دارند؛ عکس‌های زاویه‌دار در این نسخه هنوز وارد حل هندسی چندنما نشده‌اند.</p></div>
        <button type="button" className="photo-apply-button" onClick={() => onComplete(fitConfig, gender)}>ورود به استودیو با این آواتار <ArrowLeft size={17} /></button>
        <button type="button" className="photo-retry-button" onClick={() => { setFitConfig(null); setFitError(''); }}>بازبینی عکس‌ها</button>
      </section> : null}

      <div className="photo-future-note"><span><UserRound size={16} /> بازسازی بدن از تصاویر تمام‌قد</span><span><Sparkles size={16} /> اسکن دست، انگشت و ناخن</span><small>این دو بخش در گام‌های بعدی اضافه می‌شوند و هنوز فعال نیستند.</small></div>
      <footer className="photo-footer"><span>پردازش محلی • نسخه آزمایشی</span><button type="button" onClick={() => void removeAllPhotos()}><Trash2 size={14} /> حذف همه عکس‌های ذخیره‌شده</button></footer>
    </main>
  );
}
