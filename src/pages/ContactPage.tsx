import React, { useState } from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { PageTab } from '../types';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  Sparkles, 
  ChevronLeft, 
  CheckCircle2, 
  MessageSquare,
  Facebook,
  ShieldCheck
} from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: PageTab) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const { companyInfo } = useSiteData();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState('');
  const [popupBlocked, setPopupBlocked] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    unitArea: '120',
    unitLocation: 'القاهرة الجديدة (التجمع)',
    unitStatus: 'على الطوب الأحمر',
    preferredPackage: 'باقة جولد (GOLD)',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      alert('يرجى ملء الاسم ورقم الهاتف للتواصل');
      return;
    }

    // Build the lead as a WhatsApp message so it reaches the team directly
    const message = `طلب حجز معاينة واستشارة هندسية - شركة الكارما (${companyInfo.acronym}):
- الاسم: ${formData.name}
- الهاتف: ${formData.phone}
- الموقع / المدينة: ${formData.unitLocation || 'غير محدد'}
- حالة الوحدة: ${formData.unitStatus}
- المساحة: ${formData.unitArea} م²
- الباقة المفضلة: ${formData.preferredPackage}
${formData.notes ? `- ملاحظات إضافية: ${formData.notes}` : ''}
يرجى التواصل معي لتأكيد موعد المعاينة.`;

    const cleanPhone = companyInfo.phone.replace(/[^0-9]/g, '');
    const intlPhone = cleanPhone.startsWith('0') ? `2${cleanPhone}` : cleanPhone;
    const url = `https://wa.me/${intlPhone}?text=${encodeURIComponent(message)}`;

    const opened = window.open(url, '_blank');
    setWhatsappLink(url);
    setPopupBlocked(!opened);
    setIsSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    `مرحباً شركة الكارما (KEBT)، أود حجز موعد معاينة واستشارة هندسية لوحدتي بمساحة ${formData.unitArea} م² في ${formData.unitLocation}.`
  );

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
            <span className="text-red-400 font-bold">اتصل بنا وحجز المعاينة</span>
          </div>

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/20 border border-red-500/30 text-red-400 text-xs font-bold">
              <Phone className="w-3.5 h-3.5" />
              <span>خدمة عملاء واستشارات هندسية يومياً</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              تواصل مع شركة الكارما (KEBT)
            </h1>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              يسعدنا استقبال استفساراتكم وحجز مواعيد المعاينات الهندسية لجميع المشروعات في القاهرة الكبرى، الشيخ زايد، 6 أكتوبر، حدائق أكتوبر، التجمع الخامس، والعاصمة الإدارية.
            </p>
          </div>

        </div>
      </section>

      {/* 2. Contact Details & Booking Form Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Info & Channels */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-8 rounded-3xl bg-black text-white border border-zinc-800 space-y-6 shadow-xl">
              <div>
                <span className="text-xs font-bold text-red-400 uppercase tracking-wider block mb-1">
                  قنوات الاتصال المباشر
                </span>
                <h2 className="text-xl sm:text-2xl font-black">
                  نحن هنا لمساعدتك في كل خطوة
                </h2>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                
                {/* Phone */}
                <a
                  href={`tel:${companyInfo.phone}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-zinc-400 text-[11px] block">الاتصال الهاتفي المباشر:</span>
                    <strong className="text-white font-mono text-base">{companyInfo.phoneDisplay}</strong>
                  </div>
                </a>

                {/* WhatsApp */}
                <a
                  href={`https://wa.me/201006191995?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-emerald-950/40 hover:bg-emerald-950/60 border border-emerald-500/30 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-emerald-400 text-[11px] block">المحادثة الفورية عبر الواتساب:</span>
                    <strong className="text-white font-mono text-base">01006191995</strong>
                  </div>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-zinc-800 text-white flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-zinc-400 text-[11px] block">البريد الإلكتروني الرسمي:</span>
                    <strong className="text-white text-xs sm:text-sm">{companyInfo.email}</strong>
                  </div>
                </a>

                {/* Facebook */}
                <a
                  href={companyInfo.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                    <Facebook className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-zinc-400 text-[11px] block">الصفحة الرسمية على فيسبوك:</span>
                    <strong className="text-white text-xs sm:text-sm">elkarma.kebt</strong>
                  </div>
                </a>

              </div>

              {/* Working Hours */}
              <div className="pt-4 border-t border-zinc-800 flex items-center gap-3 text-xs text-zinc-300">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <div>
                  <strong>مواعيد العمل:</strong> يومياً من 10:00 صباحاً حتى 10:00 مساءً
                </div>
              </div>

            </div>

            {/* Guarantee Reminder Box */}
            <div className="p-6 rounded-3xl bg-emerald-50 border border-emerald-200 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-emerald-950">ضمان 3 سنوات على الأعمال المنفذة</h4>
                <p className="text-xs text-emerald-800">
                  شهادة ضمان معتمدة رسمياً ومتابعة دورية مستمرة بعد تسليم المفتاح
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Full Inspection Booking Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-zinc-200/90 shadow-sm space-y-6">
            
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-red-700 text-xs font-bold border border-red-200 mb-2">
                <Sparkles className="w-3.5 h-3.5 text-red-600" />
                <span>حجز استشارة ومعاينة مجانية</span>
              </div>
              <h2 className="text-2xl font-black text-zinc-900">
                سجل بيانات وحدتك وسيتواصل معك مهندسنا فوراً
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500 mt-1">
                سنقوم بالتنسيق معك لتحديد موعد الزيارة الميدانية وأخذ المقاسات الدقيقة بالليزر
              </p>
            </div>

            {isSubmitted ? (
              <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-4 animate-fade-in">
                <div className="w-14 h-14 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-black text-emerald-950">
                  طلبك جاهز.. باقي خطوة واحدة على الواتساب
                </h3>
                <p className="text-xs sm:text-sm text-emerald-900 leading-relaxed max-w-md mx-auto">
                  جهزنا لك رسالة واتساب فيها كل بيانات وحدتك. لو الرسالة اتفتحت عندك، اضغط زر الإرسال في الواتساب عشان يوصلنا طلبك ويتم التواصل معك لتحديد موعد المعاينة.
                </p>

                {popupBlocked && (
                  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs leading-relaxed max-w-md mx-auto">
                    المتصفح منع فتح الواتساب تلقائياً. اضغط الزر الأخضر بالأسفل لفتح الرسالة وإرسالها.
                  </div>
                )}

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>فتح رسالة الواتساب</span>
                  </a>
                  <a
                    href={`tel:${companyInfo.phone}`}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white hover:bg-zinc-50 text-emerald-800 border border-emerald-300 text-xs font-bold transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    <span>أو اتصل بنا: <span className="font-mono">{companyInfo.phoneDisplay}</span></span>
                  </a>
                </div>

                <p className="text-[11px] text-emerald-800 leading-relaxed max-w-md mx-auto">
                  لو الواتساب مش متاح عندك، اتصل بنا مباشرة على <a href={`tel:${companyInfo.phone}`} className="font-mono font-bold underline">{companyInfo.phoneDisplay}</a> وهنسجل طلبك على الفور.
                </p>

                <div className="pt-1">
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setPopupBlocked(false);
                      setWhatsappLink('');
                    }}
                    className="px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    تسجيل طلب آخر
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-700">الاسم بالكامل *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="مثال: م. أحمد عبد الله"
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white text-xs focus:outline-none focus:border-red-600 transition-colors"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-700">رقم الهاتف / الواتساب *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="مثال: 01001234567"
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white text-xs focus:outline-none focus:border-red-600 transition-colors text-right"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Area */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-700">مساحة الوحدة التقريبية (م²)</label>
                    <input
                      type="number"
                      value={formData.unitArea}
                      onChange={(e) => setFormData({ ...formData, unitArea: e.target.value })}
                      placeholder="120"
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white text-xs focus:outline-none focus:border-red-600 transition-colors text-right"
                    />
                  </div>

                  {/* Location */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-700">موقع الوحدة / المدينة</label>
                    <select
                      value={formData.unitLocation}
                      onChange={(e) => setFormData({ ...formData, unitLocation: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white text-xs focus:outline-none focus:border-red-600 transition-colors"
                    >
                      <option value="القاهرة الجديدة (التجمع)">القاهرة الجديدة (التجمع الأول / الخامس / القرنفل)</option>
                      <option value="الشيخ زايد وأكتوبر">الشيخ زايد و 6 أكتوبر</option>
                      <option value="حدائق أكتوبر">حدائق أكتوبر</option>
                      <option value="العاصمة الإدارية الجديدة">العاصمة الإدارية الجديدة</option>
                      <option value="مدينة الشروق وبدر">مدينة الشروق ومدينتي وبدر</option>
                      <option value="المعادي والمقطم">المعادي والمقطم والزهراء</option>
                      <option value="مصر الجديدة ومدينة نصر">مصر الجديدة ومدينة نصر</option>
                      <option value="أخرى">منطقة أخرى داخل القاهرة والجيزة</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Unit Status */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-700">حالة الوحدة الحالية</label>
                    <select
                      value={formData.unitStatus}
                      onChange={(e) => setFormData({ ...formData, unitStatus: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white text-xs focus:outline-none focus:border-red-600 transition-colors"
                    >
                      <option value="على الطوب الأحمر">على الطوب الأحمر (عظم)</option>
                      <option value="نصف تشطيب (محارة وحلوق)">نصف تشطيب (محارة وحلوق)</option>
                      <option value="إعادة تجديد وتطوير (Renovation)">إعادة تجديد وترميم وحدة قديمة</option>
                      <option value="مقر تجاري / إداري">مقر إداري أو عيادة أو محل</option>
                    </select>
                  </div>

                  {/* Preferred Package */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-zinc-700">النظام أو الباقة المفضلة</label>
                    <select
                      value={formData.preferredPackage}
                      onChange={(e) => setFormData({ ...formData, preferredPackage: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white text-xs focus:outline-none focus:border-red-600 transition-colors"
                    >
                      <option value="باقة جولد (GOLD) - الأكثر طلباً">باقة جولد (GOLD) - الأكثر طلباً</option>
                      <option value="باقة دايموند (DIAMOND) - فندقي فاخر">باقة دايموند (DIAMOND) - فندقي فاخر</option>
                      <option value="باقة سيلفر (SILVER) - اقتصادي مميز">باقة سيلفر (SILVER) - اقتصادي مميز</option>
                      <option value="باقة بيزك (BASIC) - التأسيس الأساسي">باقة بيزك (BASIC) - التأسيس الأساسي</option>
                      <option value="نظام الإشراف والتنفيذ (15%)">نظام الإشراف والتنفيذ (15%)</option>
                      <option value="عرض التقسيط 12 شهر (0% فوائد)">عرض التقسيط 12 شهر (0% فوائد)</option>
                    </select>
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-zinc-700">أي تفاصيل أو متطلبات خاصة (اختياري)</label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="مثل: موعد الاستلام المتوقع، رغبة في عمل سمارت هوم، إلخ..."
                    className="w-full px-4 py-2.5 rounded-xl border border-zinc-200 bg-zinc-50 focus:bg-white text-xs focus:outline-none focus:border-red-600 transition-colors"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-md hover:shadow-red-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>إرسال طلب المعاينة الهندسية المجانية</span>
                </button>

                <p className="text-[11px] text-zinc-400 text-center">
                  * المعاينة والرفع المساحي والتصميم المبدئي مجاناً وبدون أي التزام بالتعاقد
                </p>

              </form>
            )}

          </div>

        </div>
      </section>

    </div>
  );
};
