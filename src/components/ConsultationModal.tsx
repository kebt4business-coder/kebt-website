import React, { useState } from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { PackageTier } from '../types';
import { X, Send, Sparkles, CheckCircle2 } from 'lucide-react';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPackageId?: PackageTier;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  initialPackageId = 'gold'
}) => {
  const { packagesData, companyInfo, addLead } = useSiteData();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [area, setArea] = useState('120');
  const [unitType, setUnitType] = useState('شقة سكنية');
  const [selectedPkg, setSelectedPkg] = useState<PackageTier | 'supervision'>(initialPackageId);
  const [paymentType, setPaymentType] = useState('installment_12_zero');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let pkgName = 'باقة جولد (GOLD)';
    const foundPkg = packagesData.find(p => p.id === selectedPkg);
    if (foundPkg) {
      pkgName = `${foundPkg.name} (${foundPkg.pricePerMeter.toLocaleString('ar-EG')} ج.م/م²)`;
    } else if (selectedPkg === 'supervision') {
      pkgName = `نظام الإشراف والتنفيذ (${companyInfo.supervisionRate}%)`;
    }

    let paymentName = 'عرض التقسيط 12 شهر بدون فوائد (50% مقدم)';
    if (paymentType === 'cash') paymentName = 'نظام الكاش (خصم وتسليم سريع 3-4 شهور)';
    if (paymentType === 'installment_24') paymentName = 'نظام التقسيط حتى 24 شهر (35% مقدم)';

    // Save lead into Admin Panel context & local storage
    addLead({
      name,
      phone,
      location,
      unitType,
      area: Number(area) || 120,
      selectedPackage: pkgName,
      paymentPreference: paymentName,
      notes,
    });

    const message = `طلب حجز معاينة واستشارة هندسية - شركة الكارما (${companyInfo.acronym}):
- الاسم: ${name}
- الهاتف: ${phone}
- الموقع / المدينة: ${location || 'غير محدد'}
- نوع الوحدة: ${unitType}
- المساحة: ${area} م²
- الباقة المفضلة: ${pkgName}
- نظام السداد المفضل: ${paymentName}
${notes ? `- ملاحظات إضافية: ${notes}` : ''}
يرجى التواصل معي لتأكيد موعد المعاينة.`;

    const cleanPhone = companyInfo.phone.replace(/[^0-9]/g, '');
    const whatsappUrl = `https://wa.me/${cleanPhone.startsWith('0') ? '2' + cleanPhone : cleanPhone}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-2xl my-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-2xl text-right">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 left-5 p-2 text-slate-500 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors cursor-pointer"
          aria-label="إغلاق"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="text-center py-10 space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-black text-slate-900">
              تم إرسال طلبك <span className="text-red-600">بنجاح!</span>
            </h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
              شكراً لتواصلك مع شركة الكارما لأعمال التشطيبات الهندسية والتجارية (KEBT). سيقوم مهندسنا المختص بالتواصل معك هاتفياً عبر الرقم المسجل لتحديد الموعد الأنسب للمعاينة الميدانية.
            </p>
            <div className="pt-4 flex justify-center gap-3">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition-colors cursor-pointer"
              >
                إغلاق النافذة
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Header */}
            <div className="mb-6 space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-red-600" />
                <span>استشارة هندسية ومعاينة مجانية</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                احجز موعد معاينة ميدانية <span className="text-red-600">لوحدتك</span>
              </h3>
              <p className="text-xs text-slate-500">
                يقوم مهندس متخصص بزيارة موقعك لرفع المقاسات وتقديم مقايسة دقيقة بدون أي التزام مالي.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1.5">
                    الاسم بالكامل *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="مثال: م. أحمد عبد العزيز"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:border-red-600 focus:bg-white outline-none font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1.5">
                    رقم الهاتف / الواتساب *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="01006191995"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:border-red-600 focus:bg-white outline-none text-left font-mono font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1.5">
                    موقع الوحدة / المدينة
                  </label>
                  <input
                    type="text"
                    placeholder="مثال: التجمع الخامس، زايد..."
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:border-red-600 focus:bg-white outline-none font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1.5">
                    نوع الوحدة
                  </label>
                  <select
                    value={unitType}
                    onChange={(e) => setUnitType(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:border-red-600 focus:bg-white outline-none font-medium"
                  >
                    <option value="شقة سكنية">شقة سكنية</option>
                    <option value="دوبلكس / بنتهاوس">دوبلكس / بنتهاوس</option>
                    <option value="فيلا / تاون هاوس">فيلا / تاون هاوس</option>
                    <option value="مكتب / مقر إداري">مكتب / مقر إداري</option>
                    <option value="محل / مساحة تجارية">محل / مساحة تجارية</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 mb-1.5">
                    المساحة التقديرية (م²)
                  </label>
                  <input
                    type="number"
                    placeholder="120"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:border-red-600 focus:bg-white outline-none text-left font-mono font-bold"
                  />
                </div>
              </div>

              {/* Package Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-900 mb-1.5">
                  الباقة أو النظام المفضل
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {packagesData.map((pkg) => (
                    <button
                      type="button"
                      key={pkg.id}
                      onClick={() => setSelectedPkg(pkg.id)}
                      className={`p-2.5 rounded-xl text-center border text-xs font-bold transition-all cursor-pointer ${
                        selectedPkg === pkg.id
                          ? 'bg-red-600 text-white border-red-600 shadow-2xs'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <span className="block">{pkg.name}</span>
                      <span className="text-[10px] opacity-90 font-mono">{pkg.pricePerMeter.toLocaleString('ar-EG')} ج/م</span>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setSelectedPkg('supervision')}
                    className={`p-2.5 rounded-xl text-center border text-xs font-bold transition-all cursor-pointer ${
                      selectedPkg === 'supervision'
                        ? 'bg-slate-900 text-white border-slate-900 shadow-2xs'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <span className="block">إشراف {companyInfo.supervisionRate}%</span>
                    <span className="text-[10px] opacity-90">تنفيذ حر</span>
                  </button>
                </div>
              </div>

              {/* Payment preference */}
              <div>
                <label className="block text-xs font-bold text-slate-900 mb-1.5">
                  نظام السداد المفضل
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentType('installment_12_zero')}
                    className={`p-2.5 rounded-xl border text-right text-xs font-bold transition-all cursor-pointer ${
                      paymentType === 'installment_12_zero'
                        ? 'bg-red-50 text-red-700 border-red-600 shadow-2xs'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    عرض 12 شهر (0% فوائد)
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentType('installment_24')}
                    className={`p-2.5 rounded-xl border text-right text-xs font-bold transition-all cursor-pointer ${
                      paymentType === 'installment_24'
                        ? 'bg-slate-900 text-white border-slate-900 shadow-2xs'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    تقسيط حتى 24 شهر (مقدم 35%)
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentType('cash')}
                    className={`p-2.5 rounded-xl border text-right text-xs font-bold transition-all cursor-pointer ${
                      paymentType === 'cash'
                        ? 'bg-slate-900 text-white border-slate-900 shadow-2xs'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    دفع كاش (تسليم 3-4 شهور)
                  </button>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-bold text-slate-900 mb-1.5">
                  ملاحظات أو تعديلات معمارية خاصة (اختياري)
                </label>
                <textarea
                  rows={2}
                  placeholder="أي تفاصيل ترغب في إضافتها مثل: هدم جدران، سمارت هوم، مواعيد مناسبة للاتصال..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs text-slate-900 placeholder-slate-400 focus:border-red-600 focus:bg-white outline-none font-medium"
                />
              </div>

              {/* Submit */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-bold text-xs uppercase tracking-wider shadow-xs transition-all cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-white" />
                  <span>تأكيد وإرسال طلب المعاينة والاستشارة</span>
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
};
