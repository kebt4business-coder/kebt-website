import React, { useState } from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { PackageChoice, PackageTier } from '../types';
import { 
  Calculator, 
  Sparkles, 
  MessageCircle, 
  Copy, 
  Check, 
  Clock, 
} from 'lucide-react';

interface CostCalculatorProps {
  selectedPackageId: PackageChoice;
  onSelectPackageId: (id: PackageChoice) => void;
  onOpenConsultation: () => void;
}

export const CostCalculator: React.FC<CostCalculatorProps> = ({
  selectedPackageId,
  onSelectPackageId,
  onOpenConsultation
}) => {
  const { packagesData, companyInfo } = useSiteData();
  const [area, setArea] = useState<number>(120);
  const [selectedPlan, setSelectedPlan] = useState<'installment_interest' | 'zero_12' | 'cash'>('installment_interest');
  const [installmentDuration, setInstallmentDuration] = useState<number>(24); // 12, 18, 24 months
  const [downPaymentRate, setDownPaymentRate] = useState<number>(35); // 35%, 40%, 50%
  const [copied, setCopied] = useState(false);

  /* من غير باقة مختارة مفيش سعر ولا حساب — بنقول للعميل يختار الأول */
  const currentPkg = selectedPackageId ? packagesData.find((p) => p.id === selectedPackageId) : undefined;
  const noPkg = !currentPkg;

  /* مفيش باقة مختارة: بنعرض اختيار الباقة بدل أرقام محسوبة على باقة مفترضة */
  if (noPkg || !currentPkg) {
    return (
      <div className="bg-white border border-zinc-200 rounded-3xl p-8 text-center space-y-4">
        <Calculator className="w-8 h-8 text-red-600 mx-auto" />
        <h3 className="text-lg font-black text-zinc-900">اختار الباقة الأول</h3>
        <p className="text-sm text-zinc-500">اختار باقة من تحت عشان نحسب التكلفة والتقسيط.</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {packagesData.map((pkg) => (
            <button
              key={pkg.id}
              onClick={() => onSelectPackageId(pkg.id)}
              className="p-3 rounded-xl border border-zinc-200 bg-zinc-50 hover:border-red-500 text-xs font-bold text-zinc-700 cursor-pointer"
            >
              <span className="block">{pkg.name}</span>
              <span className="text-[10px] font-mono text-zinc-500">{pkg.pricePerMeter.toLocaleString('ar-EG')} ج/م</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // Base Calculations
  const totalPrice = area * currentPkg.pricePerMeter;

  let downPayment = 0;
  let remainingPrincipal = 0;
  let totalInterest = 0;
  let totalFinancedWithInterest = 0;
  let monthlyInstallment = 0;
  let monthsCount = 0;
  let deliveryTimeline = '';
  let planTitle = '';

  if (selectedPlan === 'installment_interest') {
    monthsCount = installmentDuration;
    planTitle = `نظام التقسيط (${monthsCount} شهر - مقدم ${downPaymentRate}%)`;
    downPayment = Math.round(totalPrice * (downPaymentRate / 100));
    remainingPrincipal = totalPrice - downPayment;

    // Zero interest: the remaining balance is split equally over the months
    totalInterest = 0;
    totalFinancedWithInterest = remainingPrincipal;
    monthlyInstallment = Math.round(remainingPrincipal / monthsCount);
    deliveryTimeline = 'من 6 إلى 7 شهور';
  } else if (selectedPlan === 'zero_12') {
    monthsCount = 12;
    planTitle = 'عرض التقسيط الحصري (12 شهر - 50% مقدم)';
    downPayment = Math.round(totalPrice * 0.5);
    remainingPrincipal = totalPrice - downPayment;
    totalInterest = 0;
    totalFinancedWithInterest = remainingPrincipal;
    monthlyInstallment = Math.round(remainingPrincipal / 12);
    deliveryTimeline = 'من 6 إلى 7 شهور';
  } else {
    monthsCount = 0;
    planTitle = 'نظام الدفع الكاش (مراحل سداد 85% / 15%)';
    downPayment = Math.round(totalPrice * 0.85);
    remainingPrincipal = Math.round(totalPrice * 0.15);
    totalInterest = 0;
    totalFinancedWithInterest = remainingPrincipal;
    monthlyInstallment = 0;
    deliveryTimeline = 'من 3 إلى 4 شهور فقط';
  }

  // Pre-formatted WhatsApp text
  const quoteText = `السلام عليكم شركة الكارما (KEBT)، أود الاستفسار وحجز معاينة لهذه المقايسة التقديرية:
- المساحة: ${area} متر مربع
- الباقة المختارة: ${currentPkg.name} (${currentPkg.pricePerMeter.toLocaleString('ar-EG')} ج.م/م²)
- تكلفة التشطيب الأساسية: ${totalPrice.toLocaleString('ar-EG')} ج.م
- نظام السداد: ${planTitle}
${
  selectedPlan === 'cash'
    ? `- دفعة مراحل التنفيذ (85%): ${downPayment.toLocaleString('ar-EG')} ج.م
- دفعة الاستلام النهائي (15%): ${remainingPrincipal.toLocaleString('ar-EG')} ج.م`
    : selectedPlan === 'zero_12'
    ? `- المقدم المطلوب (50%): ${downPayment.toLocaleString('ar-EG')} ج.م
- المتبقي للتقسيط: ${remainingPrincipal.toLocaleString('ar-EG')} ج.م
- نسبة الفائدة: 0% بدون فوائد
- القسط الشهري: ${monthlyInstallment.toLocaleString('ar-EG')} ج.م لمدة 12 شهر`
    : `- المقدم المطلوب (${downPaymentRate}%): ${downPayment.toLocaleString('ar-EG')} ج.م
- المتبقي للتقسيط: ${remainingPrincipal.toLocaleString('ar-EG')} ج.م
- نسبة الفائدة: 0% بدون فوائد
- القسط الشهري: ${monthlyInstallment.toLocaleString('ar-EG')} ج.م لمدة ${monthsCount} شهر`
}
- مدة التنفيذ والاستلام: ${deliveryTimeline}
يرجى التواصل معي لتحديد موعد المعاينة الهندسية.`;

  const handleCopyQuote = () => {
    navigator.clipboard.writeText(quoteText);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const cleanPhone = companyInfo.phone.replace(/[^0-9]/g, '');
  const whatsappUrl = `https://wa.me/${cleanPhone.startsWith('0') ? '2' + cleanPhone : cleanPhone}?text=${encodeURIComponent(quoteText)}`;

  return (
    <section id="calculator" className="py-20 sm:py-24 relative bg-zinc-50 border-b border-zinc-200">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-zinc-200 text-zinc-900 text-xs font-bold uppercase tracking-wider shadow-2xs">
            <Calculator className="w-3.5 h-3.5 text-red-600" />
            <span>حاسبة التكلفة والتقسيط التفاعلية الفورية</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-zinc-900 tracking-tight">
            احسب تكلفة تشطيب وحدتك <span className="text-red-600">وقسطك الشهري بدقة</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            حدد مساحة وحدتك بالمتر المربع واختر باقتك المفضلة ونظام السداد لمشاهدة التكلفة الإجمالية والدفعات والأقساط الشهرية بدقة وشفافية.
          </p>
        </div>

        {/* Calculator Main Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 space-y-8 bg-white p-6 sm:p-8 rounded-2xl border border-zinc-200 shadow-2xs">
            
            {/* 1. Area Slider & Input */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-xs sm:text-sm font-bold text-zinc-900 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-red-600 text-white text-[11px] font-black flex items-center justify-center">1</span>
                  مساحة الوحدة (بالمتر المربع):
                </label>
                <div className="flex items-center gap-2 bg-zinc-50 border border-zinc-200 px-3 py-1.5 rounded-xl">
                  <input
                    type="number"
                    min="30"
                    max="600"
                    value={area}
                    onChange={(e) => setArea(Math.max(1, Number(e.target.value) || 0))}
                    className="w-20 bg-transparent text-zinc-900 font-black font-mono text-base text-center outline-none"
                  />
                  <span className="text-xs text-zinc-500 font-medium">م²</span>
                </div>
              </div>

              {/* Slider */}
              <input
                type="range"
                min="40"
                max="350"
                step="5"
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="w-full h-2 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-red-600"
              />

              {/* Quick Area Chips */}
              <div className="flex flex-wrap gap-2 pt-1">
                {[80, 100, 120, 150, 180, 220, 300].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setArea(preset)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      area === preset
                        ? 'bg-red-600 text-white shadow-2xs'
                        : 'bg-zinc-100 text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200 border border-zinc-200'
                    }`}
                  >
                    {preset} م²
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Package Selector */}
            <div className="space-y-4">
              <label className="text-xs sm:text-sm font-bold text-zinc-900 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-red-600 text-white text-[11px] font-black flex items-center justify-center">2</span>
                اختر باقة التشطيب:
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {packagesData.map((pkg) => {
                  const isSelected = selectedPackageId === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => onSelectPackageId(pkg.id)}
                      className={`p-3.5 rounded-xl border text-right transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'bg-red-50/50 border-2 border-red-600 shadow-2xs'
                          : 'bg-white border-zinc-200 hover:border-zinc-300 text-zinc-600'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-zinc-900">{pkg.name}</span>
                          {isSelected && <Check className="w-3.5 h-3.5 text-red-600 shrink-0" />}
                        </div>
                        <span className="text-[10px] text-zinc-400 font-mono block">{pkg.englishName}</span>
                      </div>
                      <div className="mt-3 pt-2 border-t border-zinc-100">
                        <span className="text-xs font-black font-mono text-zinc-900 block">
                          {pkg.pricePerMeter.toLocaleString('ar-EG')}
                        </span>
                        <span className="text-[9px] text-zinc-400">ج.م / م²</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Payment Plan Selector */}
            <div className="space-y-4">
              <label className="text-xs sm:text-sm font-bold text-zinc-900 flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-red-600 text-white text-[11px] font-black flex items-center justify-center">3</span>
                اختر نظام السداد والتقسيط:
              </label>

              <div className="space-y-3">
                
                {/* 1. Flexible Installment */}
                <div
                  className={`rounded-xl border transition-all overflow-hidden ${
                    selectedPlan === 'installment_interest'
                      ? 'bg-zinc-50/50 border-2 border-red-600 shadow-2xs'
                      : 'bg-white border-zinc-200 hover:border-zinc-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedPlan('installment_interest')}
                    className="w-full p-4 text-right transition-all cursor-pointer flex items-center justify-between"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-zinc-900">نظام التقسيط المرن</span>
                        <span className="px-2 py-0.5 rounded-full bg-zinc-900 text-white text-[10px] font-bold tracking-wider">
                          فترات حتى 24 شهر
                        </span>
                      </div>
                      <p className="text-xs text-zinc-500 font-medium">
                        مقدم يبدأ من 35% وفترات سداد مريحة وميسرة (12، 18، 24 شهراً) لتناسب تدفقاتك المالية.
                      </p>
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 mr-3 ${
                      selectedPlan === 'installment_interest' ? 'border-red-600' : 'border-zinc-300'
                    }`}>
                      {selectedPlan === 'installment_interest' && <div className="w-2 h-2 rounded-full bg-red-600" />}
                    </div>
                  </button>

                  {/* Sub-options when installment_interest is active */}
                  {selectedPlan === 'installment_interest' && (
                    <div className="px-4 pb-4 pt-2 border-t border-zinc-200 space-y-4 bg-white">
                      
                      {/* Duration Selector */}
                      <div>
                        <span className="text-xs font-bold text-zinc-900 block mb-2">
                          مدة التقسيط:
                        </span>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { months: 12, label: '12 شهر (سنة)' },
                            { months: 18, label: '18 شهر (سنة ونصف)' },
                            { months: 24, label: '24 شهر (سنتين)' }
                          ].map((d) => (
                            <button
                              key={d.months}
                              type="button"
                              onClick={() => setInstallmentDuration(d.months)}
                              className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                                installmentDuration === d.months
                                  ? 'bg-zinc-900 text-white border-zinc-900 shadow-2xs'
                                  : 'bg-zinc-50 text-zinc-600 border-zinc-200 hover:border-zinc-300'
                              }`}
                            >
                              <span className="text-xs font-bold block">{d.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Down payment Selector */}
                      <div>
                        <span className="text-xs font-bold text-zinc-900 block mb-2">
                          نسبة مقدم التعاقد:
                        </span>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { pct: 35, label: '35% مقدم', note: 'الحد الأدنى' },
                            { pct: 40, label: '40% مقدم', note: 'مقدم مريح' },
                            { pct: 50, label: '50% مقدم', note: 'أقل قسط شهري' }
                          ].map((dp) => (
                            <button
                              key={dp.pct}
                              type="button"
                              onClick={() => setDownPaymentRate(dp.pct)}
                              className={`p-2 rounded-xl border text-center transition-all cursor-pointer ${
                                downPaymentRate === dp.pct
                                  ? 'bg-red-50 text-red-700 border-red-200 font-bold shadow-2xs'
                                  : 'bg-zinc-50 text-zinc-600 border-zinc-200 hover:border-zinc-300'
                              }`}
                            >
                              <span className="text-xs block">{dp.label}</span>
                              <span className="text-[10px] text-zinc-400 block">{dp.note}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                    </div>
                  )}
                </div>

                {/* 2. Zero Interest 12 Mo Offer */}
                <button
                  type="button"
                  onClick={() => setSelectedPlan('zero_12')}
                  className={`w-full p-4 rounded-xl border text-right transition-all cursor-pointer flex items-center justify-between ${
                    selectedPlan === 'zero_12'
                      ? 'bg-red-50/50 border-2 border-red-600 shadow-2xs'
                      : 'bg-white border-zinc-200 hover:border-zinc-300'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-zinc-900">عرض التقسيط بدون فوائد (0% فوائد)</span>
                      <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-700 text-[10px] font-bold border border-red-200">
                        عرض حصري
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 font-medium">
                      مقدم 50% وقسّط الباقي على 12 شهراً بدون أي فوائد إطلاقاً (مدة التنفيذ: 6-7 شهور).
                    </p>
                  </div>
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 mr-3 ${
                    selectedPlan === 'zero_12' ? 'border-red-600' : 'border-zinc-300'
                  }`}>
                    {selectedPlan === 'zero_12' && <div className="w-2 h-2 rounded-full bg-red-600" />}
                  </div>
                </button>

                {/* 3. Cash Plan */}
                <button
                  type="button"
                  onClick={() => setSelectedPlan('cash')}
                  className={`w-full p-4 rounded-xl border text-right transition-all cursor-pointer flex items-center justify-between ${
                    selectedPlan === 'cash'
                      ? 'bg-zinc-50/50 border-2 border-zinc-900 shadow-2xs'
                      : 'bg-white border-zinc-200 hover:border-zinc-300'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-zinc-900">نظام الدفع الكاش (مراحل سداد)</span>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold border border-emerald-200">
                        أسرع تسليم (3-4 شهور)
                      </span>
                    </div>
                    <p className="text-xs text-zinc-500 font-medium">
                      سداد مرحلي (85% قبل تنفيذ كل مرحلة و 15% عند التسليم النهائي والمطابقة).
                    </p>
                  </div>
                  <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 mr-3 ${
                    selectedPlan === 'cash' ? 'border-zinc-900' : 'border-zinc-300'
                  }`}>
                    {selectedPlan === 'cash' && <div className="w-2 h-2 rounded-full bg-zinc-900" />}
                  </div>
                </button>

              </div>
            </div>

          </div>

          {/* Result Output Card */}
          <div className="lg:col-span-5 sticky top-28 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-zinc-200 shadow-2xs relative overflow-hidden">
              
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-zinc-100">
                <span className="text-xs font-bold text-zinc-900 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-red-600" />
                  تفاصيل وحسبة المقايسة التقديرية
                </span>
                <span className="px-2.5 py-1 rounded-full bg-zinc-100 text-[11px] text-zinc-800 font-bold border border-zinc-200">
                  {area} م² • {currentPkg.name}
                </span>
              </div>

              {/* Total Base Cost Display */}
              <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 text-center mb-6">
                <span className="text-xs font-semibold text-zinc-500 block mb-1">
                  تكلفة التشطيب الأساسية (سعر المتر × المساحة)
                </span>
                <div className="flex items-baseline justify-center gap-1.5">
                  <span className="text-3xl sm:text-4xl font-black font-mono text-zinc-900 tracking-tight">
                    {totalPrice.toLocaleString('ar-EG')}
                  </span>
                  <span className="text-xs font-bold text-zinc-500">جنيه مصري</span>
                </div>
                <p className="text-[11px] text-zinc-400 mt-1">
                  ({currentPkg.pricePerMeter.toLocaleString('ar-EG')} ج.م × {area} م²)
                </p>
              </div>

              {/* Payment Details Breakdown */}
              <div className="space-y-3 mb-6">
                {selectedPlan === 'cash' ? (
                  <>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 border border-zinc-200 text-xs sm:text-sm">
                      <span className="text-zinc-600 font-medium">سداد مراحل التنفيذ (85%):</span>
                      <span className="font-bold font-mono text-zinc-900">{downPayment.toLocaleString('ar-EG')} ج.م</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 border border-zinc-200 text-xs sm:text-sm">
                      <span className="text-zinc-600 font-medium">عند التسليم النهائي والمطابقة (15%):</span>
                      <span className="font-bold font-mono text-zinc-900">{remainingPrincipal.toLocaleString('ar-EG')} ج.م</span>
                    </div>
                  </>
                ) : selectedPlan === 'zero_12' ? (
                  <>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 border border-zinc-200 text-xs sm:text-sm">
                      <span className="text-zinc-600 font-medium">
                        المقدم المطلوب (50%):
                      </span>
                      <span className="font-bold font-mono text-zinc-900">{downPayment.toLocaleString('ar-EG')} ج.م</span>
                    </div>

                    <div className="flex items-center justify-between p-3.5 rounded-xl bg-red-600 text-white text-xs sm:text-sm shadow-2xs">
                      <div>
                        <span className="text-white font-bold block">القسط الشهري:</span>
                        <span className="text-[10px] text-red-100">لمدة 12 شهر بدون فوائد (0%)</span>
                      </div>
                      <span className="text-xl font-black font-mono text-white">{monthlyInstallment.toLocaleString('ar-EG')} ج.م</span>
                    </div>
                  </>
                ) : (
                  /* Flexible installment (0% interest) */
                  <>
                    <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 border border-zinc-200 text-xs sm:text-sm">
                      <span className="text-zinc-600 font-medium">
                        المقدم المطلوب ({downPaymentRate}%):
                      </span>
                      <span className="font-bold font-mono text-zinc-900">{downPayment.toLocaleString('ar-EG')} ج.م</span>
                    </div>

                    {/* Monthly Installment Big Highlight */}
                    <div className="flex items-center justify-between p-3.5 rounded-xl bg-zinc-900 text-white text-xs sm:text-sm shadow-2xs">
                      <div>
                        <span className="text-white font-bold block">القسط الشهري:</span>
                        <span className="text-[10px] text-zinc-400">لمدة {monthsCount} شهر متساوي</span>
                      </div>
                      <div className="text-left">
                        <span className="text-xl font-black font-mono text-white block">
                          {monthlyInstallment.toLocaleString('ar-EG')} ج.م
                        </span>
                      </div>
                    </div>
                  </>
                )}

                {/* Delivery Time Row */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 border border-zinc-200 text-xs">
                  <span className="text-zinc-500 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-red-600" />
                    مدة التنفيذ والاستلام:
                  </span>
                  <span className="font-bold text-zinc-900">{deliveryTimeline}</span>
                </div>

                {/* 3D Preview Tag */}
                {currentPkg.includes3D && (
                  <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 flex items-center gap-2 text-xs">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span className="text-amber-900 font-bold">
                      يشمل تصميم ومعاينة 3D / 360° مجاناً مع التعاقد
                    </span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider shadow-xs transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-white" />
                  <span>إرسال المقايسة لواتساب الشركة للمعاينة</span>
                </a>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleCopyQuote}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white hover:bg-zinc-50 text-zinc-900 text-xs font-bold border border-zinc-200 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700">تم النسخ!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-zinc-400" />
                        <span>نسخ المقايسة</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onOpenConsultation}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>حجز معاينة</span>
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
