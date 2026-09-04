import React from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { ABOUT_DATA, COMPANY_INFO } from '../data/companyData';
import { KebtLogo } from '../components/KebtLogo';
import { PageTab } from '../types';
import { 
  ShieldCheck, 
  Award, 
  Clock, 
  Users, 
  CheckCircle2, 
  XCircle, 
  Target, 
  Eye, 
  ChevronLeft, 
  FileCheck, 
  Compass, 
  Sparkles,
  Phone
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageTab) => void;
  onOpenConsultation: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenConsultation }) => {
  const { companyInfo } = useSiteData();

  const comparisonRows = [
    {
      feature: 'الجدول الزمني وغرامات التأخير',
      kebt: 'جدول زمني إلزامي في العقد الرسمي مع غرامات تأخير لصالح العميل',
      market: 'مواعيد شفهية وتأخيرات مستمرة قد تمتد لأشهر وسنوات'
    },
    {
      feature: 'ضمان الأعمال بعد التسليم',
      kebt: 'شهادة ضمان معتمدة رسمياً لمدة 3 سنوات على كافة الأعمال المنفذة',
      market: 'لا يوجد أي ضمان، وتنتهي العلاقة بمجرد استلام آخر دفعة'
    },
    {
      feature: 'وضوح المقايسة والتسعير',
      kebt: 'مقايسة تفصيلية مفندة بالأسعار ونوعية الخامات والماركات بدون أي مصاريف خفية',
      market: 'تقديرات تقريبية ومفاجآت مالية ومطالبات بزيادات مستمرة'
    },
    {
      feature: 'الإشراف الهندسي الميداني',
      kebt: 'مهندسون نقابيون متواجدون يومياً بالموقع مع تقارير وفيديوهات موثقة',
      market: 'اعتماد كامل على الصنايعية بدون إشراف هندسي متخصص'
    },
    {
      feature: 'اختبارات السباكة والكهرباء',
      kebt: 'كبس السباكة حتى 15 بار بحضور مندوب الشركة المعتمد وعزل كيميائي 48 ساعة',
      market: 'توصيل عشوائي واختبارات شكلية تتسبب في تسريبات مدمرة لاحقاً'
    },
    {
      feature: 'أنظمة السداد والتقسيط',
      kebt: 'مرونة كاش مرحلية أو تقسيط حتى 12 شهراً بدون أي فوائد (0%) أو 24 شهراً',
      market: 'طلب مبالغ ومقدمات ضخمة دون أي أنظمة تقسيط معتمدة'
    }
  ];

  return (
    <div className="pt-24 pb-20 space-y-16">
      
      {/* 1. Header & Breadcrumbs */}
      <section className="bg-black text-white py-14 relative overflow-hidden border-b border-zinc-800">
        <div className="absolute inset-0 bg-radial-at-t from-red-600/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors cursor-pointer">
              الرئيسية
            </button>
            <ChevronLeft className="w-3.5 h-3.5" />
            <span className="text-red-400 font-bold">من نحن</span>
          </div>

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/20 border border-red-500/30 text-red-400 text-xs font-bold">
              <Award className="w-3.5 h-3.5" />
              <span>خبرة هندسية واحترافية متكاملة</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              شركة الكارما للأعمال الهندسية والتجارية (KEBT)
            </h1>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              شريكك الهندسي الموثوق لتحويل وحدتك السكنية أو التجارية إلى تحفة معمارية بأعلى معايير الكود الهندسي، التزام صارم بالمواعيد، وضمان معتمد 3 سنوات.
            </p>
          </div>

        </div>
      </section>

      {/* 2. Company Story & Identity */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-red-600">قصتنا ورسالتنا</span>
              <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 leading-snug">
                إعادة تعريف تجربة التشطيب في مصر: <br />
                <span className="text-red-600">هندسة دقيقة.. بدون مفاجآت</span>
              </h2>
            </div>

            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              تأسست <strong>شركة الكارما للأعمال الهندسية والتجارية (KEBT)</strong> ككيان هندسي متكامل يهدف إلى سد الفجوة الكبيرة بين تطلعات العملاء في الحصول على تشطيب راقٍ ومتقن، وبين الواقع العشوائي السائد في سوق المقاولات والتشطيبات غير المنظمة.
            </p>

            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              نحن نؤمن بأن التشطيب ليس مجرد ديكورات ودهانات، بل هو <strong>علم هندسي وتأسيس إنشائي دقيق</strong> يبدأ من دراسة وتوزيع الأحمال الكهربائية، وشبكات التغذية والصرف المعزولة كيميائياً، وحتى اللمسات الفندقية النهائية في الأرضيات والأسقف.
            </p>

            {/* Metrics Mini Grid */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-zinc-200">
              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-100 text-center">
                <div className="text-2xl sm:text-3xl font-black text-red-600">{ABOUT_DATA.completedProjectsCount}</div>
                <div className="text-[11px] font-bold text-zinc-600 mt-1">مشروع ناجح</div>
              </div>
              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-100 text-center">
                <div className="text-2xl sm:text-3xl font-black text-zinc-900">{ABOUT_DATA.guaranteeYears} سنوات</div>
                <div className="text-[11px] font-bold text-zinc-600 mt-1">ضمان معتمد</div>
              </div>
              <div className="p-4 rounded-2xl bg-zinc-50 border border-zinc-100 text-center">
                <div className="text-2xl sm:text-3xl font-black text-emerald-600">{ABOUT_DATA.clientSatisfactionRate}</div>
                <div className="text-[11px] font-bold text-zinc-600 mt-1">نسبة رضا العملاء</div>
              </div>
            </div>

          </div>

          <div className="lg:col-span-5">
            <div className="p-8 rounded-3xl bg-zinc-900 text-white space-y-6 shadow-xl border border-zinc-800 relative">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-2xl bg-white">
                  <KebtLogo size="md" />
                </div>
                <div>
                  <h3 className="font-black text-base">{companyInfo.nameAr}</h3>
                  <p className="text-xs text-red-400 font-mono">{companyInfo.acronym}</p>
                </div>
              </div>

              <div className="space-y-4 text-xs text-zinc-300 leading-relaxed border-t border-zinc-800 pt-5">
                <div className="flex items-start gap-3">
                  <Target className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block text-sm mb-1">رسالتنا:</strong>
                    {ABOUT_DATA.mission}
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-3 border-t border-zinc-800">
                  <Eye className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block text-sm mb-1">رؤيتنا:</strong>
                    {ABOUT_DATA.vision}
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center space-y-2">
                <span className="text-[11px] text-zinc-400 block">هل تود استشارة مهندسينا في وحدتك؟</span>
                <button
                  onClick={onOpenConsultation}
                  className="w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
                >
                  طلب جلسة استشارية ومعاينة مجانية
                </button>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 3. Core Values Grid */}
      <section className="bg-zinc-50 py-16 border-y border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-red-600">مبادئ العمل الهندسي</span>
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">القيم الأساسية لشركة الكارما (KEBT)</h2>
            <p className="text-xs sm:text-sm text-zinc-500">
              ركائز ثابتة توجه كل قرار هندسي وتنفيذي نتخذه داخل موقع وحدتك
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ABOUT_DATA.coreValues.map((val, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white border border-zinc-200/80 shadow-2xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-black">
                  {idx + 1}
                </div>
                <h3 className="text-base font-black text-zinc-900">{val.title}</h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. The 3-Year Guarantee Policy Deep Dive */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-linear-to-br from-zinc-900 via-zinc-950 to-zinc-900 text-white border border-zinc-800 space-y-8 relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                <ShieldCheck className="w-4 h-4" />
                <span>الضمان الهندسي الرسمي المعتمد</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black leading-tight">
                ضمان 3 سنوات على الأعمال المنفذة
              </h2>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                التزامنا لا ينتهي بمجرد تسليم المفتاح. تسلمك شركة KEBT شهادة ضمان رسمية معتمدة تغطي كافة بنود التأسيس والمصنعيات، مع فريق صيانة ودعم فني سريع لأي طارئ طوال مدة 3 سنوات كاملة.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2 text-xs text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>ضمان كامل على شبكات السباكة والعزل الكيميائي</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>ضمان التمديدات الكهربائية ولوحات التوزيع</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>ضمان أعمال المحارة والجبسون بورد والدهانات</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>فريق صيانة هندسي يصلك عند أي استدعاء</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 text-center p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
                <FileCheck className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-black text-white">3 سنوات</div>
                <div className="text-xs text-emerald-400 font-bold">راحة بال تامة واستثمار آمن</div>
              </div>
              <button
                onClick={onOpenConsultation}
                className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md transition-colors cursor-pointer"
              >
                احجز استشارة ومعاينة مجانية
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Comprehensive Comparison Table: KEBT vs Market */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600">المقارنة الشاملة</span>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">
            لماذا تختار شركة الكارما (KEBT) بدلاً من السوق العشوائي؟
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500">
            مقارنة واضحة توضح الفارق الجذري بين التعامل مع كيان هندسي معتمد وبين المقاولات غير المنظمة
          </p>
        </div>

        <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-zinc-900 text-white text-xs sm:text-sm">
                  <th className="p-4 sm:p-5 font-bold w-1/3">وجه المقارنة</th>
                  <th className="p-4 sm:p-5 font-black text-red-400 bg-zinc-950 w-1/3">
                    شركة الكارما (KEBT)
                  </th>
                  <th className="p-4 sm:p-5 font-bold text-zinc-400 w-1/3">
                    المقاولون والورش العشوائية
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 text-xs sm:text-sm">
                {comparisonRows.map((row, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-zinc-50/60'}>
                    <td className="p-4 sm:p-5 font-bold text-zinc-900">
                      {row.feature}
                    </td>
                    <td className="p-4 sm:p-5 bg-red-50/40 text-zinc-900 border-x border-red-100 font-medium">
                      <div className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{row.kebt}</span>
                      </div>
                    </td>
                    <td className="p-4 sm:p-5 text-zinc-500">
                      <div className="flex items-start gap-2">
                        <XCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                        <span>{row.market}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-3xl bg-zinc-100 border border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-right">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-black text-zinc-900">
              تريد استكشاف باقات التشطيب أو حساب تكلفة وحدتك؟
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600">
              تصفح المواصفات الفنية المعتمدة أو استخدم الحاسبة التفاعلية لحساب التكلفة الدقيقة بالمتر المربع.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('packages')}
              className="px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              باقات التشطيب والمواصفات
            </button>
            <button
              onClick={() => onNavigate('calculator')}
              className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
            >
              حاسبة التكلفة والتقسيط
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
