import React from 'react';
import { EXECUTION_STEPS } from '../data/companyData';
import { 
  Compass, 
  FileSpreadsheet, 
  FileCheck2, 
  KeyRound, 
  CheckCircle2, 
  Video, 
  Sparkles
} from 'lucide-react';

interface ExecutionStepsSectionProps {
  onOpenConsultation: () => void;
}

const stepIcons: Record<string, React.ReactNode> = {
  '01': <Compass className="w-6 h-6 text-red-600" />,
  '02': <FileSpreadsheet className="w-6 h-6 text-slate-900" />,
  '03': <FileCheck2 className="w-6 h-6 text-red-600" />,
  '04': <KeyRound className="w-6 h-6 text-slate-900" />
};

export const ExecutionStepsSection: React.FC<ExecutionStepsSectionProps> = ({ onOpenConsultation }) => {
  return (
    <section id="steps" className="py-20 sm:py-24 relative bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-900 text-xs font-bold uppercase tracking-wider shadow-2xs">
            <Compass className="w-3.5 h-3.5 text-red-600" />
            <span>خطوات التعاقد والتنفيذ الهندسي</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            رحلة تشطيب وحدتك <span className="text-red-600">من المعاينة حتى استلام المفتاح</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            خطوات هندسية واضحة وموثقة تضمن راحة بالك ومتابعتك لكافة مراحل التشطيب لحظة بلحظة.
          </p>
        </div>

        {/* 4 Steps Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {EXECUTION_STEPS.map((step, idx) => (
            <div
              key={step.number}
              className="relative rounded-2xl p-6 bg-white border border-slate-200 hover:border-red-600 transition-all duration-200 flex flex-col justify-between group shadow-2xs"
            >
              <div>
                {/* Step Top Bar */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center transition-transform">
                    {stepIcons[step.number]}
                  </div>
                  <span className="text-2xl font-mono font-black text-slate-300 group-hover:text-red-600 transition-colors">
                    {step.number}
                  </span>
                </div>

                {/* Content */}
                <div className="space-y-1.5 mb-6">
                  <span className="text-[11px] font-bold text-red-600 uppercase tracking-wider block">
                    {step.subtitle}
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-slate-900">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Deliverables */}
                <div className="space-y-2 pt-4 border-t border-slate-100 mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    المخرجات والتسليمات:
                  </span>
                  {step.deliverables.map((del, i) => (
                    <div key={i} className="flex items-start gap-2 text-[11px] text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Progress Indicator */}
              <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mt-2">
                <div
                  className="h-full bg-red-600"
                  style={{ width: `${(idx + 1) * 25}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Video Reports Feature Callout */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xs">
          <div className="flex items-center gap-4 text-right">
            <div className="w-12 h-12 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center text-red-600 shrink-0">
              <Video className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h4 className="text-base font-black text-slate-900 mb-1">
                خدمة التوثيق بالفيديو والتقارير الأسبوعية المباشرة
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
                نرسل لك تقارير مصورة وفيديوهات عالية الدقة لكل مرحلة عمل من الموقع مباشرة، لتبقى مطمئناً على سير العمل والمواصفات حتى وإن كنت مسافراً أو مشغولاً.
              </p>
            </div>
          </div>

          <button
            onClick={onOpenConsultation}
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider shadow-2xs transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>احجز معاينة الآن</span>
          </button>
        </div>

      </div>
    </section>
  );
};
