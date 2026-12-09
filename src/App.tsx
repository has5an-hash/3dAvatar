import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  Camera,
  Check,
  ChevronDown,
  Download,
  Droplets,
  Eye,
  Footprints,
  Hand,
  Maximize2,
  RotateCcw,
  Save,
  ScanFace,
  Scissors,
  Shirt,
  Smile,
  Sparkles,
  UserRound,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import {
  createHumanEditor,
  loadHumanPackage
} from 'humanforge/human';
import type {
  HumanConfig,
  HumanEditorModel,
  HumanPackage
} from 'humanforge/human';
import { AvatarStage } from './AvatarStage';
import type { AvatarFocus, AvatarStageHandle } from './AvatarStage';
import { PhotoOnboarding } from './PhotoOnboarding';

const UPSTREAM_COMMIT = 'b629cbc9106f0565c909c4fa15cd91e5c98b38cf';
const ASSET_BASE = 'https://cdn.jsdelivr.net/gh/abdulrehman043/humanforge@' + UPSTREAM_COMMIT + '/assets/human';
const STORAGE_KEY = 'avatar-studio-phase1-config-v1';

const LABELS: Record<string, string> = {
  face: 'فرم صورت',
  skin: 'پوست',
  eyes: 'چشم‌ها',
  brows: 'ابروها',
  nose: 'بینی',
  mouth: 'لب و دهان',
  ears: 'گوش‌ها',
  hair: 'مو',
  headwear: 'پوشش سر',
  body: 'اندام',
  outfit: 'لباس',
  shoes: 'کفش',
  hat: 'کلاه',
  tone: 'رنگ پوست',
  style: 'مدل',
  color: 'رنگ',
  lashes: 'مژه‌ها',
  none: 'بدون',
  headWidth: 'عرض سر',
  headHeight: 'ارتفاع سر',
  headDepth: 'عمق سر',
  faceFat: 'پُری صورت',
  headOval: 'فرم بیضی',
  headRound: 'فرم گرد',
  headSquare: 'فرم مربعی',
  headHeart: 'فرم قلبی',
  foreheadHeight: 'ارتفاع پیشانی',
  foreheadSlope: 'شیب پیشانی',
  jaw: 'عرض فک',
  chinWidth: 'عرض چانه',
  chinHeight: 'ارتفاع چانه',
  chinProminence: 'برجستگی چانه',
  chinCleft: 'چال چانه',
  cheekBones: 'برجستگی گونه',
  cheekVolume: 'حجم گونه',
  eyeSize: 'اندازه چشم',
  eyeOpening: 'بازشدگی چشم',
  eyeSpacing: 'فاصله چشم‌ها',
  eyeHeight: 'ارتفاع چشم',
  eyeTilt: 'زاویه چشم',
  eyeFold: 'چین پلک',
  eyeBags: 'گودی زیر چشم',
  browHeight: 'ارتفاع ابرو',
  browAngle: 'زاویه ابرو',
  browDepth: 'برجستگی ابرو',
  noseWidth: 'عرض بینی',
  noseLength: 'طول بینی',
  noseDepth: 'برجستگی بینی',
  noseBridge: 'عرض پل بینی',
  noseHump: 'قوس بینی',
  noseTip: 'زاویه نوک بینی',
  noseTipWidth: 'عرض نوک بینی',
  nostrils: 'عرض پره‌های بینی',
  noseFlare: 'بازشدگی پره‌ها',
  mouthWidth: 'عرض دهان',
  mouthHeight: 'موقعیت دهان',
  upperLip: 'حجم لب بالا',
  lowerLip: 'حجم لب پایین',
  cupidsBow: 'قوس لب بالا',
  mouthCorners: 'زاویه گوشه لب',
  mouthDepth: 'عمق دهان',
  dimples: 'چال گونه',
  neckWidth: 'عرض گردن',
  neckLength: 'طول گردن',
  shoulders: 'عرض شانه',
  chest: 'حجم سینه',
  waist: 'عرض کمر',
  hips: 'عرض لگن',
  vShape: 'فرم V بالاتنه',
  belly: 'حجم شکم',
  buttocks: 'حجم باسن',
  age: 'سن ظاهری',
  muscle: 'حجم عضلات',
  weight: 'وزن',
  height: 'قد',
  proportions: 'تناسب اندام',
  cupSize: 'حجم سینه',
  firmness: 'استحکام بدن'
};

const OPTION_LABELS: Record<string, string> = {
  long01: 'بلند و صاف',
  ponytail01: 'دم‌اسبی',
  bob02: 'باب کوتاه',
  bob01: 'باب یک‌طرفه',
  braid01: 'بافته',
  afro01: 'فر حجیم',
  short01: 'کوتاه بافت‌دار',
  short02: 'کوتاه نامرتب',
  short03: 'چتری کناری',
  short04: 'به عقب شانه‌شده',
  culturalibre_hair_01: 'بلند و یکدست',
  culturalibre_hair_02: 'کوتاه فرق‌دار',
  cortu_straight_bangs: 'چتری صاف',
  rehmanpolanski_hair_bun_brown: 'جمع‌شده',
  sonntag78_junglebook_hair: 'لایه‌ای',
  toigo_blunt_bob: 'باب صاف',
  toigo_blunt_bob_with_bangs: 'باب چتری',
  toigo_curled_under_bob: 'باب حالت‌دار',
  toigo_inverted_bob_with_bangs: 'باب زاویه‌دار',
  male_casualsuit01: 'روزمره ۱',
  male_casualsuit02: 'روزمره ۲',
  male_casualsuit03: 'روزمره ۳',
  male_casualsuit04: 'روزمره ۴',
  male_casualsuit05: 'روزمره ۵',
  male_casualsuit06: 'روزمره ۶',
  male_elegantsuit01: 'کت‌وشلوار رسمی',
  male_worksuit01: 'لباس کار',
  toigo_male_suit_3: 'کت‌وشلوار و کراوات',
  'toigo_male_double-breasted_suit': 'کت‌وشلوار دکمه‌دوبل',
  toigo_suit_with_dinner_jacket: 'کت رسمی شب',
  shoes01: 'کفش ۱',
  shoes02: 'کفش ۲',
  shoes03: 'کفش ۳',
  shoes04: 'کفش ۴',
  shoes05: 'کفش ۵',
  shoes06: 'کفش ۶',
  eyebrow001: 'ابرو ۱',
  eyebrow002: 'ابرو ۲',
  eyebrow003: 'ابرو ۳',
  eyebrow004: 'ابرو ۴',
  eyebrow005: 'ابرو ۵',
  eyebrow006: 'ابرو ۶',
  eyebrow007: 'ابرو ۷',
  eyebrow008: 'ابرو ۸',
  eyebrow009: 'ابرو ۹',
  eyebrow010: 'ابرو ۱۰',
  eyebrow011: 'ابرو ۱۱',
  eyebrow012: 'ابرو ۱۲',
  brown: 'قهوه‌ای تیره',
  brownlight: 'قهوه‌ای',
  green: 'سبز',
  blue: 'آبی',
  deepblue: 'آبی تیره',
  lightblue: 'آبی روشن',
  bluegreen: 'آبی‌سبز',
  grey: 'خاکستری',
  ice: 'یخی'
};

const SECTION_ICONS: Record<string, LucideIcon> = {
  face: ScanFace,
  skin: Droplets,
  eyes: Eye,
  brows: Eye,
  nose: ScanFace,
  mouth: Smile,
  ears: UserRound,
  hair: Scissors,
  headwear: Sparkles,
  body: UserRound,
  outfit: Shirt,
  shoes: Footprints,
  hat: Sparkles
};

const SECTION_ORDER = [
  'face', 'skin', 'eyes', 'brows', 'nose', 'mouth', 'ears',
  'hair', 'headwear', 'body', 'outfit', 'shoes', 'hat'
];

const FINGER_OPTIONS = [
  { id: 'Thumb', label: 'شست' },
  { id: 'Index', label: 'اشاره' },
  { id: 'Middle', label: 'میانی' },
  { id: 'Ring', label: 'حلقه' },
  { id: 'Pinky', label: 'کوچک' }
];

function formatNumber(value: number) {
  return new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 2 }).format(value);
}

function optionLabel(option: { id: string | null; label: string }) {
  if (option.id === null) return 'بدون';
  return OPTION_LABELS[option.id] || option.label;
}

export default function App() {
  const [pkg, setPkg] = useState<HumanPackage | null>(null);
  const [loadError, setLoadError] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [config, setConfig] = useState<HumanConfig | null>(null);
  const [activeSection, setActiveSection] = useState('hair');
  const [focus, setFocus] = useState<AvatarFocus>('body');
  const [stageReady, setStageReady] = useState(false);
  const [stageError, setStageError] = useState('');
  const [saveState, setSaveState] = useState<'idle' | 'saved'>('idle');
  const [showPhotoFlow, setShowPhotoFlow] = useState(() => {
    try {
      return window.localStorage.getItem('avatar-studio-photo-flow-v1') !== 'done';
    } catch {
      return true;
    }
  });
  const stageRef = useRef<AvatarStageHandle>(null);
  const [savedConfig] = useState<Partial<HumanConfig> | null>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) as Partial<HumanConfig> : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    let live = true;
    loadHumanPackage(ASSET_BASE).then((loaded) => {
      if (live) setPkg(loaded);
    }).catch((error: unknown) => {
      if (!live) return;
      setLoadError(error instanceof Error ? error.message : 'دریافت مدل سه‌بعدی ناموفق بود.');
    });
    return () => {
      live = false;
    };
  }, []);

  const editor: HumanEditorModel | null = useMemo(() => {
    if (!pkg) return null;
    return createHumanEditor(pkg, {
      gender,
      sections: SECTION_ORDER as any,
      detailRange: 1,
      labels: LABELS,
      optional: { hair: true, shoes: true, eyebrows: true, headwear: true, hat: true }
    });
  }, [pkg, gender]);

  useEffect(() => {
    if (!editor) return;
    setConfig((current) => editor.normalize(current ?? savedConfig ?? editor.initial));
  }, [editor]);

  useEffect(() => {
    if (!config) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Local storage may be unavailable in private browsing; editing still works.
    }
  }, [config]);

  const active = editor?.sections.find((section) => section.id === activeSection) || editor?.sections[0];
  const handMode = focus !== 'body' && focus !== 'face';
  const handSide: 'left' | 'right' = focus.startsWith('right') ? 'right' : 'left';

  const updateControl = (control: any, value: string | number | null) => {
    if (!editor) return;
    setConfig((current) => current ? editor.normalize(control.apply(current, value)) : current);
    setSaveState('idle');
  };

  const setView = (next: AvatarFocus) => {
    setFocus(next);
  };

  const resetAvatar = () => {
    if (!editor) return;
    setConfig(editor.initial);
    setFocus('body');
    setActiveSection('hair');
    setSaveState('idle');
  };

  const randomizeAvatar = () => {
    if (!editor) return;
    setConfig(editor.randomize());
    setSaveState('idle');
  };

  const saveAvatar = () => {
    if (config) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
        setSaveState('saved');
      } catch {
        setSaveState('idle');
      }
    }
  };

  const exportImage = () => {
    const data = stageRef.current?.snapshot();
    if (!data) return;
    const link = document.createElement('a');
    link.href = data;
    link.download = 'my-3d-avatar.png';
    link.click();
  };

  const chooseGender = (next: 'male' | 'female') => {
    if (next === gender) return;
    setGender(next);
    setFocus('body');
    setSaveState('idle');
  };

  const finishPhotoFlow = (nextConfig: HumanConfig, nextGender: 'male' | 'female') => {
    setGender(nextGender);
    setConfig(nextConfig);
    setShowPhotoFlow(false);
    setSaveState('saved');
    try {
      window.localStorage.setItem('avatar-studio-photo-flow-v1', 'done');
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextConfig));
    } catch {
      // The avatar remains available in memory if local storage is unavailable.
    }
  };

  const skipPhotoFlow = () => {
    setShowPhotoFlow(false);
    try {
      window.localStorage.setItem('avatar-studio-photo-flow-v1', 'done');
    } catch {
      // Skipping still works for the current session.
    }
  };

  const renderControl = (control: any) => {
    if (!config) return null;
    if (control.kind === 'slider') {
      const value = control.value(config);
      return (
        <div className="slider-control" key={control.id}>
          <div className="control-heading">
            <span>{control.label}</span>
            <strong>{formatNumber(value)}</strong>
          </div>
          <input
            type="range"
            min={control.min}
            max={control.max}
            step={control.step}
            value={value}
            onChange={(event) => updateControl(control, Number(event.target.value))}
          />
        </div>
      );
    }

    if (control.kind === 'color') {
      const value = control.value(config);
      return (
        <div className="option-control" key={control.id}>
          <div className="control-heading">
            <span>{control.label}</span>
            <span className="current-color" style={{ background: value }} />
          </div>
          <div className="color-options">
            {control.colors.map((color: string) => (
              <button
                type="button"
                key={color}
                className={'color-dot' + (color.toLowerCase() === value.toLowerCase() ? ' selected' : '')}
                style={{ background: color }}
                aria-label={color}
                title={color}
                onClick={() => updateControl(control, color)}
              />
            ))}
          </div>
        </div>
      );
    }

    const selected = control.value(config);
    const isSwatch = control.display === 'swatch';
    return (
      <div className="option-control" key={control.id}>
        <div className="control-heading">
          <span>{control.label}</span>
          <span className="control-count">{formatNumber(control.options.length)} گزینه</span>
        </div>
        <div className={isSwatch ? 'swatch-options' : 'choice-options'}>
          {control.options.map((option: any) => {
            const isSelected = option.id === selected;
            const label = optionLabel(option);
            const style: React.CSSProperties = {};
            if (isSwatch) {
              style.backgroundColor = option.swatch || '#d7dbe4';
              if (option.preview) style.backgroundImage = 'url(' + option.preview + ')';
            }
            return (
              <button
                type="button"
                key={option.id ?? 'none'}
                className={(isSwatch ? 'swatch-choice' : 'image-choice') + (isSelected ? ' selected' : '')}
                onClick={() => updateControl(control, option.id)}
                title={label}
                aria-label={label}
              >
                <span className="choice-art" style={style}>
                  {!isSwatch && option.preview ? <img src={option.preview} alt="" loading="lazy" draggable={false} /> : null}
                  {!option.preview && option.id === null ? <span className="none-mark">×</span> : null}
                </span>
                {!isSwatch ? <span className="choice-label">{label}</span> : null}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  if (loadError) {
    return (
      <main className="loading-screen">
        <div className="loading-card">
          <div className="loading-mark">A</div>
          <h1>بارگذاری مدل ناموفق بود</h1>
          <p>{loadError}</p>
          <button type="button" className="primary-button" onClick={() => window.location.reload()}>تلاش دوباره</button>
        </div>
      </main>
    );
  }

  if (!pkg || !editor || !config) {
    return (
      <main className="loading-screen">
        <div className="loading-card">
          <div className="loading-mark"><Sparkles size={26} /></div>
          <div className="loading-spinner" />
          <h1>در حال آماده‌سازی آواتار</h1>
          <p>مدل سه‌بعدی و اجزای اولیه در حال بارگذاری هستند.</p>
          <div className="loading-track"><span /></div>
          <small>این مرحله فقط در اولین بار ممکن است کمی زمان ببرد.</small>
        </div>
      </main>
    );
  }

  if (showPhotoFlow) {
    return (
      <PhotoOnboarding
        pkg={pkg}
        initialGender={gender}
        onComplete={finishPhotoFlow}
        onSkip={skipPhotoFlow}
      />
    );
  }

  return (
    <main className="app-shell" dir="rtl">
      <header className="topbar">
        <div className="brand-lockup">
          <div className="brand-symbol"><Sparkles size={20} /></div>
          <div>
            <div className="brand-title">استودیو آواتار</div>
            <div className="brand-subtitle">3D AVATAR STUDIO</div>
          </div>
          <span className="version-pill">آزمایشی ۰.۱</span>
        </div>

        <div className="topbar-actions">
          <span className={'save-indicator' + (saveState === 'saved' ? ' is-saved' : '')}>
            {saveState === 'saved' ? <Check size={14} /> : <span className="status-dot" />}
            {saveState === 'saved' ? 'ذخیره شد' : 'ذخیره محلی خودکار'}
          </span>
          <button type="button" className="top-action secondary" onClick={() => setShowPhotoFlow(true)}>
            <Camera size={16} />
            <span>تطبیق با عکس</span>
          </button>
          <button type="button" className="top-action secondary" onClick={resetAvatar}>
            <RotateCcw size={16} />
            <span>بازنشانی</span>
          </button>
          <button type="button" className="top-action primary" onClick={saveAvatar}>
            <Save size={16} />
            <span>ذخیره آواتار</span>
          </button>
        </div>
      </header>

      <div className="workspace">
        <section className="viewer-column" dir="ltr">
          <div className="viewer-topline" dir="rtl">
            <div className="viewer-title-group">
              <span className="live-dot" />
              <div>
                <strong>پیش‌نمایش زنده</strong>
                <small>{stageReady ? 'مدل سه‌بعدی آماده است' : 'در حال آماده‌سازی مدل...'}</small>
              </div>
            </div>
            <div className="viewer-tools">
              <button type="button" onClick={() => stageRef.current?.zoomOut()} title="کوچک‌نمایی"><ZoomOut size={17} /></button>
              <button type="button" onClick={() => stageRef.current?.zoomIn()} title="بزرگ‌نمایی"><ZoomIn size={17} /></button>
              <button type="button" onClick={() => stageRef.current?.resetView()} title="بازنشانی زاویه"><Maximize2 size={17} /></button>
              <button type="button" onClick={exportImage} title="خروجی تصویر"><Camera size={17} /></button>
            </div>
          </div>

          <div className="stage-shell">
            <div className="stage-glow" />
            <AvatarStage
              ref={stageRef}
              pkg={pkg}
              config={config}
              focus={focus}
              onReady={() => setStageReady(true)}
              onError={setStageError}
            />
            <div className="stage-corner stage-corner-top">۳۶۰°</div>
            <div className="stage-hint"><span className="hint-orbit">↔</span> برای چرخش بکشید <i /> برای زوم اسکرول یا دو انگشت</div>
            {stageError ? <div className="stage-warning">{stageError}</div> : null}
          </div>

          <div className="focus-dock" dir="rtl">
            <button type="button" className={focus === 'body' ? 'active' : ''} onClick={() => setView('body')}>
              <UserRound size={16} /><span>تمام‌قد</span>
            </button>
            <button type="button" className={focus === 'face' ? 'active' : ''} onClick={() => setView('face')}>
              <ScanFace size={16} /><span>صورت</span>
            </button>
            <button type="button" className={focus === 'leftHand' ? 'active' : ''} onClick={() => setView('leftHand')}>
              <Hand size={16} /><span>دست چپ</span>
            </button>
            <button type="button" className={focus === 'rightHand' ? 'active' : ''} onClick={() => setView('rightHand')}>
              <Hand size={16} /><span>دست راست</span>
            </button>
            <button type="button" className={focus === 'leftNails' || focus === 'rightNails' ? 'active' : ''} onClick={() => setView(handSide === 'right' ? 'rightNails' : 'leftNails')}>
              <Sparkles size={16} /><span>نمای ناخن</span>
            </button>
          </div>

          {handMode ? (
            <div className="finger-dock" dir="rtl">
              <span className="finger-dock-title">نمای نزدیک انگشتان</span>
              <div className="finger-buttons">
                <button type="button" className={focus === (handSide + 'Hand') ? 'active' : ''} onClick={() => setView((handSide + 'Hand') as AvatarFocus)}>کل دست</button>
                {FINGER_OPTIONS.map((finger) => (
                  <button
                    type="button"
                    key={finger.id}
                    className={focus === (handSide + finger.id) ? 'active' : ''}
                    onClick={() => setView((handSide + finger.id) as AvatarFocus)}
                  >
                    {finger.label}
                  </button>
                ))}
                <button type="button" className={focus === (handSide + 'Nails') ? 'active' : ''} onClick={() => setView((handSide + 'Nails') as AvatarFocus)}>ناخن‌ها</button>
              </div>
              <p>در این نسخه، زوم و بررسی سه‌بعدی دست و انگشتان فعال است؛ ابزار طراحی و رنگ ناخن در مرحله توسعه بعدی اضافه می‌شود.</p>
            </div>
          ) : null}
        </section>

        <aside className="editor-panel" dir="rtl">
          <div className="editor-heading">
            <div>
              <span className="eyebrow">AVATAR CUSTOMIZER</span>
              <h1>شخصی‌سازی آواتار</h1>
              <p>ظاهر کاراکتر را مرحله‌به‌مرحله بسازید.</p>
            </div>
            <button type="button" className="random-button" onClick={randomizeAvatar} title="ساخت ظاهر تصادفی">
              <Sparkles size={17} />
            </button>
          </div>

          <div className="gender-switch">
            <button type="button" className={gender === 'male' ? 'active' : ''} onClick={() => chooseGender('male')}>
              <UserRound size={16} /> مردانه
            </button>
            <button type="button" className={gender === 'female' ? 'active' : ''} onClick={() => chooseGender('female')}>
              <UserRound size={16} /> زنانه
            </button>
          </div>

          <div className="section-tabs">
            {editor.sections.map((section) => {
              const Icon = SECTION_ICONS[section.id] || Sparkles;
              return (
                <button
                  type="button"
                  key={section.id}
                  className={active?.id === section.id ? 'active' : ''}
                  onClick={() => {
                    setActiveSection(section.id);
                    if (['face', 'skin', 'eyes', 'brows', 'nose', 'mouth', 'ears', 'hair', 'headwear', 'hat'].includes(section.id)) setFocus('face');
                    else setFocus('body');
                  }}
                >
                  <Icon size={16} />
                  <span>{section.label}</span>
                </button>
              );
            })}
          </div>

          <div className="controls-header">
            <div>
              <span className="controls-kicker">EDITING</span>
              <h2>{active?.label || 'شخصی‌سازی'}</h2>
            </div>
            <span className="control-total">{formatNumber(active?.controls.length || 0)} تنظیم</span>
          </div>

          <div className="controls-scroll">
            {active?.controls.map(renderControl)}
            {active?.controls.length === 0 ? <p className="empty-controls">برای این بخش هنوز گزینه‌ای تعریف نشده است.</p> : null}
          </div>

          <div className="editor-footer">
            <span><span className="footer-dot" /> تغییرات به‌صورت محلی نگهداری می‌شوند</span>
            <button type="button" onClick={saveAvatar}><Save size={15} /> ذخیره</button>
          </div>
        </aside>
      </div>

      <footer className="app-footer">
        <span>پردازش عکس روی دستگاه • ذخیره محلی تصاویر</span>
        <span>مدل سه‌بعدی با HumanForge و دارایی‌های CC0</span>
      </footer>
    </main>
  );
}
