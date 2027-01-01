import React, { useState } from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { CostCalculator } from '../components/CostCalculator';
import { PackageChoice, PageTab, PackageTier } from '../types';
import { 
  Calculator, 
  ChevronLeft, 
  ShieldCheck, 
  Clock, 
  Sparkles, 
  HelpCircle, 
  ArrowRight,
  CreditCard,
  FileCheck,
  CheckCircle2
} from 'lucide-react';

interface CalculatorPageProps {
  onNavigate: (page: PageTab) => void;
  onOpenConsultation: () => void;
  selectedPackageId: PackageChoice;
  setSelectedPackageId: (pkgId: PackageChoice) => void;
}

export const CalculatorPage: React.FC<CalculatorPageProps> = ({
  onNavigate,
  onOpenConsultation,
  selectedPackageId,
  setSelectedPackageId
}) => {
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
            <span className="text-red-400 font-bold">حاسبة التكلفة والتقسيط</span>
          </div>

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/20 border border-red-500/30 text-red-400 text-xs font-bold">
              <Calculator className="w-3.5 h-3.5" />
              <span>تسعير فوري وشفافية 100%</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              حاسبة تكلفة التشطيب وأنظمة السداد
            </h1>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              احسب التكلفة الإجمالية لوحدتك بدقة، قارن بين باقات التشطيب الفاخرة، وتعرف على خطة الأقساط الشهرية بدون أي فوائد (0% فوائد) أو الدفع الكاش.
            </p>
          </div>

        </div>
      </section>

      {/* 2. Main Calculator Component */}
      <div className="-mt-8">
        <CostCalculator
          selectedPackageId={selectedPackageId}
          onSelectPackageId={(id) => setSelectedPackageId(id)}
          onOpenConsultation={onOpenConsultation}
        />
      </div>

      {/* 3. Payment Plans Comparison Guide */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600">مرونة السداد</span>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">
            أنظمة السداد المتاحة في شركة KEBT
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500">
            صممنا خطط سداد مريحة ومتنوعة لتناسب تدفقاتك المالية وأولوياتك
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Plan 1 */}
          <div className="p-6 rounded-3xl bg-white border-2 border-red-600 shadow-md space-y-4 flex flex-col justify-between relative">
            <div className="absolute -top-3 right-6 px-3 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-black tracking-wider uppercase">
              الأكثر طلباً
            </div>

            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                <CreditCard className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black text-zinc-900">
                تقسيط 12 شهر (0% فوائد)
              </h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                العرض الحصري بدون فوائد إضافية نهائياً. ادفع 50% مقدماً، وقسّط المتبقي على 12 شهراً متساوياً.
              </p>

              <div className="space-y-2 pt-2 border-t border-zinc-100 text-xs">
                <div className="flex items-center gap-2 text-zinc-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>المقدم: 50% عند التعاقد</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>مدة التنفيذ: 6 إلى 7 شهور</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>تثبيت كامل لأسعار الخامات</span>
                </div>
              </div>
            </div>

            <button
              onClick={onOpenConsultation}
              className="w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
            >
              التعاقد بنظام 12 شهر 0% فوائد
            </button>
          </div>

          {/* Plan 2 */}
          <div className="p-6 rounded-3xl bg-white border border-zinc-200 shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 text-zinc-800 flex items-center justify-center">
                <Clock className="w-5 h-5 text-amber-600" />
              </div>
              <h3 className="text-lg font-black text-zinc-900">
                نظام التقسيط المرن (حتى 24 شهر)
              </h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                لفترات سداد مريحة وممتدة بأقل قسط شهري ممكن بمقدم يبدأ من 35%.
              </p>

              <div className="space-y-2 pt-2 border-t border-zinc-100 text-xs">
                <div className="flex items-center gap-2 text-zinc-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>مقدم يبدأ من 35% فقط</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>أقساط ميسرة حتى 24 شهراً</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>مرونة في توقيت دفعات الاستلام</span>
                </div>
              </div>
            </div>

            <button
              onClick={onOpenConsultation}
              className="w-full py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs transition-colors cursor-pointer"
            >
              استفسار عن خطة الـ 24 شهراً
            </button>
          </div>

          {/* Plan 3 */}
          <div className="p-6 rounded-3xl bg-white border border-zinc-200 shadow-xs space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-zinc-100 text-zinc-800 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-emerald-600" />
              </div>
              <h3 className="text-lg font-black text-zinc-900">
                الدفع الكاش (تسليم قياسي سريع)
              </h3>
              <p className="text-xs text-zinc-600 leading-relaxed">
                أسرع مدة تسليم على المفتاح خلال 3 إلى 4 شهور فقط مع توريد فوري لكافة الخامات.
              </p>

              <div className="space-y-2 pt-2 border-t border-zinc-100 text-xs">
                <div className="flex items-center gap-2 text-zinc-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>تسليم مفتاح في 3 - 4 شهور</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>سداد على 4 دفعات مرحلية مرتبطة بالإنجاز</span>
                </div>
                <div className="flex items-center gap-2 text-zinc-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>أولوية قصوى في جدول التشغيل</span>
                </div>
              </div>
            </div>

            <button
              onClick={onOpenConsultation}
              className="w-full py-2.5 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-800 font-bold text-xs transition-colors cursor-pointer"
            >
              طلب عرض الكاش والتسليم السريع
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};
