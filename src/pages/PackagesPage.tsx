import React, { useState } from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { PackagesComparisonTable } from '../components/PackagesComparisonTable';
import { PageTab, PackageTier } from '../types';
import { 
  Layers, 
  Sparkles, 
  Check, 
  ChevronLeft, 
  Calculator, 
  ShieldCheck, 
  Building, 
  CheckCircle2, 
  Briefcase, 
  FileText,
  Clock,
  ArrowLeft
} from 'lucide-react';

interface PackagesPageProps {
  onNavigate: (page: PageTab) => void;
  onSelectPackageForCalc: (pkgId: PackageTier) => void;
  onOpenConsultation: () => void;
  onOpenConsultationWithPackage: (pkgId: PackageTier) => void;
}

export const PackagesPage: React.FC<PackagesPageProps> = ({
  onNavigate,
  onSelectPackageForCalc,
  onOpenConsultation,
  onOpenConsultationWithPackage
}) => {
  const { packagesData, companyInfo } = useSiteData();
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'كافة البنود والمواصفات' },
    { id: 'سباكة', label: 'تأسيس وصحي السباكة' },
    { id: 'كهرباء', label: 'الكهرباء واللوحات' },
    { id: 'أرضيات', label: 'السيراميك والبورسلين' },
    { id: 'أسقف', label: 'الجبسون بورد والإضاءات' },
    { id: 'دهانات', label: 'الدهانات والمؤثرات' },
    { id: 'أبواب', label: 'الأبواب والمصفح' },
    { id: 'معاينة 3D', label: 'التصميم الثلاثي الأبعاد' },
  ];

  return (
    <div className="pt-24 pb-20 space-y-16">
      
      {/* 1. Header & Breadcrumbs */}
      <section className="bg-black text-white py-14 relative overflow-hidden border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors cursor-pointer">
              الرئيسية
            </button>
            <ChevronLeft className="w-3.5 h-3.5" />
            <span className="text-red-400 font-bold">باقات وخدمات التشطيب</span>
          </div>

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/20 border border-red-500/30 text-red-400 text-xs font-bold">
              <Layers className="w-3.5 h-3.5" />
              <span>تسعير هندسي واضح بالمتر المربع</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              باقات التشطيب المتكاملة وأنظمة الإشراف
            </h1>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              اختر الباقة المناسبة لميزانيتك واحتياجاتك من بين 4 مستويات تشطيب فاخرة، أو اختر نظام الإشراف والتنفيذ بنسبة 15% للحرية المطلقة في اختيار وتوريد الخامات.
            </p>
          </div>

        </div>
      </section>

      {/* 2. Packages Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600">باقات التشطيب السكني</span>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">اختر المستوى الأنسب لوحدتك</h2>
          <p className="text-xs sm:text-sm text-zinc-500">
            كافة الباقات تشمل الخامات والمصنعيات والإشراف الهندسي اليومي مع ضمان 3 سنوات
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {packagesData.map((pkg) => {
            const isGold = pkg.id === 'gold';
            const isDiamond = pkg.id === 'diamond';

            return (
              <div
                key={pkg.id}
                className={`relative rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 ${
                  isGold
                    ? 'bg-white border-2 border-red-600 shadow-xl lg:-translate-y-2'
                    : isDiamond
                    ? 'bg-zinc-900 text-white border border-purple-500/40 shadow-lg'
                    : 'bg-white border border-zinc-200 shadow-sm hover:shadow-md'
                }`}
              >
                {/* Popular / Luxury Badge */}
                {pkg.badge && (
                  <div className={`absolute -top-3.5 right-6 px-3 py-1 rounded-full text-[11px] font-black tracking-wider uppercase shadow-xs ${
                    isGold
                      ? 'bg-red-600 text-white'
                      : isDiamond
                      ? 'bg-purple-600 text-white'
                      : 'bg-zinc-800 text-white'
                  }`}>
                    {pkg.badge}
                  </div>
                )}

                <div className="space-y-4">
                  {/* Header */}
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <h3 className={`text-xl font-black ${isDiamond ? 'text-white' : 'text-zinc-900'}`}>
                        {pkg.name}
                      </h3>
                      <span className={`text-[10px] font-mono font-bold uppercase tracking-widest ${isDiamond ? 'text-purple-300' : 'text-zinc-400'}`}>
                        {pkg.englishName}
                      </span>
                    </div>
                    <p className={`text-xs ${isDiamond ? 'text-zinc-300' : 'text-zinc-500'}`}>
                      {pkg.tagline}
                    </p>
                  </div>

                  {/* Price */}
                  <div className={`py-3 px-4 rounded-2xl border ${
                    isGold
                      ? 'bg-red-50/70 border-red-100'
                      : isDiamond
                      ? 'bg-white/5 border-white/10'
                      : 'bg-zinc-50 border-zinc-100'
                  }`}>
                    <div className="flex items-baseline gap-1">
                      <span className={`text-3xl font-black font-mono ${
                        isGold ? 'text-red-600' : isDiamond ? 'text-purple-400' : 'text-zinc-900'
                      }`}>
                        {pkg.pricePerMeter.toLocaleString('ar-EG')}
                      </span>
                      <span className={`text-xs font-bold ${isDiamond ? 'text-zinc-400' : 'text-zinc-600'}`}>
                        ج.م / م²
                      </span>
                    </div>
                    <span className={`text-[10px] block mt-0.5 ${isDiamond ? 'text-zinc-400' : 'text-zinc-500'}`}>
                      شامل الخامات والمصنعيات والتسليم مفتاح
                    </span>
                  </div>

                  {/* 3D Design Badge */}
                  {pkg.includes3D && (
                    <div className={`p-2 rounded-xl text-center text-xs font-bold flex items-center justify-center gap-1.5 ${
                      isDiamond
                        ? 'bg-purple-900/50 text-purple-200 border border-purple-700/50'
                        : 'bg-amber-50 text-amber-900 border border-amber-200'
                    }`}>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>معاينة وتصميم 3D / 360° مجاناً</span>
                    </div>
                  )}

                  {/* Ideal For */}
                  <div className={`p-3 rounded-xl text-xs ${isDiamond ? 'bg-white/5 text-zinc-300' : 'bg-zinc-50 text-zinc-600'}`}>
                    <strong className={isDiamond ? 'text-white' : 'text-zinc-900'}>الأنسب لـ: </strong>
                    {pkg.idealFor}
                  </div>

                  {/* Highlights Checklist */}
                  <div className="space-y-2 pt-2">
                    <span className={`text-[11px] font-bold uppercase tracking-wider block ${isDiamond ? 'text-zinc-400' : 'text-zinc-500'}`}>
                      أبرز مواصفات الباقة:
                    </span>
                    <ul className="space-y-2">
                      {pkg.features.slice(0, 5).map((f, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs">
                          <Check className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            isGold ? 'text-red-600' : isDiamond ? 'text-purple-400' : 'text-emerald-600'
                          }`} />
                          <span className={isDiamond ? 'text-zinc-300' : 'text-zinc-700'}>
                            <strong>{f.category}:</strong> {f.details}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-6 space-y-2">
                  <button
                    onClick={() => {
                      onSelectPackageForCalc(pkg.id);
                      onNavigate('calculator');
                    }}
                    className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                      isGold
                        ? 'bg-red-600 hover:bg-red-700 text-white shadow-md'
                        : isDiamond
                        ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-md'
                        : 'bg-zinc-900 hover:bg-zinc-800 text-white'
                    }`}
                  >
                    <Calculator className="w-4 h-4" />
                    <span>احسب تكلفة وحدتك</span>
                  </button>

                  <button
                    onClick={() => onOpenConsultationWithPackage(pkg.id)}
                    className={`w-full py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
                      isDiamond
                        ? 'border-white/20 text-zinc-300 hover:bg-white/10'
                        : 'border-zinc-200 text-zinc-700 hover:bg-zinc-100'
                    }`}
                  >
                    طلب معاينة بهذه الباقة
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Comprehensive Specifications Matrix */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600">المواصفات الفنية المعتمدة</span>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">
            جدول المقارنة التفصيلي لكافة البنود
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500">
            قارن بين تفاصيل السباكة، الكهرباء، الأرضيات، والأسقف بدقة هندسية متناهية
          </p>
        </div>

        <PackagesComparisonTable
          onSelectPackageForCalc={(pkgId) => {
            onSelectPackageForCalc(pkgId);
            onNavigate('calculator');
          }}
        />
      </section>

      {/* 4. Dedicated 15% Supervision System Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-black text-white border border-zinc-800 space-y-8 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-bold">
                <Briefcase className="w-3.5 h-3.5" />
                <span>نظام الإدارة الهندسية المباشرة</span>
              </div>
              
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black">
                نظام الإشراف والتنفيذ الهندسي (نسبة 15%)
              </h2>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                إذا كنت ترغب في شراء خاماتك بنفسك أو توريد أنواع رخام وأطقم صحية خاصة ونادرة، نوفر لك نظام الإشراف بنسبة <strong>15% فقط</strong> على إجمالي فواتير ومشتريات ومصنعيات الموقع الفعلية.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-start gap-2 text-xs text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>فواتير ومستندات حقيقية للمشتريات بشفافية 100%</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>إشراف وتواجد هندسي يومي دقيق بالموقع</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>الاستفادة من خصومات شركة KEBT التجارية مع الموردين</span>
                </div>
                <div className="flex items-start gap-2 text-xs text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>مثالي للفيلات الكبيرة والمقرات التجارية والقصور</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 p-6 rounded-2xl bg-white/5 border border-white/10 text-center space-y-4">
              <div className="text-4xl font-black text-amber-400 font-mono">15%</div>
              <div className="text-xs text-zinc-300 font-bold">إشراف وإدارة هندسية متكاملة</div>
              <p className="text-[11px] text-zinc-400">تحكم كامل في ميزانيتك ومشترياتك خطوة بخطوة</p>
              <button
                onClick={onOpenConsultation}
                className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md transition-colors cursor-pointer"
              >
                طلب مقايسة بنظام الـ 15% إشراف
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Commercial & Corporate Finishing Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600">خدمات الأعمال والشركات</span>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">
            تشطيب المقرات الإدارية والمحلات والعيادات
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500">
            حلول معمارية وهندسية تضمن سرعة التنفيذ وتسليم المشروع في الوقت المحدد لبدء التشغيل التجاري
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-zinc-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-zinc-100 text-zinc-900 flex items-center justify-center">
              <Building className="w-5 h-5 text-red-600" />
            </div>
            <h3 className="text-base font-black text-zinc-900">المقرات والشركات الإدارية</h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              توزيع فراغي مدروس لزيادة إنتاجية الموظفين، قواطع زجاجية عازلة للصوت، تمديدات شبكات الداتا والسنترال، وغرف اجتماعات مودرن.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-zinc-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-zinc-100 text-zinc-900 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
            </div>
            <h3 className="text-base font-black text-zinc-900">العيادات والمراكز الطبية</h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              تشطيب مطابق لاشتراطات وزارة الصحة ونقابة الأطباء، دهانات مضادة للبكتيريا، أرضيات فينيل طبي، وتأسيس إضاءات وأجهزة طبية دقيقة.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-zinc-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-zinc-100 text-zinc-900 flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-amber-600" />
            </div>
            <h3 className="text-base font-black text-zinc-900">المحلات التجارية والمطاعم</h3>
            <p className="text-xs text-zinc-600 leading-relaxed">
              واجهات كلادينج وزجاج سيكوريت، شبكات تكييف وصرف مركزي، إنارات موجهة جذابة، وتسليم قياسي سريع لبدء المبيعات.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Bottom Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-3xl bg-zinc-100 border border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-right">
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-black text-zinc-900">
              هل تود حساب التكلفة الدقيقة لمساحة وحدتك؟
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600">
              استخدم حاسبة التكلفة التفاعلية لمعرفة التكلفة الإجمالية والأقساط الشهرية بدون فوائد.
            </p>
          </div>

          <button
            onClick={() => onNavigate('calculator')}
            className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-bold shadow-md transition-all flex items-center gap-2 cursor-pointer shrink-0"
          >
            <Calculator className="w-4 h-4" />
            <span>الانتقال لحاسبة التكلفة والتقسيط</span>
          </button>
        </div>
      </section>

    </div>
  );
};
