import React from 'react';
import { CORE_PILLARS } from '../data/companyData';
import { Clock, ShieldCheck, CreditCard, CheckCircle2, ArrowRight } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
  Clock: <Clock className="w-6 h-6 text-red-600" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-slate-900" />,
  CreditCard: <CreditCard className="w-6 h-6 text-emerald-600" />
};

export const PillarsSection: React.FC = () => {
  return (
    <section id="pillars" className="py-20 sm:py-24 relative bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-900 text-xs font-bold uppercase tracking-wider shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
            <span>أولاً: ركائز عملنا الأساسية</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            لماذا يختار عملاؤنا <span className="text-red-600">شركة الكارما (KEBT)</span>؟
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            بنينا نموذج عملنا على ثلاثة أركان صلبة تضمن للعملاء والشركاء تجربة تشطيب هندسية راقية، خالية من المتاعب والمفاجآت المالية.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {CORE_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.id}
              className="relative rounded-2xl p-8 bg-white border border-slate-200 hover:border-slate-300 transition-all duration-300 shadow-2xs hover:shadow-md flex flex-col justify-between group"
            >
              {/* Pillar Number */}
              <div className="absolute top-6 left-6 text-2xl font-black font-mono text-slate-300 group-hover:text-red-600 transition-colors">
                0{idx + 1}
              </div>

              <div className="space-y-4">
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200/80 flex items-center justify-center group-hover:bg-slate-900 transition-colors">
                  {iconMap[pillar.icon]}
                </div>

                <div>
                  <span className="text-[11px] font-bold text-red-600 uppercase tracking-wider block mb-1">
                    {pillar.tagline}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 transition-colors">
                    {pillar.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              {/* Bottom Feature Tag */}
              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  {pillar.stats}
                </span>
                <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                  <ArrowRight className="w-3.5 h-3.5 rotate-180" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Highlight quote banner */}
        <div className="mt-12 p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 text-center shadow-2xs">
          <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed max-w-3xl mx-auto">
            «نحن ندرك أن التشطيب يمثل استثمار العمر؛ لذلك نضمن لك حماية ميزانيتك، وتوثيق كافة البنود بعقد رسمي ملزم يحفظ حقوقك كاملة.»
          </p>
        </div>

      </div>
    </section>
  );
};
