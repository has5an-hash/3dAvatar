import React, { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { ArrowLeft, Camera, Check, CircleAlert, LoaderCircle, RotateCcw, ShieldCheck, Upload } from 'lucide-react';
import { FaceLandmarker, FilesetResolver } from '@mediapipe/tasks-vision';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GNMHeadModel } from './gnm/GNMModel.js';
import { fitIdentity } from './gnm/FaceFit.js';
import type { FaceFitResult } from './gnm/FaceFit.js';
import './gnm-fit-lab.css';

const ASSET_REVISION = '35ab2adcfd38ebc8741b89c8fa96b19e39076cf8';
const ASSET_BASE = 'https://rawcdn.githack.com/xrblocks/assets-gnm/' + ASSET_REVISION + '/';
const MODEL_URL = ASSET_BASE + 'gnm_head_web.bin';
const UV_URL = ASSET_BASE + 'gnm_head_uvs.bin';
const PHOTO_DB = 'avatar-studio-private-photos';
const PHOTO_STORE = 'photos';

type ModelState = 'loading' | 'ready' | 'error';
type StageHandle = { update: () => void };

function readSavedFrontPhoto(): Promise<Blob | null> {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) return resolve(null);
    const request = indexedDB.open(PHOTO_DB, 1);
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(PHOTO_STORE)) request.result.createObjectStore(PHOTO_STORE);
    };
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const db = request.result;
      const get = db.transaction(PHOTO_STORE, 'readonly').objectStore(PHOTO_STORE).get('front');
      get.onsuccess = () => { const blob = (get.result as Blob | undefined) || null; db.close(); resolve(blob); };
      get.onerror = () => { db.close(); reject(get.error); };
    };
  });
}

function createVertexColors(model: GNMHeadModel): Float32Array {
  const palette = ['#d9a183', '#f2eddc', '#c4726b', '#b44f48', '#f4f2ec', '#5d4630', '#100e0d'].map((value) => new THREE.Color(value));
  const colors = new Float32Array(model.numRenderVertices * 3);
  for (let vertex = 0; vertex < model.numRenderVertices; vertex++) {
    const source = model.hasUvs && model.uvSource ? model.uvSource[vertex] : vertex;
    (palette[model.materialId[source]] || palette[0]).toArray(colors, vertex * 3);
  }
  return colors;
}

export default function GnmFitLab() {
  const hostRef = useRef<HTMLDivElement>(null);
  const modelRef = useRef<GNMHeadModel | null>(null);
  const detectorRef = useRef<FaceLandmarker | null>(null);
  const stageRef = useRef<StageHandle | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [modelState, setModelState] = useState<ModelState>('loading');
  const [detectorState, setDetectorState] = useState<ModelState>('loading');
  const [modelProgress, setModelProgress] = useState(0);
  const [photoBlob, setPhotoBlob] = useState<Blob | null>(null);
  const [photoUrl, setPhotoUrl] = useState('');
  const [fitResult, setFitResult] = useState<FaceFitResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('در حال آماده‌سازی موتور بازسازی سه‌بعدی...');
  const [stageReady, setStageReady] = useState(false);

  useEffect(() => {
    if (!photoBlob) { setPhotoUrl(''); return; }
    const url = URL.createObjectURL(photoBlob);
    setPhotoUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [photoBlob]);

  useEffect(() => {
    let cancelled = false;
    const loadGnm = async () => {
      setStatus('در حال دریافت مدل هندسی GNM (حدود ۳۵ مگابایت)...');
      const model = await GNMHeadModel.load(MODEL_URL, setModelProgress);
      try { await model.loadUvs(UV_URL); } catch { /* Vertex colors remain available without UVs. */ }
      if (cancelled) return;
      modelRef.current = model;
      setModelState('ready');
      setStatus('مدل هندسی سر آماده شد.');
    };
    const loadFaceEngine = async () => {
      const base = import.meta.env.BASE_URL;
      const fileset = await FilesetResolver.forVisionTasks(base + 'models/mediapipe/wasm');
      const common = { runningMode: 'IMAGE' as const, numFaces: 1, minFaceDetectionConfidence: 0.55, minFacePresenceConfidence: 0.55, minTrackingConfidence: 0.5 };
      let detector: FaceLandmarker;
      try {
        detector = await FaceLandmarker.createFromOptions(fileset, { ...common, baseOptions: { modelAssetPath: base + 'models/face_landmarker.task', delegate: 'GPU' } });
      } catch {
        detector = await FaceLandmarker.createFromOptions(fileset, { ...common, baseOptions: { modelAssetPath: base + 'models/face_landmarker.task', delegate: 'CPU' } });
      }
      if (cancelled) { detector.close(); return; }
      detectorRef.current = detector;
      setDetectorState('ready');
    };
    void loadGnm().catch((cause: unknown) => {
      if (cancelled) return;
      setModelState('error');
      setError(cause instanceof Error ? cause.message : 'بارگذاری مدل سه‌بعدی ناموفق بود.');
    });
    void loadFaceEngine().catch((cause: unknown) => {
      if (cancelled) return;
      setDetectorState('error');
      setError(cause instanceof Error ? cause.message : 'بارگذاری موتور تشخیص چهره ناموفق بود.');
    });
    void readSavedFrontPhoto().then((blob) => { if (!cancelled && blob) setPhotoBlob(blob); }).catch(() => undefined);
    return () => {
      cancelled = true;
      detectorRef.current?.close();
      detectorRef.current = null;
    };
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    const model = modelRef.current;
    if (!host || !model || modelState !== 'ready') return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(1.6, window.devicePixelRatio || 1));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    Object.assign(renderer.domElement.style, { width: '100%', height: '100%', display: 'block', touchAction: 'none' });
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0b1020');
    scene.add(new THREE.HemisphereLight('#f4f2ff', '#57483f', 1.7));
    const key = new THREE.DirectionalLight('#fff0df', 2.4); key.position.set(1.5, 2.2, 2.6);
    const fill = new THREE.DirectionalLight('#c6d9ff', 0.85); fill.position.set(-2.2, 0.9, 1.5);
    const rim = new THREE.DirectionalLight('#b8c5ff', 1.1); rim.position.set(-1.5, 1.8, -2.0);
    scene.add(key, fill, rim);

    const positions = new Float32Array(model.numRenderVertices * 3);
    model.setIdentityVector(new Float32Array(model.identityDim));
    model.computeVertices(positions);
    const geometry = new THREE.BufferGeometry();
    const positionAttribute = new THREE.BufferAttribute(positions, 3);
    positionAttribute.setUsage(THREE.DynamicDrawUsage);
    geometry.setAttribute('position', positionAttribute);
    geometry.setAttribute('color', new THREE.BufferAttribute(createVertexColors(model), 3));
    if (model.hasUvs && model.vertexUvs && model.uvTriangles) {
      geometry.setAttribute('uv', new THREE.BufferAttribute(model.vertexUvs, 2));
      geometry.setIndex(new THREE.BufferAttribute(model.uvTriangles, 1));
    } else {
      geometry.setIndex(new THREE.BufferAttribute(model.triangles, 1));
    }
    geometry.computeVertexNormals();
    if (model.hasUvs) {
      const normals = geometry.getAttribute('normal');
      model.weldSeamNormals(normals.array as Float32Array);
      normals.needsUpdate = true;
    }
    geometry.computeBoundingSphere();

    const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.66, metalness: 0, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.name = 'Fitted GNM Head';
    mesh.frustumCulled = false;
    const bounds = new THREE.Box3().setFromBufferAttribute(positionAttribute);
    const center = bounds.getCenter(new THREE.Vector3());
    const size = bounds.getSize(new THREE.Vector3());
    mesh.position.copy(center).multiplyScalar(-1);
    scene.add(mesh);

    const radius = Math.max(size.length() * 0.5, 0.08);
    const camera = new THREE.PerspectiveCamera(32, 1, 0.001, 50);
    camera.position.set(0, 0, radius * 3.2);
    camera.lookAt(0, 0, 0);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 0, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.075;
    controls.minDistance = radius * 1.15;
    controls.maxDistance = radius * 7;
    controls.update();

    const resize = () => {
      const width = Math.max(1, host.clientWidth), height = Math.max(1, host.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    let frame = 0;
    const update = () => {
      model.computeVertices(positions);
      positionAttribute.needsUpdate = true;
      geometry.computeVertexNormals();
      if (model.hasUvs) {
        const normals = geometry.getAttribute('normal');
        model.weldSeamNormals(normals.array as Float32Array);
        normals.needsUpdate = true;
      }
      geometry.computeBoundingSphere();
    };
    stageRef.current = { update };
    setStageReady(true);
    const animate = () => { frame = requestAnimationFrame(animate); controls.update(); renderer.render(scene, camera); };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      controls.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      stageRef.current = null;
      setStageReady(false);
    };
  }, [modelState]);

  const loadSavedPhoto = async () => {
    setError('');
    try {
      const blob = await readSavedFrontPhoto();
      if (!blob) { setError('عکس روبه‌روی ذخیره‌شده پیدا نشد. ابتدا اسکن دوربین را کامل کن یا یک عکس انتخاب کن.'); return; }
      setPhotoBlob(blob);
      setFitResult(null);
      setStatus('عکس روبه‌رو از حافظه محلی همین مرورگر خوانده شد.');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'خواندن عکس ذخیره‌شده ناموفق بود.');
    }
  };

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/') || file.size > 12 * 1024 * 1024) { setError('فایل باید یک عکس معتبر با حجم کمتر از ۱۲ مگابایت باشد.'); return; }
    setError('');
    setPhotoBlob(file);
    setFitResult(null);
    setStatus('عکس آماده پردازش است.');
  };

  const runFit = async () => {
    const model = modelRef.current, detector = detectorRef.current;
    if (!model || !detector || !photoBlob || !stageReady) return;
    setBusy(true); setError(''); setFitResult(null);
    setStatus('در حال تشخیص نقاط چهره و حل پارامترهای هندسی...');
    let bitmap: ImageBitmap | null = null;
    try {
      bitmap = await createImageBitmap(photoBlob, { imageOrientation: 'from-image' });
      const detection = detector.detect(bitmap);
      const landmarks = detection.faceLandmarks?.[0];
      if (!landmarks || landmarks.length < 478) throw new Error('چهره واضحی در عکس پیدا نشد. عکس روبه‌رو، با نور مناسب و بدون پوشاندن صورت انتخاب کن.');
      const result = fitIdentity(model, landmarks, bitmap.width / bitmap.height);
      model.setIdentityVector(result.identity);
      stageRef.current?.update();
      setFitResult(result);
      setStatus('هندسه اختصاصی سر از روی تصویر محاسبه و روی مش سه‌بعدی اعمال شد.');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'بازسازی هندسی ناموفق بود.');
      setStatus('بازسازی کامل نشد.');
    } finally {
      bitmap?.close();
      setBusy(false);
    }
  };

  const resetModel = () => {
    const model = modelRef.current;
    if (!model) return;
    model.setIdentityVector(new Float32Array(model.identityDim));
    stageRef.current?.update();
    setFitResult(null);
    setStatus('مدل به فرم پایه برگشت.');
  };

  return (
    <main className="gnm-lab" dir="rtl">
      <header className="gnm-lab-header">
        <div className="gnm-lab-brand"><div className="gnm-lab-mark"><Camera size={20} /></div><div><strong>آزمایشگاه بازسازی سه‌بعدی</strong><span>GNM HEAD FIT • PROTOTYPE</span></div></div>
        <button type="button" className="gnm-lab-back" onClick={() => window.location.assign(window.location.pathname)}><ArrowLeft size={16} /> بازگشت به اسکن</button>
      </header>
      <section className="gnm-lab-intro">
        <span className="gnm-lab-eyebrow">REAL PARAMETRIC 3D FITTING</span>
        <h1>ساخت هندسه سه‌بعدی سر از تصویر واقعی</h1>
        <p>این آزمایشگاه از مدل هندسی پارامتریک Google GNM و حلگر تطبیق نقاط چهره استفاده می‌کند؛ خروجی یک مش سه‌بعدی قابل چرخش است، نه یک عکس یا آواتار از پیش آماده.</p>
      </section>
      <section className="gnm-lab-grid">
        <div className="gnm-lab-viewer-card">
          <div className="gnm-lab-viewer-heading"><div><strong>مش سه‌بعدی سر</strong><span>{fitResult ? 'هندسه شخصی‌سازی‌شده' : 'مدل پایه؛ منتظر تطبیق عکس'}</span></div><span className={'gnm-lab-status-dot' + (stageReady ? ' ready' : '')} /></div>
          <div className="gnm-lab-viewer" ref={hostRef}>{!stageReady ? <div className="gnm-lab-viewer-loading"><LoaderCircle className="gnm-lab-spin" size={28} /><span>در حال آماده‌سازی نمایشگر سه‌بعدی...</span></div> : null}</div>
          <div className="gnm-lab-viewer-hint">برای چرخاندن سر، روی مدل بکش؛ برای بزرگ‌نمایی از اسکرول یا دو انگشت استفاده کن.</div>
        </div>
        <aside className="gnm-lab-controls">
          <section className="gnm-lab-card">
            <div className="gnm-lab-card-title"><span>۱</span><div><strong>آماده‌سازی موتور</strong><small>مدل سه‌بعدی و تشخیص چهره روی دستگاه</small></div></div>
            <div className="gnm-lab-engine-row"><span className={modelState === 'ready' ? 'ok' : modelState === 'error' ? 'bad' : ''}>{modelState === 'ready' ? <Check size={15} /> : modelState === 'error' ? <CircleAlert size={15} /> : <LoaderCircle size={15} className="gnm-lab-spin" />}</span><div><strong>مدل هندسی GNM</strong><small>{modelState === 'ready' ? 'بارگذاری شد' : modelState === 'error' ? 'خطا در بارگذاری' : 'دریافت مدل حدود ۳۵ مگابایتی'}</small></div><b>{Math.round(modelProgress * 100).toLocaleString('fa-IR')}٪</b></div>
            <div className="gnm-lab-progress"><span style={{ width: Math.round(modelProgress * 100) + '%' }} /></div>
            <div className="gnm-lab-engine-row"><span className={detectorState === 'ready' ? 'ok' : detectorState === 'error' ? 'bad' : ''}>{detectorState === 'ready' ? <Check size={15} /> : detectorState === 'error' ? <CircleAlert size={15} /> : <LoaderCircle size={15} className="gnm-lab-spin" />}</span><div><strong>MediaPipe Face Landmarker</strong><small>{detectorState === 'ready' ? 'آماده؛ GPU در اولویت و CPU جایگزین' : detectorState === 'error' ? 'بارگذاری ناموفق' : 'در حال آماده‌سازی'}</small></div></div>
          </section>
          <section className="gnm-lab-card">
            <div className="gnm-lab-card-title"><span>۲</span><div><strong>تصویر مرجع</strong><small>عکس روبه‌رو برای تخمین هندسه سر</small></div></div>
            {photoUrl ? <div className="gnm-lab-photo-preview"><img src={photoUrl} alt="عکس مرجع چهره" /></div> : <div className="gnm-lab-no-photo"><Camera size={24} /><span>هنوز عکس روبه‌رو انتخاب نشده است.</span></div>}
            <div className="gnm-lab-photo-actions"><button type="button" onClick={() => void loadSavedPhoto()}><RotateCcw size={15} /> خواندن عکس اسکن‌شده</button><button type="button" onClick={() => fileRef.current?.click()}><Upload size={15} /> انتخاب عکس</button><input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={handleFile} hidden /></div>
            <button type="button" className="gnm-lab-primary" disabled={!photoBlob || modelState !== 'ready' || detectorState !== 'ready' || !stageReady || busy} onClick={() => void runFit()}>{busy ? <LoaderCircle size={17} className="gnm-lab-spin" /> : <ShieldCheck size={17} />}{busy ? 'در حال محاسبه هندسه...' : 'ساخت مش سه‌بعدی از عکس'}</button>
          </section>
          {fitResult ? <section className="gnm-lab-card gnm-lab-result"><div className="gnm-lab-card-title"><span><Check size={14} /></span><div><strong>حل هندسی انجام شد</strong><small>پارامترهای هویتی روی مش اعمال شدند</small></div></div><div className="gnm-lab-metrics"><div><strong>{fitResult.points.toLocaleString('fa-IR')}</strong><small>نقطه استفاده‌شده</small></div><div><strong>{fitResult.components.toLocaleString('fa-IR')}</strong><small>پارامتر هندسی</small></div><div><strong>{fitResult.rmsAfter.toFixed(2)}</strong><small>خطای باقی‌مانده (mm)</small></div></div><button type="button" className="gnm-lab-reset" onClick={resetModel}>بازگشت به مدل پایه</button></section> : null}
          {error ? <div className="gnm-lab-error"><CircleAlert size={16} />{error}</div> : null}
          <div className="gnm-lab-status">{status}</div>
        </aside>
      </section>
      <section className="gnm-lab-truth"><strong>محدوده واقعی این نمونه</strong><p>در این نسخه، مش سه‌بعدی سر واقعاً از پارامترهای مدل GNM محاسبه می‌شود و حلگر فعلی از یک عکس روبه‌رو برای تخمین ۲۴ مؤلفه هویتی استفاده می‌کند. هنوز عکس‌های ۴۵ درجه و نیم‌رخ در حل چندنمای هندسه ادغام نشده‌اند و بافت واقعی پوست نیز هنوز روی UV مدل پخته نشده است؛ بنابراین این خروجی دوقلوی دیجیتال کامل یا بازسازی صددرصد دقیق نیست.</p></section>
      <footer className="gnm-lab-footer">پردازش تصویر روی دستگاه • بدون ارسال عکس به سرور • مدل هندسی و کد با مجوز Apache 2.0</footer>
    </main>
  );
}
