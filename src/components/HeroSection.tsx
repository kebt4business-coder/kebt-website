import React from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { KebtLogo } from './KebtLogo';
import { 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  CreditCard, 
  ArrowLeft, 
  CheckCircle2, 
  Calculator, 
  FileText,
  BadgePercent,
  MapPin
} from 'lucide-react';

interface HeroSectionProps {
  onOpenCalculator: () => void;
  onOpenConsultation: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenCalculator, onOpenConsultation }) => {
  const { companyInfo, packagesData } = useSiteData();

  const minPrice = Math.min(...packagesData.map(p => p.pricePerMeter));

  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden border-b border-zinc-200 bg-white">
      
      {/* Background Soft Modern Grid & Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(220,38,38,0.06),transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f4f4f5_1px,transparent_1px),linear-gradient(to_bottom,#f4f4f5_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-70 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Editorial Ribbon / Offer with Red Accent */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2 rounded-full bg-red-50 border border-red-200 text-zinc-900 text-xs sm:text-sm font-semibold tracking-wide shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
            <span className="font-bold text-red-700">عرض حصري من KEBT:</span>
            <span className="text-zinc-700">قسّط تشطيب وحدتك على 12 شهر بمقدم 50% بدون أي فوائد (0% فوائد)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Main Hero Content */}
          <div className="lg:col-span-7 text-right space-y-6">
            
            <div className="space-y-3">
              <div className="inline-block">
                <span className="text-xs uppercase tracking-[0.2em] font-extrabold text-red-600 bg-red-50 px-3 py-1 rounded-md border border-red-100">
                  {companyInfo.nameAr} • {companyInfo.acronym}
                </span>
              </div>
              
              <h1 className="text-3xl sm:text-5xl xl:text-6xl font-black text-zinc-900 leading-[1.25] tracking-tight">
                تشطيبات وديكورات متكاملة <br />
                <span className="text-red-600">
                  بأعلى معايير الجودة والإتقان
                </span>
              </h1>

              <div className="inline-flex items-start gap-2 px-3 py-1.5 rounded-lg bg-zinc-100 border border-zinc-200 text-[11px] sm:text-xs font-bold text-zinc-700">
                <MapPin className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                <span>نخدم: التجمع الخامس • الشيخ زايد • 6 أكتوبر • حدائق أكتوبر • العاصمة الإدارية</span>
              </div>
            </div>

            <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-2xl font-normal">
              ندرك أن عملية التشطيب قد تكون تجربة مرهقة ومكلفة؛ لذلك بنَينا في <strong className="text-zinc-900 font-bold">شركة الكارما ({companyInfo.acronym})</strong> نموذج عمل هندسي متكامل يضمن لك الشفافية التامة بدون مصاريف مخفية، الالتزام الصارم بمواعيد الاستلام، وباقات مرنة تبدأ من <span className="text-red-600 font-extrabold underline decoration-red-400 decoration-2 underline-offset-4">{minPrice.toLocaleString('ar-EG')} ج.م / م²</span> مع تسهيلات تقسيط حقيقية.
            </p>

            {/* Core Badges Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/80 shadow-2xs hover:border-zinc-300 transition-colors">
                <div className="w-9 h-9 rounded-lg bg-red-100 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-red-600" />
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-zinc-900">الالتزام بالمواعيد</p>
                  <p className="text-[11px] text-zinc-500">جدول زمني صارم</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/80 shadow-2xs hover:border-zinc-300 transition-colors">
                <div className="w-9 h-9 rounded-lg bg-zinc-200 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-zinc-900" />
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-zinc-900">شفافية تامة</p>
                  <p className="text-[11px] text-zinc-500">عقد ومقايسة دقيقة</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/80 shadow-2xs hover:border-zinc-300 transition-colors col-span-2 sm:col-span-1">
                <div className="w-9 h-9 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                  <CreditCard className="w-5 h-5 text-emerald-600" />
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-zinc-900">مرونة السداد</p>
                  <p className="text-[11px] text-zinc-500">كاش أو تقسيط 24 شهر</p>
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                onClick={onOpenCalculator}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-red-600 text-white font-bold text-sm tracking-wide hover:bg-red-700 active:bg-red-800 transition-all cursor-pointer shadow-xs"
              >
                <Calculator className="w-4 h-4 text-white" />
                <span>احسب تكلفة تشطيب وحدتك</span>
                <ArrowLeft className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenConsultation}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-zinc-900 text-white font-bold text-sm hover:bg-zinc-800 transition-all cursor-pointer shadow-2xs"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>طلب معاينة واستشارة مجانية</span>
              </button>
            </div>

            {/* Trust Assurance Statement */}
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-zinc-500 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-red-600" />
                معاينة وتصميم 3D مجاناً للتعاقد
              </span>
              <span className="w-1 h-1 rounded-full bg-zinc-300" />
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-red-600" />
                تقارير فيديو أسبوعية للموقع
              </span>
              <span className="w-1 h-1 rounded-full bg-zinc-300" />
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-red-600" />
                تسليم مفتاح مع ضمان معتمد
              </span>
            </div>

          </div>

          {/* Side Feature Highlight Card with Official KEBT Logo */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl p-6 sm:p-7 bg-white border border-zinc-200 shadow-sm">
              
              {/* Header with Official Logo display */}
              <div className="flex items-center justify-between border-b border-zinc-100 pb-4 mb-5">
                <div>
                  <span className="text-[11px] font-bold text-red-600 uppercase tracking-[0.2em] block mb-1">
                    باقات التشطيب الرسمية
                  </span>
                  <h2 className="text-lg font-black text-zinc-900">
                    {packagesData.length} باقات معتمدة وشاملة
                  </h2>
                </div>
                <div className="p-1 rounded-xl bg-white border border-zinc-200">
                  <KebtLogo size="sm" />
                </div>
              </div>

              {/* Fast Ticker of packages */}
              <div className="space-y-2.5 mb-5">
                {packagesData.map((pkg) => (
                  <div 
                    key={pkg.id} 
                    className={`p-3 rounded-xl border flex items-center justify-between transition-colors ${
                      pkg.highlighted 
                        ? 'bg-red-50/50 border-red-200 relative overflow-hidden pt-6' 
                        : 'bg-zinc-50/80 border-zinc-200 hover:border-zinc-300'
                    }`}
                  >
                    {pkg.highlighted && (
                      <div className="absolute top-1.5 right-1.5 bg-red-600 text-white text-[9px] font-black leading-4 px-2 py-0.5 rounded-md">
                        {pkg.badge || 'الأكثر طلباً'}
                      </div>
                    )}
                    <div className="text-right pt-0.5">
                      <span className="text-xs font-bold text-zinc-900">{pkg.name} ({pkg.englishName})</span>
                      <p className="text-[11px] text-zinc-500">{pkg.tagline}</p>
                    </div>
                    <div className="text-left shrink-0">
                      <span className="text-base font-black font-mono text-zinc-900">{pkg.pricePerMeter.toLocaleString('ar-EG')}</span>
                      <span className="text-[10px] text-zinc-500 block">ج.م / م²</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Supervision Callout */}
              <div className="p-3.5 rounded-xl bg-zinc-100 border border-dashed border-zinc-300 flex items-center justify-between mb-5">
                <div className="text-right">
                  <span className="text-xs font-bold text-zinc-900 block">نظام الإشراف والتنفيذ الهندسي</span>
                  <span className="text-[11px] text-zinc-500">حرية كاملة في اختيار الخامات والتعديلات</span>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-white text-zinc-900 font-bold text-xs border border-zinc-200 shadow-2xs">
                  {companyInfo.supervisionRate || 15}% نسبة إشراف
                </span>
              </div>

              {/* Fast Action */}
              <a
                href="#packages"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs transition-colors shadow-2xs"
              >
                <FileText className="w-4 h-4 text-red-400" />
                <span>عرض المواصفات الفنية التفصيلية لكل باقة</span>
              </a>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
