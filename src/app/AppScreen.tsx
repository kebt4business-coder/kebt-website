import React, { useEffect, useState } from 'react';
import logoFull from './photos/logo-full.png';
import logoTrans from './photos/logo-transparent.png';
import conceptLivingModern from './photos/concept-living-modern.jpg';
import conceptLivingMinimal from './photos/concept-living-minimal.jpg';
import conceptBedroomModern from './photos/concept-bedroom-modern.jpg';
import styleModern from './photos/style-modern.jpg';
import styleMinimal from './photos/style-minimal.jpg';
import styleNeoclassic from './photos/style-neoclassic.jpg';
import styleFarmhouse from './photos/style-farmhouse.jpg';
import styleIndustrial from './photos/style-industrial.jpg';
import { BeforeAfter } from './BeforeAfter';
const PortalApp = React.lazy(() => import('../portal/App').then((m) => ({ default: m.App })));

type BipEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

// Install button: shows only when the browser says the app is installable
// and it is not already installed. Two placements share the same logic.
function InstallBtn({ cls, tile }: { cls: string; tile?: boolean }) {
  const [evt, setEvt] = useState<BipEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setEvt(e as BipEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setEvt(null);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    if (window.matchMedia('(display-mode: standalone)').matches) setInstalled(true);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);
  if (installed || !evt) return null;
  return (
    <a
      className={cls}
      onClick={async () => {
        try {
          await evt.prompt();
          await evt.userChoice;
        } catch {
          /* dismissed */
        }
        setEvt(null);
      }}
    >
      {tile ? (<><span className="ic">{I.dl(15)}</span><b>حمل التطبيق</b></>) : (<>{I.dl(16)} حمل التطبيق</>)}
    </a>
  );
}

const WA = 'https://wa.me/201006191995';
const PHONE = '01006191995';
const EMAIL = 'kebt4business@gmail.com';
// One greeting line for every WhatsApp message the app sends.
const greet = (name: string, phone: string) => `السلام عليكم شركة الكارما (KEBT)، أنا ${name} — ${phone}`;
const GREET_PLAIN = 'السلام عليكم شركة الكارما (KEBT)، أرغب في الاستفسار عن خدمات التشطيب ومواعيد المعاينة';
const GREET_ONLY = 'السلام عليكم شركة الكارما (KEBT)';
const FB = 'https://www.facebook.com/elkarma.kebt';
const MSG = 'https://m.me/elkarma.kebt';
// Design concepts, not real projects: shown on «أعمالنا» above the real-work placeholder.
// The six finishing styles shown on «الطرز». Design concepts, not executed projects.
const STYLES = [
  { id: 'modern', name: 'مودرن', img: styleModern,
    def: 'خطوط نظيفة وخامات حديثة، جبس بورد بإضاءة مخفية وبورسلين كبير.',
    who: 'يناسب من يريد شكلًا عصريًا وسهل التنظيف.',
    pkgs: 'يناسب كل الباقات.' },
  { id: 'minimal', name: 'مينيمال', img: styleMinimal,
    def: 'أقل تفاصيل وأقل قطع، أبيض وخشب فاتح، ولكل شيء مكانه.',
    who: 'يناسب المساحات الصغيرة ومن لا يحب الزحام.',
    pkgs: 'يناسب بيسك وسيلفر.' },
  { id: 'neoclassic', name: 'نيو كلاسيك', img: styleNeoclassic,
    def: 'كرانيش وتفاصيل جبس بورد، ألوان فاتحة ولمسات ذهبية هادئة.',
    who: 'يناسب من يريد فخامة دون ثقل الكلاسيك.',
    pkgs: 'يناسب جولد ودايموند.' },
  { id: 'farmhouse', name: 'فارم هاوس', img: styleFarmhouse,
    def: 'خشب طبيعي وألوان ترابية ودفء في الملمس.',
    who: 'يناسب من يحب الطابع الريفي.',
    pkgs: 'يناسب سيلفر وجولد.' },
  { id: 'industrial', name: 'إندستريال', img: styleIndustrial,
    def: 'أسمنت وخشب ومعدن وألوان غامقة.',
    who: 'يناسب الشباب والاستوديوهات.',
    pkgs: 'يناسب سيلفر.' },
];
const CONCEPTS = [
  { src: conceptLivingModern, cap: 'الصالة — مودرن', alt: 'تصور تصميمي لصالة مودرن' },
  { src: conceptLivingMinimal, cap: 'الصالة — مينيمال', alt: 'تصور تصميمي لصالة مينيمال' },
  { src: conceptBedroomModern, cap: 'غرفة النوم — مودرن', alt: 'تصور تصميمي لغرفة نوم مودرن' },
];

const money = (n: number) => n.toLocaleString('en-US');
const BUILD = ((import.meta as any).env?.VITE_BUILD as string) || '2026.12';

const PACKAGES = [
  {
    id: 'basic', short: 'بيسك', name: 'باقة بيسك', en: 'BASIC PACKAGE', price: 2600, tagline: 'التشطيب الاقتصادي المعتمد بأعلى جودة تأسيس', ideal: 'الشقق الاستثمارية، الإيجار، أو السكن الاقتصادي العملي', has3d: false, badge: '',
    items: [
      { c: 'سباكة', d: 'تركيب مواسير التغذية والصرف من ماركات معتمدة، مع عزل الحمام كيميائياً لضمان عدم التسريب.' },
      { c: 'كهرباء', d: 'تمديد الكابلات الكهربائية (كابلات الإضاءة والقوة)، تركيب اللوحة الرئيسية وتأسيس نقاط الإضاءة.' },
      { c: 'أرضيات', d: 'سيراميك للأرضيات بتصاميم عصرية وبحد أقصى 150 جنيه للمتر.' },
      { c: 'دهانات', d: 'تأسيس وجهات ومعجون وتشطيب دهانات ماركات معتمدة (فئة اقتصادية).' },
      { c: 'أبواب', d: 'أبواب داخلية اقتصادية متينة للغرف والمداخل.' },
      { c: 'تشطيب كهرباء', d: 'تركيب المفاتيح والبرايز واللقم الكهربائية من ماركات معتمدة فئة اقتصادية.' },
      { c: 'صحي', d: 'طقم صحي قاعدة وحوض فئة اقتصادية + طقم خلاطات معتمدة + حوض استانلس للمطبخ.' }
    ],
  },
  {
    id: 'silver', short: 'سيلفر', name: 'باقة سيلفر', en: 'SILVER PACKAGE', price: 3700, tagline: 'التوازن المثالي بين الأناقة العصرية والميزانية المتوسطة', ideal: 'الشقق السكنية العائلية والوحدات المتوسطة', has3d: false, badge: 'قيمة ممتازة',
    items: [
      { c: 'سباكة', d: 'مواسير التغذية والصرف ماركة PR المعتمدة، مع عزل كيميائي متكامل للحمام.' },
      { c: 'كهرباء', d: 'تمديد كابلات الإضاءة والقوة، تركيب اللوحة الرئيسية + لوحة تيار خفيف، وتأسيس نقاط التكييف (كابلات السويدي الأصلية).' },
      { c: 'أرضيات', d: 'سيراميك فرز أول أو بورسلين للأرضيات بحد أقصى 300 جنيه للمتر.' },
      { c: 'أسقف', d: 'جبسون بورد فلات في الريسبشن + كرانيش ديكورية لكافة الغرف.' },
      { c: 'شبابيك', d: 'ألوميتال قطاع سنجل بزجاج عاكس أبيض عازل للصوت والأتربة.' },
      { c: 'دهانات', d: 'تأسيس ومعجون وتشطيب عالي الجودة ماركات (NIPPON - GLC).' },
      { c: 'أبواب', d: 'باب شقة مصفح تركي نصف تسليخ + أبواب غرف خشب محلي متين.' },
      { c: 'تشطيب كهرباء', d: 'تركيب المفاتيح والبرايز الكهربائية وإضاءات الجبسون بورد (ماركات معتمدة).' },
      { c: 'صحي', d: 'طقم صحي قاعدة وحوض نصف ركبة + طقم خلاطات أنيق + حوض استانلس للمطبخ.' },
      { c: 'ديكورات', d: 'حائط ديكوري مخصص لشاشة التلفزيون (TV Feature Wall).' }
    ],
  },
  {
    id: 'gold', short: 'جولد', name: 'باقة جولد', en: 'GOLD PACKAGE', price: 5300, tagline: 'لمسات فندقية راقية ومواصفات خامات عالمية', ideal: 'الباحثين عن الفخامة والراحة العصرية والتصميم ثلاثي الأبعاد', has3d: true, badge: 'الأكثر شعبية ⭐',
    items: [
      { c: 'معاينة 3D', d: 'تصميم ومعاينة ثلاثية الأبعاد (3D / 360°) مجاناً مع التعاقد لمعاينة الوحدة قبل التنفيذ.' },
      { c: 'سباكة', d: 'مواسير التغذية والصرف ماركة PR الألمانية/المعتمدة مع عزل كيميائي معتمد للحمام.' },
      { c: 'كهرباء', d: 'تمديد كابلات الإضاءة والقوة، لوحة رئيسية + لوحة تيار خفيف، وتأسيس نقاط التكييف (السويدي الأصلي).' },
      { c: 'أرضيات', d: 'سيراميك فرز أول أو بورسلين للأرضيات بحد أقصى 450 جنيه للمتر.' },
      { c: 'أسقف', d: 'جبسون بورد فلات للريسبشن والمطبخ والحمام + بيت نور مخفي ولمسات إضاءة للغرف.' },
      { c: 'شبابيك', d: 'شبابيك UPVC محلي سنجل بزجاج عاكس مانع للصوت وعازل للحرارة والأتربة.' },
      { c: 'دهانات', d: 'تأسيس وتشطيب دهانات راقية بأحدث الصيحات (JOTUN - GLC - NIPPON).' },
      { c: 'أبواب', d: 'باب شقة مصفح تركي تسليخ كامل عالي الأمان + أبواب غرف مستوردة فاخرة.' },
      { c: 'تشطيب كهرباء', d: 'مفاتيح وبرايز ماركات معتمدة فاخرة مع سبوتات وليدات الجبسون بورد.' },
      { c: 'صحي', d: 'طقم صحي قاعدة وحوض بوحدة بورديوم أنيقة + طقم خلاطات معتمدة + حوض استانلس للمطبخ.' },
      { c: 'ديكورات', d: 'حائط ديكوري لشاشة الـ TV + خلفية جدارية ديكورية لغرفة النوم الرئيسية (Master Bedroom).' }
    ],
  },
  {
    id: 'diamond', short: 'دايموند', name: 'باقة دايموند', en: 'DIAMOND PACKAGE', price: 6800, tagline: 'أقصى درجات الرفاهية والتقنيات الذكية والتصميمات الاستثنائية', ideal: 'الفيلات، الدوبلكس، والشقق الفاخرة التي تبحث عن الكمال', has3d: true, badge: 'الفخامة الملكية 👑',
    items: [
      { c: 'معاينة 3D', d: 'تصميم ثلاثي الأبعاد وجولة افتراضية (3D / 360°) شاملة مجاناً مع التعاقد.' },
      { c: 'سباكة', d: 'شبكة تغذية وصرف بنظام PEX المتطور بأعلى معايير الأمان العالمية وعزل كيميائي كامل.' },
      { c: 'كهرباء', d: 'تمديد كابلات القوة والإضاءة، لوحة رئيسية معتمدة + لوحة تيار خفيف، وتأسيس تكييفات (السويدي).' },
      { c: 'أرضيات', d: 'بورسلين ورخام وسيراميك فاخر للأرضيات بحد أقصى 550 جنيه للمتر.' },
      { c: 'أسقف', d: 'جبسون بورد فلات كامل للوحدة بالكامل + شفاط بلاور لسقف المطبخ + فان سقف للحمام.' },
      { c: 'شبابيك', d: 'قطاعات UPVC تركي سنجل بزجاج عاكس معزول للصوت والحرارة والأتربة.' },
      { c: 'دهانات', d: 'تأسيس وتشطيب هجين فاخر مع مؤثرات ديكورية (JOTUN - NIPPON - GLC).' },
      { c: 'أبواب', d: 'باب مصفح تركي تسليخ كامل أمان عالي + أبواب غرف مستوردة بتشطيبات ممتازة.' },
      { c: 'تشطيب كهرباء', d: 'مفاتيح ولوحات وإضاءات ليد كاملة وسبوتات ماجنتيك/عصرية من أرقى الماركات.' },
      { c: 'صحي', d: 'طقم صحي قاعدة معلقة + حوض بوحدة بورديوم حديثة + خلاطات معتمدة + حوض سمارت للمطبخ.' },
      { c: 'ديكورات', d: 'حائط ديكوري TV مع وحدة تخزين سفلية + تجليدات وخلفيات ديكورية لكافة غرف النوم.' }
    ],
  },
];

const STEPS = [
  { n: '01', t: 'المعاينة الميدانية والاستشارة', s: 'زيارة هندسية تفصيلية للوحدة' },
  { n: '02', t: 'التصميم والمقايسة التفصيلية', s: 'رؤية واضحة للأرقام والتصميم' },
  { n: '03', t: 'توقيع العقد واختيار نظام السداد', s: 'ضمان حقوق الطرفين ببنود رسمية' },
  { n: '04', t: 'بدء التنفيذ والتسليم على المفتاح', s: 'تقارير دورية حتى يوم التسليم' },
];

const REGIONS = ['التجمع الخامس', 'الشيخ زايد', '6 أكتوبر', 'حدائق أكتوبر', 'العاصمة الإدارية'];

const S = (p: { d: React.ReactNode; s?: number }) => (
  <svg width={p.s || 15} height={p.s || 15} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">{p.d}</svg>
);
const I = {
  layers: (s?: number) => <S s={s} d={<><path d="M12 3 3 7.5l9 4.5 9-4.5L12 3Z" /><path d="M3 12.5 12 17l9-4.5" /><path d="M3 17 12 21.5 21 17" /></>} />,
  calc: (s?: number) => <S s={s} d={<><rect x="4" y="3" width="16" height="18" rx="3" /><path d="M8 7h8" /><path d="M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01" /></>} />,
  image: (s?: number) => <S s={s} d={<><rect x="3" y="4" width="18" height="16" rx="3" /><path d="m4 16 5-5 4 4 3-3 4 4" /><circle cx="8.5" cy="8.5" r="1.2" /></>} />,
  calendar: (s?: number) => <S s={s} d={<><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M8 3v4M16 3v4M3 10h18" /><path d="m9 15 2 2 4-4" /></>} />,
  steps: (s?: number) => <S s={s} d={<><path d="M4 6h5M4 12h5M4 18h5" /><path d="M13 6h7M13 12h7M13 18h7" /></>} />,
  phone: (s?: number) => <S s={s} d={<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />} />,
  wa: (s?: number) => <S s={s} d={<><path d="M21 11.5a8.5 8.5 0 0 1-12.7 7.4L3 20.5l1.7-5.2A8.5 8.5 0 1 1 21 11.5Z" /><path d="M8.8 8.4c.2-.5.4-.5.7-.5h.5c.2 0 .4 0 .6.4l.7 1.6c.1.2 0 .4-.1.5l-.5.6c-.1.2-.2.3 0 .6.3.5.9 1.2 1.6 1.6.3.2.5.1.6 0l.6-.6c.2-.2.3-.2.5-.1l1.6.7c.2.1.3.2.3.4 0 .5-.2 1.3-.7 1.6-.5.4-1.2.5-1.9.3-1-.3-2.2-.9-3.2-1.9s-1.6-2.1-1.9-3.1c-.2-.7 0-1.5.3-2.1Z" /></>} />,
  mail: (s?: number) => <S s={s} d={<><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></>} />,
  fb: (s?: number) => <S s={s} d={<path d="M15 3h-2a4 4 0 0 0-4 4v3H6v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2Z" />} />,
  msg: (s?: number) => <S s={s} d={<><path d="M12 3.6c-4.5 0-8.2 3-8.2 6.7 0 2.2 1.3 4.1 3.2 5.3v3.5l3.1-1.8c.6.1 1.2.2 1.9.2 4.5 0 8.2-3 8.2-6.7S16.5 3.6 12 3.6Z" /><path d="m12.9 7.9-2.8 3.5h2.2l-.9 2.7 2.9-3.6h-2.2Z" /></>} />,
  back: () => <S s={20} d={<><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>} />,
  dl: (s?: number) => <S s={s} d={<><path d="M12 3v12" /><path d="m7 11 5 5 5-5" /><path d="M4 20h16" /></>} />,
  chev: () => <S s={16} d={<path d="m6 9 6 6 6-6" />} />,
  chevL: (s?: number) => <S s={s} d={<path d="m14 6-6 6 6 6" />} />,
  home: (s?: number) => <S s={s} d={<><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1v-9.5Z" /></>} />,
  user: (s?: number) => <S s={s} d={<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" /></>} />,
  build: (s?: number) => <S s={s} d={<><path d="M3 21h18" /><path d="M6 21V9l6-5 6 5v12" /><path d="M10 21v-5h4v5" /></>} />,
  bell: () => <S s={18} d={<><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.7 21a2 2 0 0 1-3.4 0" /></>} />,
  styles: (s?: number) => <S s={s} d={<><path d="M12 3.4a8.6 8.6 0 0 0 0 17.2c1.2 0 1.9-.8 1.9-1.8 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.1 0-.9.8-1.6 1.7-1.6h1.4c2.1 0 3.6-1.6 3.6-3.6 0-3.9-3.4-7.9-7.6-7.9Z" /><circle cx="8.2" cy="9.4" r=".9" /><circle cx="12" cy="7.4" r=".9" /><circle cx="15.7" cy="9.6" r=".9" /></>} />,
  star: (s?: number) => <S s={s} d={<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" />} />,
  wallet: (s?: number) => <S s={s} d={<><rect x="3" y="6" width="18" height="13" rx="3" /><path d="M3 10h18" /><path d="M16.5 14.5h1.5" /></>} />,
  shield: (s?: number) => <S s={s} d={<><path d="M12 3 5 6v6c0 4.4 3 7.6 7 9 4-1.4 7-4.6 7-9V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></>} />,
  clock: (s?: number) => <S s={s} d={<><circle cx="12" cy="12" r="9" /><path d="M12 7.5V12l3 2" /></>} />,
};

type Screen = 'home' | 'packages' | 'pay' | 'cash' | 'inst' | 'works' | 'book' | 'steps' | 'contact' | 'supervise' | 'supform' | 'why' | 'styles' | 'account';

const SCREENS: Screen[] = ['home', 'packages', 'pay', 'cash', 'inst', 'works', 'book', 'steps', 'contact', 'supervise', 'supform', 'why', 'styles', 'account'];

// Deep links: /#packages (and the other screens) open straight on that screen,
// so a link from the client app lands on the packages page instead of home.
const screenFromHash = (): Screen => {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace('#', '').split('?')[0];
  return (SCREENS as string[]).includes(raw) ? (raw as Screen) : 'home';
};

const TABS: { id: Screen; label: string; icon: (s?: number) => React.ReactNode }[] = [
  { id: 'home', label: 'الرئيسية', icon: I.home },
  { id: 'packages', label: 'الباقات', icon: I.layers },
  { id: 'book', label: 'احجز', icon: I.calendar },
];

const Head = ({ title, long, onBack }: { title: string; long?: boolean; onBack: () => void }) => (
  <header className={'kapp-head' + (long ? ' kapp-head--long' : '')}>
    <div className="slot"><button type="button" className="kapp-back" aria-label="رجوع" onClick={onBack}><I.back /></button></div>
    <h1>{title}</h1>
    <div className="slot" />
  </header>
);

const Label = ({ children }: { children: React.ReactNode }) => (
  <div className="kapp-label"><span>{children}</span><i /></div>
);

export function AppScreen() {
  const [screen, setScreen] = useState<Screen>(screenFromHash);
  const [selPkg, setSelPkg] = useState('basic');
  const [sup, setSup] = useState({ name: '', phone: '', area: '', region: '', need: '' });
  /* «حالة الوحدة الآن» — بنود يكتبها العميل، بتفضل محفوظة على الجهاز */
  const [supItems, setSupItems] = useState<string[]>(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('kb-sup-items') || 'null');
      return Array.isArray(saved) && saved.length ? saved : [''];
    } catch { return ['']; }
  });
  const saveSupItems = (next: string[]) => {
    setSupItems(next);
    try { localStorage.setItem('kb-sup-items', JSON.stringify(next)); } catch { /* ignore */ }
  };
  const [payFrom, setPayFrom] = useState<Screen>('packages');
  const [area, setArea] = useState('');
  const [down, setDown] = useState(35);
  const [months, setMonths] = useState(24);
  const [form, setForm] = useState({ name: '', phone: '', area: '', region: '' });
  const [booting, setBooting] = useState(true);
  /* the style the client picked on the «الطرز» screen — saved locally, then
     attached to their request by the client app once they are signed in */
  const [chosenStyle, setChosenStyle] = useState<string>(() => {
    try { return (JSON.parse(localStorage.getItem('kb-style') || 'null') || {}).id || ''; } catch { return ''; }
  });
  const [styleMsg, setStyleMsg] = useState('');
  const pickStyle = (st: { id: string; name: string }) => {
    try { localStorage.setItem('kb-style', JSON.stringify({ id: st.id, name: st.name, at: Date.now() })); } catch { /* ignore */ }
    setChosenStyle(st.id);
    setStyleMsg('تم اختيار طراز ' + st.name + ' — هتلاقيه في اختياراتك جوه طلبك.');
  };

  useEffect(() => {
    const t = setTimeout(() => setBooting(false), 1450);
    return () => clearTimeout(t);
  }, []);

  /* warm the «حسابي» chunk during idle time so the first tap is instant */
  useEffect(() => {
    const w = window as unknown as { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => number };
    let id = 0;
    const run = () => { import('../portal/App').catch(() => {}); };
    if (typeof w.requestIdleCallback === 'function') id = w.requestIdleCallback(run, { timeout: 2500 });
    else id = window.setTimeout(run, 1500);
    return () => { if (typeof w.requestIdleCallback === 'function') { (window as unknown as { cancelIdleCallback?: (h: number) => void }).cancelIdleCallback?.(id); } else window.clearTimeout(id); };
  }, []);

  useEffect(() => {
    const onHash = () => setScreen(screenFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  /* the board lives in one place only: any admin address inside the client app goes there */
  useEffect(() => {
    const raw = window.location.hash.replace('#', '').split('?')[0];
    if (raw === 'admin' || raw === 'management') window.location.replace('/management/');
  }, []);

  const areaNum = Math.max(0, Number(area) || 0);

  const [calc, setCalc] = useState({ name: '', phone: '' });
  const calcPhoneOk = /^01\d{9}$/.test(calc.phone.replace(/\D/g, ''));
  const calcReady = calc.name.trim().length > 1 && calcPhoneOk;
  const calcGreet = calcReady ? greet(calc.name.trim(), calc.phone.trim()) : '';

  const go = (s: Screen) => () => setScreen(s);
  const activeTab: Screen = screen === 'book' ? 'book' : ['packages', 'pay', 'cash', 'inst'].includes(screen) ? 'packages' : 'home';
  const openPay = (from: Screen, pkgId?: string) => () => {
    setPayFrom(from);
    if (pkgId !== undefined) setSelPkg(pkgId);
    setScreen('pay');
  };

  const clampDown = (v: string) => Math.min(100, Math.max(35, Number(v.replace(/\D/g, '')) || 35));
  const pkg = PACKAGES.find((x) => x.id === selPkg) || PACKAGES[0];
  const basis = areaNum > 0 ? areaNum : 120;
  const ptotal = basis * pkg.price;
  const downEGP = Math.round((ptotal * down) / 100);
  const rest = ptotal - downEGP;
  const interest = Math.round(rest * 0.24 * (months / 12));
  const restAfter = rest + interest;
  const monthly = months > 0 ? Math.round(restAfter / months) : 0;
  const cashMsg = [
    calcGreet,
    '',
    pkg.name,
    'نوع الدفع: نقدي',
    `المساحة: ${basis} م²${areaNum > 0 ? '' : ' (مثال)'}`,
    `سعر المتر: ${money(pkg.price)} ج.م`,
    `الإجمالي: ${money(ptotal)} ج.م`,
  ].join('\n');
  const instMsg = [
    calcGreet,
    '',
    pkg.name,
    'نوع الدفع: تقسيط',
    `المساحة: ${basis} م²${areaNum > 0 ? '' : ' (مثال)'}`,
    `الإجمالي: ${money(ptotal)} ج.م`,
    `نسبة المقدم: ${down}%`,
    `مبلغ المقدم: ${money(downEGP)} ج.م`,
    `القسط الشهري: ${money(monthly)} ج.م`,
    `عدد الشهور: ${months}`,
  ].join('\n');
  const areaNote = areaNum > 0 ? 'الإجمالي محسوب بحسب مساحتك.' : 'هذا مثال محسوب على ١٢٠ م². أدخل مساحتك ليُحسب الإجمالي بحسبها.';
  const areaNoteInst = areaNum > 0 ? 'القسط محسوب بحسب مساحتك.' : 'هذا مثال محسوب على ١٢٠ م². أدخل مساحتك ليُحسب القسط بحسبها.';
  const CalcContact = () => (
    <div className="kapp-card" style={{ marginTop: 12 }}>
      <div className="kapp-field">
        <label>الاسم</label>
        <input className="kapp-input" placeholder="الاسم" value={calc.name} onChange={(e) => setCalc({ ...calc, name: e.target.value })} />
      </div>
      <div className="kapp-field">
        <label>التليفون</label>
        <input className="kapp-input" dir="ltr" inputMode="tel" placeholder="01xxxxxxxxx" value={calc.phone} onChange={(e) => setCalc({ ...calc, phone: e.target.value })} />
        {calc.phone.trim() !== '' && !calcPhoneOk && <span className="kapp-err">رقم الهاتف يجب أن يكون ١١ رقمًا ويبدأ بـ 01</span>}
      </div>
    </div>
  );
  const PkgChips = () => (
    <div className="kapp-pkgsel" role="tablist" aria-label="اختيار الباقة">
      {PACKAGES.map((x) => (
        <button
          key={x.id}
          type="button"
          role="tab"
          aria-selected={pkg.id === x.id}
          className={'kapp-pk' + (pkg.id === x.id ? ' on' : '')}
          onClick={() => setSelPkg(x.id)}
        >
          <b>{x.short}</b>
          <span><bdi dir="ltr">{money(x.price)}</bdi> / م²</span>
        </button>
      ))}
    </div>
  );

  const phoneOk = /^01\d{9}$/.test(form.phone.replace(/\D/g, ''));
  const supPhoneOk = /^01\d{9}$/.test(sup.phone.replace(/\D/g, ''));
  const supReady = sup.name.trim().length > 1 && supPhoneOk && sup.region !== '';
  const ready = form.name.trim().length > 1 && phoneOk && form.region !== '';
  const bookMsg = [
    greet(form.name.trim(), form.phone.trim()),
    '',
    `المساحة: ${form.area || '-'} م²`,
    `المنطقة: ${form.region}`,
  ].join('\n');
  const knownName = form.name.trim().length > 1 ? form.name.trim() : calc.name.trim();
  const knownPhone = /^01\d{9}$/.test(form.phone.replace(/\D/g, '')) ? form.phone.trim() : calcPhoneOk ? calc.phone.trim() : '';
  const contactMsg = knownName.length > 1 && knownPhone
    ? [greet(knownName, knownPhone), '', 'أرغب في الاستفسار عن خدمات التشطيب ومواعيد المعاينة'].join('\n')
    : GREET_PLAIN;
  const contactHref = `${WA}?text=${encodeURIComponent(contactMsg)}`;


  if (screen === 'account') {
    return (
      <div className="kapp-shell">
        <div className="kapp">
            <div className="kweb-bar">
              <div className="kweb-in">
                <a className="kweb-logo" onClick={go('home')} aria-label="كارما KEBT"><img src={logoTrans} alt="كارما KEBT" /></a>
                <nav className="kweb-nav" aria-label="تنقل الموقع">
                  {([['home', 'الرئيسية'], ['styles', 'الطرز'], ['packages', 'الباقات'], ['works', 'أعمالنا'], ['steps', 'مراحل التنفيذ'], ['contact', 'اتصل بنا']] as [Screen, string][]).map(([id, label]) => (
                    <a key={id} onClick={go(id)}>{label}</a>
                  ))}
                </nav>
                <a className="kweb-cta" href={contactHref} target="_blank" rel="noreferrer">{I.wa(16)} تواصل على واتساب</a>
              </div>
            </div>
          <div className="kapp-accountbody">
            <React.Suspense fallback={<div className="kapp-accountload kapp-accountskel" aria-busy="true"><div className="kb-skel" dir="rtl"><div className="kb-skelhead"><div className="kb-skelbar w40" /><div className="kb-skelbar w25" /><div className="kb-skelcirc" /></div><div className="kb-skelrow" /><div className="kb-skelcard"><div className="kb-skelbar w60" /><div className="kb-skelbar w80" /><div className="kb-skelbar w50" /></div></div></div>}>
              <PortalApp />
            </React.Suspense>
          </div>
          <div className="kapp-foot">
            <nav className="kapp-tabs" aria-label="تنقل">
              {TABS.map((t) => (
                <button key={t.id} type="button" className="kapp-tab" onClick={go(t.id)}>
                  <span className="ic">{t.icon(17)}</span>
                  <span>{t.label}</span>
                </button>
              ))}
              <button type="button" className="kapp-tab on" onClick={() => setScreen('account')}>
                <span className="ic">{I.user(17)}</span>
                <span>حسابي</span>
              </button>
            </nav>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="kapp-shell">
      <div className="kapp">
            {booting && (
              <div className="kapp-splash"><img src={logoFull} alt="كارما KEBT" /></div>
            )}
            {/* Desktop-only top bar: the phone app keeps its own header and tab bar. */}
            <div className="kweb-bar">
              <div className="kweb-in">
                <a className="kweb-logo" onClick={go('home')} aria-label="كارما KEBT"><img src={logoTrans} alt="كارما KEBT" /></a>
                <nav className="kweb-nav" aria-label="تنقل الموقع">
                  {([['home', 'الرئيسية'], ['styles', 'الطرز'], ['packages', 'الباقات'], ['works', 'أعمالنا'], ['steps', 'مراحل التنفيذ'], ['contact', 'اتصل بنا']] as [Screen, string][]).map(([id, label]) => (
                    <a key={id} className={screen === id ? 'on' : ''} onClick={go(id)}>{label}</a>
                  ))}
                </nav>
                <a className="kweb-cta" href={contactHref} target="_blank" rel="noreferrer">{I.wa(16)} تواصل على واتساب</a>
              </div>
            </div>
            <div className="kapp-body">
              {screen === 'home' && (
                <>
                  <div className="kapp-brand">
                    <img src={logoTrans} alt="كارما KEBT" />
                  </div>
                  <div className="kapp-pad kapp-home">
                    <h2 className="kapp-h1">تشطيبات متكاملة بأعلى معايير الجودة والإتقان</h2>
                    <p className="kapp-intro">ندرك أن عملية التشطيب قد تكون تجربة مرهقة ومكلفة؛ لذلك بنَينا في شركة الكارما (KEBT) نموذج عمل هندسي متكامل يضمن لك الشفافية التامة بدون مصاريف مخفية، الالتزام الصارم بمواعيد الاستلام، وباقات مرنة تبدأ من ٢٬٦٠٠ ج.م / م² مع تسهيلات تقسيط حقيقية.</p>
                    <BeforeAfter compact />
                    <p className="kapp-ba-note">تصور تصميمي — ليس مشروعًا منفذًا.</p>
                    <Label>أنظمة التعاقد</Label>
                    <div className="kapp-choice">
                      <a className="kapp-big" onClick={go('supervise')}>
                        <span className="ic">{I.build(18)}</span>
                        <b>التعاقد بالنسبة على الإشراف والتنفيذ</b>
                        <span>نسبة <bdi dir="ltr">15%</bdi> فقط على التكلفة الفعلية</span>
                      </a>
                      <a className="kapp-big dark" onClick={go('packages')}>
                        <span className="ic">{I.layers(18)}</span>
                        <b>تعاقد بنظام الباقات</b>
                        <span>سعر محدد وواضح للمتر يشمل الخامات والمصنعيات</span>
                      </a>
                    </div>
                    <Label>خدمات</Label>
                    <p className="kapp-note" style={{ marginTop: 0, marginBottom: 8 }}>ضمان 3 سنوات · أكثر من 250 وحدة مسلّمة</p>
                    <div className="kapp-grid2">
                      <a className="kapp-t2" onClick={go('styles')}><span className="ic">{I.styles(15)}</span><b>الطرز</b></a>
                      <a className="kapp-t2" onClick={go('book')}><span className="ic">{I.calendar(15)}</span><b>احجز معاينة</b></a>
                      <a className="kapp-t2" onClick={openPay('home', '')}><span className="ic">{I.calc(15)}</span><b>الحاسبة</b></a>
                      <a className="kapp-t2" onClick={go('works')}><span className="ic">{I.image(15)}</span><b>أعمالنا</b></a>
                      <a className="kapp-t2 wide" onClick={go('steps')}><span className="ic">{I.steps(15)}</span><b>مراحل التنفيذ</b></a>
                      <a className="kapp-t2 wide" onClick={go('why')}><span className="ic">{I.star(15)}</span><b>لماذا كارما</b></a>
                      <a className="kapp-t2 wide" onClick={go('contact')}><span className="ic">{I.phone(15)}</span><b>اتصل بنا</b></a>
                      <InstallBtn cls="kapp-t2 wide" tile />
                    </div>
                  </div>
                </>
              )}

              {screen === 'supervise' && (
                <>
                  <Head title="التعاقد بالنسبة على الإشراف والتنفيذ" long onBack={go('home')} />
                  <div className="kapp-pad kapp-fill" style={{ paddingTop: 14 }}>
                    <p className="kapp-subnote" style={{ margin: '0 0 10px', color: 'var(--muted)' }}>نسبة <bdi dir="ltr">15%</bdi> فقط على التكلفة الفعلية</p>
                    <div className="kapp-card">
                      <p className="kapp-para">تحكم كامل في اختيار الخامات المستخدمة وعملية التنفيذ من خلال مقايسة تفصيلية للأعمال، وتُحسب أتعاب الشركة بنسبة <bdi dir="ltr">15%</bdi> على إجمالي مشتريات وتنفيذ التشطيب.</p>
                      <ul className="kapp-bullets">
                        <li>نسبة <bdi dir="ltr">15%</bdi> فقط على إجمالي التكلفة الفعلية للمشتريات والأعمال التنفيذية</li>
                        <li>حرية مطلقة في اختيار وتغيير الخامات والبراندات بحسب تفضيلاتك</li>
                        <li>فواتير ومستندات حقيقية للمشتريات بشفافية <bdi dir="ltr">100%</bdi></li>
                        <li>إشراف هندسي يومي دقيق لضمان أعلى مواصفات الكود الهندسي</li>
                      </ul>
                    </div>
                    <p className="kapp-fee-line">مناسب لـ: أصحاب الفيلات والمساحات الكبيرة والوحدات التجارية ذات المواصفات الخاصة والتصاميم المخصصة</p>
                    <a className="kapp-btn kapp-btn--ink" style={{ marginTop: 'auto' }} onClick={go('supform')}>طلب معاينة وإعداد مقايسة بنسبة <bdi dir="ltr">15%</bdi></a>
                    <p className="kapp-note" style={{ marginTop: 10 }}>الخطوة التالية: مواصفات الوحدة، ثم إرسال طلب المقايسة على واتساب.</p>
                  </div>
                </>
              )}

              {screen === 'why' && (
                <>
                  <Head title="لماذا يختار عملاؤنا شركة الكارما (KEBT)؟" long onBack={go('home')} />
                  <div className="kapp-pad" style={{ paddingTop: 14 }}>
                    <p className="kapp-intro" style={{ margin: '0 0 12px' }}>بنينا نموذج عملنا على ثلاثة أركان صلبة تضمن للعملاء والشركاء تجربة تشطيب هندسية راقية، خالية من المتاعب والمفاجآت المالية.</p>
                    <div className="kapp-card">
                      <div className="kapp-step">
                        <i>١</i>
                        <div>
                          <h4>الالتزام بالمواعيد</h4>
                          <p>جدول زمني محدد وواضح لكل مرحلة من مراحل التنفيذ مع تقارير متابعة دورية تضمن استلام وحدتك دون أي تأخير.</p>
                        </div>
                      </div>
                      <div className="kapp-step">
                        <i>٢</i>
                        <div>
                          <h4>الشفافية التامة</h4>
                          <p>مقايسة تفصيلية دقيقة تحدد نوعية الخامات والأسعار والتكلفة بكل وضوح قبل بدء العمل، دون مفاجآت مالية.</p>
                        </div>
                      </div>
                      <div className="kapp-step">
                        <i>٣</i>
                        <div>
                          <h4>مرونة السداد</h4>
                          <p>أنظمة سداد متعددة تشمل الدفع الكاش بمراحل تنفيذية ميسرة، أو تقسيط يصل حتى 24 شهراً.</p>
                        </div>
                      </div>
                    </div>
                    <div className="kapp-quote">«نحن ندرك أن التشطيب يمثل استثمار العمر؛ لذلك نضمن لك حماية ميزانيتك، وتوثيق كافة البنود بعقد رسمي ملزم يحفظ حقوقك كاملة.»</div>
                  </div>
                </>
              )}

              {screen === 'supform' && (
                <>
                  <Head title="مواصفات الوحدة" onBack={go('supervise')} />
                  <div className="kapp-pad kapp-fill" style={{ paddingTop: 16 }}>
                    <div className="kapp-card">
                      <div className="kapp-field">
                        <label>الاسم</label>
                        <input className="kapp-input" placeholder="الاسم" value={sup.name} onChange={(e) => setSup({ ...sup, name: e.target.value })} />
                      </div>
                      <div className="kapp-field">
                        <label>الهاتف</label>
                        <input className="kapp-input" dir="ltr" inputMode="tel" placeholder="01xxxxxxxxx" value={sup.phone} onChange={(e) => setSup({ ...sup, phone: e.target.value })} />
                        {sup.phone.trim() !== '' && !supPhoneOk && <span className="kapp-err">رقم الهاتف يجب أن يكون ١١ رقمًا ويبدأ بـ 01</span>}
                      </div>
                      <div className="kapp-field">
                        <label>مساحة الوحدة (م²)</label>
                        <input className="kapp-input" dir="ltr" inputMode="decimal" placeholder="120" value={sup.area} onChange={(e) => setSup({ ...sup, area: e.target.value })} />
                      </div>
                      <div className="kapp-field">
                        <label>المنطقة</label>
                        <select className={'kapp-input' + (sup.region ? '' : ' is-empty')} value={sup.region} onChange={(e) => setSup({ ...sup, region: e.target.value })}>
                          <option value="" disabled>اختر المنطقة</option>
                          {REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
                        </select>
                      </div>
                      <div className="kapp-field">
                        <label>حالة الوحدة الآن</label>
                        <div className="kapp-items">
                          {supItems.map((it, ii) => (
                            <div className="kapp-itemrow" key={ii}>
                              <input
                                className="kapp-input"
                                placeholder="مثال: كهرباء"
                                value={it}
                                onChange={(e) => saveSupItems(supItems.map((x, j) => (j === ii ? e.target.value : x)))}
                              />
                              <button
                                type="button"
                                className="kapp-itemdel"
                                aria-label="شيل البند"
                                onClick={() => saveSupItems(supItems.length > 1 ? supItems.filter((_, j) => j !== ii) : [''])}
                              >×</button>
                            </div>
                          ))}
                          <button type="button" className="kapp-itemadd" onClick={() => saveSupItems([...supItems, ''])}>+ إضافة بند</button>
                        </div>
                        <span className="kapp-note" style={{ marginTop: 4 }}>اكتبها بند بند — كهرباء، سباكة، محارة، سيراميك… (اختياري)</span>
                      </div>
                      <div className="kapp-field">
                        <label>المطلوب</label>
                        <textarea className="kapp-input kapp-textarea" placeholder="مثال: تشطيب وحدة ٣ غرف، سباكة وكهرباء ودهانات" value={sup.need} onChange={(e) => setSup({ ...sup, need: e.target.value })} />
                      </div>
                    </div>
                    <p className="kapp-fee-line">نسبة الإشراف <bdi dir="ltr">15%</bdi> على إجمالي التكلفة الفعلية.</p>
                    <button
                      type="button"
                      className={'kapp-btn kapp-btn--ink' + (supReady ? '' : ' is-off')}
                      style={{ marginTop: 'auto' }}
                      disabled={!supReady}
                      onClick={() => {
                        try {
                          localStorage.setItem('kb-sup-req', JSON.stringify({
                            name: sup.name.trim(), phone: sup.phone.trim(), area: sup.area,
                            region: sup.region, need: sup.need.trim(),
                            items: supItems.map((x) => x.trim()).filter(Boolean),
                          }));
                        } catch { /* ignore */ }
                        window.location.hash = '#account';
                        go('account');
                      }}
                    >إرسال طلب المقايسة</button>
                    <p className="kapp-note" style={{ marginTop: 10 }}>{supReady ? 'الطلب هيتسجل في حسابك — خطوة واحدة بس: كلمة السر.' : 'الاسم ورقم الهاتف والمنطقة مطلوبة لإرسال الطلب.'}</p>
                  </div>
                </>
              )}

              {screen === 'packages' && (
                <>
                  <Head title="الباقات" onBack={go('home')} />
                  <div className="kapp-pkgsel" role="tablist" aria-label="اختيار الباقة">
                    {PACKAGES.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        role="tab"
                        aria-selected={selPkg === p.id}
                        className={'kapp-pk' + (selPkg === p.id ? ' on' : '')}
                        onClick={() => setSelPkg(p.id)}
                      >
                        <b>{p.short}</b>
                        <span><bdi dir="ltr">{money(p.price)}</bdi> / م²</span>
                      </button>
                    ))}
                  </div>
                  <div className="kapp-pad" style={{ paddingTop: 16 }}>
                    {PACKAGES.filter((p) => p.id === selPkg).map((p) => (
                      <div className="kapp-card kapp-pkgd" key={p.id}>
                        <div className="kapp-name">
                          <div style={{ minWidth: 0 }}>
                            <h3>{p.name} <em>{p.en}</em></h3>
                            <span className="kapp-pkg-tag">{p.tagline}</span>
                          </div>
                          <div className="kapp-price"><b><bdi dir="ltr">{money(p.price)}</bdi></b><small>ج.م / م²</small></div>
                        </div>
                        <p className="kapp-pkg-incl">شامل الخامات والمصنعيات</p>
                        <div className="kapp-pkg-meta-row">
                          <span>{p.items.length} بنود</span>
                          {p.has3d && <span className="kapp-chip">معاينة 3D</span>}
                          {p.badge && <span className="kapp-chip">{p.badge.replace(/[^\u0600-\u06FF\s]/g, '').trim()}</span>}
                        </div>
                        <p className="kapp-pkg-ideal">مثالي لـ: {p.ideal}</p>
                        <ul className="kapp-items">
                          {p.items.map((it) => (
                            <li key={it.c}><b>{it.c}</b><span>{it.d}</span></li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {screen === 'pay' && (
                <>
                  <Head title="أنظمة الدفع" onBack={go(payFrom)} />
                  <div className="kapp-pad kapp-fill" style={{ paddingTop: 14 }}>
                    <p className="kapp-lead">اختر نظام الدفع لعرض التكلفة، ثم أرسل الطلب على واتساب.</p>
                    <a className="kapp-paybig" onClick={go('cash')}>
                      <span className="ic">{I.wallet(17)}</span>
                      <b>نظام الكاش</b>
                    </a>
                    <a className="kapp-paybig dark" style={{ marginTop: 8 }} onClick={go('inst')}>
                      <span className="ic">{I.calendar(17)}</span>
                      <b>نظام التقسيط</b>
                    </a>
                  </div>
                </>
              )}

              {screen === 'cash' && (
                <>
                  <Head title="نظام الكاش" onBack={go('pay')} />
                  <PkgChips />
                  <div className="kapp-pad" style={{ paddingTop: 12 }}>
                    <div className="kapp-card">
                      <div className="kapp-field" style={{ marginBottom: 0 }}>
                        <label htmlFor="cash-area">مساحة الوحدة (م²)</label>
                        <input id="cash-area" className="kapp-input" dir="ltr" inputMode="decimal" placeholder="120" value={area} onChange={(e) => setArea(e.target.value)} />
                      </div>
                    </div>
                    <div className="kapp-card" style={{ marginTop: 12 }}>
                      <div className="kapp-calcrow"><span>سعر المتر</span><b><bdi dir="ltr">{money(pkg.price)}</bdi> ج.م</b></div>
                      <div className="kapp-calcrow"><span>المساحة</span><b><bdi dir="ltr">{basis}</bdi> م²</b></div>
                      <div className="kapp-calcrow big"><span>الإجمالي</span><b><bdi dir="ltr">{money(ptotal)}</bdi> ج.م</b></div>
                    </div>
                    <p className="kapp-note" style={{ textAlign: 'right', marginTop: 10 }}>{areaNote}</p>
                    <CalcContact />
                    <p className="kapp-note" style={{ marginTop: 10 }}>{calcReady ? 'سيُفتح واتساب والبيانات جاهزة، ثم ترسل الرسالة بنفسك.' : 'الاسم ورقم الهاتف مطلوبان لإرسال الطلب.'}</p>
                  </div>
                </>
              )}

              {screen === 'inst' && (
                <>
                  <Head title="نظام التقسيط" onBack={go('pay')} />
                  <PkgChips />
                  <div className="kapp-pad" style={{ paddingTop: 12 }}>
                    <div className="kapp-card">
                      <div className="kapp-field" style={{ marginBottom: 0 }}>
                        <label htmlFor="inst-area">مساحة الوحدة (م²)</label>
                        <input id="inst-area" className="kapp-input" dir="ltr" inputMode="decimal" placeholder="120" value={area} onChange={(e) => setArea(e.target.value)} />
                      </div>
                    </div>
                    <div className="kapp-card" style={{ marginTop: 12 }}>
                      <div className="kapp-calcrow big" style={{ borderTop: 0, marginTop: 0, paddingTop: 0 }}><span>الإجمالي</span><b><bdi dir="ltr">{money(ptotal)}</bdi> ج.م</b></div>
                      <div className="kapp-inst">
                        <div className="kapp-inst-field" style={{ width: '100%' }}>
                          <label htmlFor="inst-down">نسبة المقدم %</label>
                          <input id="inst-down" dir="ltr" inputMode="numeric" value={down} onChange={(e) => setDown(clampDown(e.target.value))} onBlur={() => setDown((d) => Math.min(100, Math.max(35, d)))} />
                        </div>
                        <p className="kapp-note" style={{ textAlign: 'right', margin: '6px 0 0' }}>الحد الأدنى للمقدم <bdi dir="ltr">35%</bdi>.</p>
                        <div className="kapp-inst-out">
                          <div><span>المقدم (<bdi dir="ltr">{down}%</bdi>)</span><b><bdi dir="ltr">{money(downEGP)}</bdi> ج.م</b></div>
                        </div>
                        <div className="kapp-inst-months" style={{ marginTop: 8 }}>
                          {[12, 18, 24].map((m) => (
                            <button key={m} type="button" className={m === months ? 'on' : ''} onClick={() => setMonths(m)}>{m} شهر</button>
                          ))}
                        </div>
                        <div className="kapp-inst-out">
                          <div className="big"><span>القسط الشهري</span><b><bdi dir="ltr">{money(monthly)}</bdi> ج.م</b></div>
                        </div>
                      </div>
                    </div>
                    <p className="kapp-note" style={{ textAlign: 'right', marginTop: 10 }}>{areaNote}</p>
                    <CalcContact />
                    <p className="kapp-note" style={{ marginTop: 10 }}>{calcReady ? 'سيُفتح واتساب والبيانات جاهزة، ثم ترسل الرسالة بنفسك.' : 'الاسم ورقم الهاتف مطلوبان لإرسال الطلب.'}</p>
                  </div>
                </>
              )}

              {screen === 'styles' && (
                <>
                  <Head title="الطرز" onBack={go('home')} />
                  <div className="kapp-pad" style={{ paddingTop: 14 }}>
                    <p className="kapp-style-disclaimer">تصورات تصميمية لكل طراز — ليست مشاريع منفذة.</p>
                    {styleMsg ? <div className="kapp-style-msg">{styleMsg}</div> : null}
                    <div className="kapp-stack">
                      {STYLES.map((st) => (
                        <div className="kapp-card kapp-style" key={st.id}>
                          <img className="kapp-style-img" src={st.img} alt={`تصور تصميمي لطراز ${st.name}`} />
                          <b className="kapp-style-name">{st.name}</b>
                          <p className="kapp-style-line">{st.def}</p>
                          <p className="kapp-style-line">{st.who}</p>
                          <p className="kapp-style-pkg">{st.pkgs}</p>
                          {chosenStyle === st.id ? (
                            <div className="kapp-style-chosen">
                              <b>✓ طراز {st.name} مختار</b>
                              <span>مسجل في اختياراتك جوه طلبك — تقدر تغيّره في أي وقت.</span>
                            </div>
                          ) : (
                            <button type="button" className="kapp-btn kapp-btn--ink" onClick={() => pickStyle(st)}>أرغب في هذا الطراز</button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {screen === 'works' && (
                <>
                  <Head title="أعمالنا" onBack={go('home')} />
                  <div className="kapp-pad" style={{ paddingTop: 0 }}>
                    <Label>قبل وبعد</Label>
                    <BeforeAfter />
                    <p className="kapp-ba-note">تصور تصميمي — ليس مشروعًا منفذًا.</p>
                    <Label>تصورات تصميمية</Label>
                    <div className="kapp-concepts">
                      {CONCEPTS.map((c) => (
                        <figure className="kapp-concept" key={c.cap}>
                          <img src={c.src} alt={c.alt} />
                          <figcaption>{c.cap}</figcaption>
                        </figure>
                      ))}
                    </div>
                    <p className="kapp-concept-note">تصورات تصميمية لأنماط التشطيب — ليست مشاريع منفذة.</p>
                    <div className="kapp-empty" style={{ marginTop: 18 }}>
                      <span className="ic">{I.image(20)}</span>
                      <b>صور المشاريع لم تُضف بعد</b>
                      <p>لم تُرفع صور من أعمالنا حتى الآن، ولا نعرض صورًا من أعمال جهات أخرى. تُعرض صور وحداتنا هنا فور توفرها.</p>
                      <a className="kapp-btn" href={FB} target="_blank" rel="noreferrer">{I.fb(15)} شاهد أعمالنا على فيسبوك</a>
                    </div>
                  </div>
                </>
              )}

              {screen === 'book' && (
                <>
                  <Head title="احجز معاينة" onBack={go('home')} />
                  <div className="kapp-pad kapp-fill" style={{ paddingTop: 16 }}>
                    <div className="kapp-card">
                      <div className="kapp-field">
                        <label>الاسم</label>
                        <input className="kapp-input" placeholder="الاسم" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                      </div>
                      <div className="kapp-field">
                        <label>الهاتف</label>
                        <input className="kapp-input" dir="ltr" inputMode="tel" placeholder="01xxxxxxxxx" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                        {form.phone.trim() !== '' && !phoneOk && <span className="kapp-err">رقم الهاتف يجب أن يكون ١١ رقمًا ويبدأ بـ 01</span>}
                      </div>
                      <div className="kapp-field">
                        <label>مساحة الوحدة (م²)</label>
                        <input className="kapp-input" dir="ltr" inputMode="decimal" placeholder="120" value={form.area} onChange={(e) => setForm({ ...form, area: e.target.value })} />
                      </div>
                      <div className="kapp-field">
                        <label>المنطقة</label>
                        <select className={'kapp-input' + (form.region ? '' : ' is-empty')} value={form.region} onChange={(e) => setForm({ ...form, region: e.target.value })}>
                          <option value="" disabled>اختر المنطقة</option>
                          {REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
                        </select>
                      </div>
                    </div>
                    {ready ? (
                      <a className="kapp-btn kapp-btn--ink" style={{ marginTop: 'auto' }} href={`${WA}?text=${encodeURIComponent(bookMsg)}`} target="_blank" rel="noreferrer">{I.wa(16)} إرسال الحجز على واتساب</a>
                    ) : (
                      <button type="button" className="kapp-btn kapp-btn--ink is-off" style={{ marginTop: 'auto' }} disabled>{I.wa(16)} إرسال الحجز على واتساب</button>
                    )}
                    <p className="kapp-note" style={{ marginTop: 10 }}>{ready ? 'سيُفتح واتساب والبيانات جاهزة، ثم ترسل الرسالة بنفسك.' : 'الاسم ورقم الهاتف والمنطقة مطلوبة لإرسال الحجز.'}</p>
                  </div>
                </>
              )}

              {screen === 'steps' && (
                <>
                  <Head title="مراحل التنفيذ" onBack={go('home')} />
                  <div className="kapp-pad" style={{ paddingTop: 16 }}>
                    <div className="kapp-stack">
                      {STEPS.map((s) => (
                        <div className="kapp-card" key={s.n} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                          <span style={{ fontFamily: 'var(--kufi)', fontWeight: 700, fontSize: 18, color: 'var(--faint)', flex: 'none' }}>{s.n}</span>
                          <div>
                            <b style={{ display: 'block', fontFamily: 'var(--kufi)', fontSize: 13, lineHeight: '22px' }}>{s.t}</b>
                            <span style={{ fontSize: 11.5, color: 'var(--muted)' }}>{s.s}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {screen === 'contact' && (
                <>
                  <Head title="اتصل بنا" onBack={go('home')} />
                  <div className="kapp-pad kapp-fill" style={{ paddingTop: 16 }}>
                    <div className="kapp-rows">
                      <div className="kapp-row">
                        <span className="ic">{I.clock(15)}</span><span style={{ whiteSpace: 'nowrap', flex: 'none' }}>مواعيد العمل</span>
                        <div style={{ marginInlineStart: 'auto', textAlign: 'end', flex: 1, minWidth: 0 }}>
                          <b style={{ display: 'block', margin: 0, fontSize: 11.5, fontWeight: 600, lineHeight: '18px', whiteSpace: 'nowrap' }}>السبت – الخميس · ١٠ ص – ٥ م</b>
                          <span style={{ fontSize: 10.5, color: 'var(--faint)', display: 'block', lineHeight: '16px' }}>الجمعة إجازة</span>
                        </div>
                      </div>
                      <a className="kapp-row" href={`tel:${PHONE}`}><span className="ic">{I.phone(15)}</span><span>الهاتف</span><b><bdi dir="ltr">{PHONE}</bdi></b></a>
                      <a className="kapp-row" href={contactHref} target="_blank" rel="noreferrer"><span className="ic">{I.wa(15)}</span><span>واتساب</span><b>إرسال رسالة</b></a>
                      <a className="kapp-row" href={MSG} target="_blank" rel="noreferrer"><span className="ic">{I.msg(15)}</span><span>ميسنجر</span><b>المحادثة</b></a>
                      <a className="kapp-row" href={`mailto:${EMAIL}`}><span className="ic">{I.mail(15)}</span><span>البريد الإلكتروني</span><b style={{ fontSize: 11 }}>{EMAIL}</b></a>
                      <a className="kapp-row" href={FB} target="_blank" rel="noreferrer"><span className="ic">{I.fb(15)}</span><span>فيسبوك</span><b>الصفحة</b></a>
                    </div>
                    <a className="kapp-btn kapp-btn--ink" style={{ marginTop: 'auto' }} href={contactHref} target="_blank" rel="noreferrer">{I.wa(16)} تواصل معنا على واتساب</a>
                    <p className="kapp-note" style={{ marginTop: 8 }}>نسخة <bdi dir="ltr">{BUILD}</bdi></p>
                  </div>
                </>
              )}
            </div>
            <div className="kapp-foot">
              {screen === 'packages' && (
                <a className="kapp-btn kapp-btn--ink kapp-foot-btn" onClick={openPay('packages')}>احسب التكلفة واطلب</a>
              )}
              {screen === 'cash' && (calcReady ? (
                <a className="kapp-btn kapp-btn--ink kapp-foot-btn" href={`${WA}?text=${encodeURIComponent(cashMsg)}`} target="_blank" rel="noreferrer">{I.wa(16)} اطلب نقدًا</a>
              ) : (
                <button type="button" className="kapp-btn kapp-btn--ink kapp-foot-btn is-off" disabled>{I.wa(16)} اطلب نقدًا</button>
              ))}
              {screen === 'inst' && (calcReady ? (
                <a className="kapp-btn kapp-btn--ink kapp-foot-btn" href={`${WA}?text=${encodeURIComponent(instMsg)}`} target="_blank" rel="noreferrer">{I.wa(16)} اطلب بالتقسيط</a>
              ) : (
                <button type="button" className="kapp-btn kapp-btn--ink kapp-foot-btn is-off" disabled>{I.wa(16)} اطلب بالتقسيط</button>
              ))}
            <nav className="kapp-tabs" aria-label="تنقل">
              {TABS.map((t) => (
                <button key={t.id} type="button" className={'kapp-tab' + (activeTab === t.id ? ' on' : '')} onClick={go(t.id)}>
                  <span className="ic">{t.icon(17)}</span>
                  <span>{t.label}</span>
                </button>
              ))}
              <button type="button" className={'kapp-tab' + (screen === 'account' ? ' on' : '')} onClick={() => setScreen('account')}>
                <span className="ic">{I.user(17)}</span>
                <span>حسابي</span>
              </button>
            </nav>
            </div>
      </div>
    </div>
  );
}
