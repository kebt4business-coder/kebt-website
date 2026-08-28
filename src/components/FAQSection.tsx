import React, { useState } from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { ChevronDown, HelpCircle, MessageCircle, Phone } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const { faqs, companyInfo } = useSiteData();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-20 sm:py-24 relative bg-white border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-900 text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 text-red-600" />
            <span>إجابات واضحة وشفافة</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            الأسئلة الشائعة <span className="text-red-600">حول تشطيب الوحدات</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            كل ما يدور في ذهنك حول بنود المقايسة، أنظمة التقسيط بدون فوائد، وضمانات التنفيذ.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3 mb-12">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.id || idx}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden bg-white shadow-2xs ${
                  isOpen
                    ? 'border-slate-900'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(idx)}
                  className="w-full p-5 text-right flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-base font-bold text-slate-900 leading-snug">
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100 font-medium">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quick Help Card */}
        <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-right shadow-2xs">
          <div>
            <h4 className="text-base font-black text-slate-900 mb-1">
              هل لديك استفسار أو طلب خاص لم تجد إجابته هنا؟
            </h4>
            <p className="text-xs text-slate-500">
              فريقنا الهندسي متاح للإجابة على جميع تساؤلاتك ومساعدتك في اختيار الباقة الأنسب لوحدتك.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={companyInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-2xs transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-white" />
              <span>واتساب مباشر</span>
            </a>
            <a
              href={`tel:${companyInfo.phone}`}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-xs border border-slate-200 hover:bg-slate-100 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-slate-900" />
              <span>{companyInfo.phoneDisplay}</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
