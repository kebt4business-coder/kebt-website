import React from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { CreditCard, Zap, Clock, CheckCircle2, ArrowLeft } from 'lucide-react';

interface PaymentSystemsSectionProps {
  onOpenCalculator: () => void;
  onOpenConsultation: () => void;
}

export const PaymentSystemsSection: React.FC<PaymentSystemsSectionProps> = ({
  onOpenCalculator,
}) => {
  const { paymentSystems } = useSiteData();

  return (
    <section id="payment-plans" className="py-20 sm:py-24 relative bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-900 text-xs font-bold uppercase tracking-wider">
            <CreditCard className="w-3.5 h-3.5 text-red-600" />
            <span>أنظمة التعاقد والسداد ومدد التنفيذ</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            حلول سداد ميسرة <span className="text-red-600">وعروض تقسيط بدون فوائد</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            صممنا أنظمة دفع متنوعة تمنحك أقصى درجات المرونة المالية مع الالتزام التام بجدول زمني دقيق لكل مرحلة.
          </p>
        </div>

        {/* Payment Plans Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-16">
          {paymentSystems.map((system) => {
            const isExclusive = system.id === 'installment-zero-interest' || system.badge === 'عرض حصري';

            return (
              <div
                key={system.id}
                className={`relative rounded-2xl p-8 transition-all duration-200 flex flex-col justify-between shadow-2xs ${
                  isExclusive
                    ? 'bg-white border-2 border-red-600 shadow-md lg:-translate-y-2'
                    : 'bg-white border border-slate-200 hover:border-slate-300'
                }`}
              >
                {/* Badge */}
                {system.badge && (
                  <div className="absolute -top-3 right-6">
                    <span
                      className={`px-3 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider shadow-xs ${
                        isExclusive
                          ? 'bg-red-600 text-white'
                          : 'bg-slate-100 text-slate-900 border border-slate-200'
                      }`}
                    >
                      {system.badge}
                    </span>
                  </div>
                )}

                <div>
                  {/* Title & Description */}
                  <div className="border-b border-slate-100 pb-5 mb-6 pt-1">
                    <h3 className="text-xl font-black text-slate-900 mb-2">
                      {system.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {system.description}
                    </p>
                  </div>

                  {/* Highlights Matrix */}
                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                      <span className="text-[10px] text-slate-400 block mb-0.5">المقدم المطلوب</span>
                      <span className="text-xl font-black font-mono text-slate-900">
                        {system.downPaymentPercent}%
                      </span>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
                      <span className="text-[10px] text-slate-400 block mb-0.5">فترة السداد</span>
                      <span className="text-xl font-black font-mono text-slate-900">
                        {system.durationMonths > 0 ? `${system.durationMonths} شهر` : 'كاش مرحلي'}
                      </span>
                    </div>
                  </div>

                  {/* Execution Timeline Highlight */}
                  <div className="mb-6 p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-red-600 shrink-0" />
                      <span className="text-xs font-bold text-slate-900">مدة التنفيذ المعتمدة:</span>
                    </div>
                    <span className="text-xs font-bold text-slate-900 px-2 py-0.5 rounded-md bg-white border border-slate-200">
                      {system.deliveryTime}
                    </span>
                  </div>

                  {/* Checklist */}
                  <div className="space-y-3 mb-8">
                    {system.highlights.map((hl, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-slate-800 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                        <span className="leading-relaxed text-slate-600">{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA */}
                <div className="pt-4 border-t border-slate-100">
                  <button
                    onClick={onOpenCalculator}
                    className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs transition-all cursor-pointer shadow-2xs ${
                      isExclusive 
                        ? 'bg-red-600 hover:bg-red-700 text-white' 
                        : 'bg-slate-900 hover:bg-slate-800 text-white'
                    }`}
                  >
                    <span>احسب القسط والدفعات</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Timeline Note Banner */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 shadow-2xs">
          <div className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-red-100 border border-red-200 flex items-center justify-center text-red-600 shrink-0">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 mb-1">تسليم الكاش السريع (3 - 4 شهور)</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                يتم سداد دفعات الكاش وفق مراحل العمل الفعلية (85% قبل تنفيذ المرحلة و 15% فقط عند الاستلام النهائي والمطابقة)، مما يتيح إنجاز الوحدة وتسليمها في أسرع وقت.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-slate-200 border border-slate-300 flex items-center justify-center text-slate-900 shrink-0">
              <CreditCard className="w-4 h-4 text-slate-900" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 mb-1">تسليم التقسيط (6 - 7 شهور)</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                سواء اخترت عرض الـ 12 شهراً بدون فوائد أو نظام الـ 24 شهراً، يتم تنفيذ وتسليم وحدتك خلال 6 إلى 7 شهور حسب حجم الوحدة والتعديلات المعمارية الخاصة مع استمرار سداد الأقساط بأمان.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
