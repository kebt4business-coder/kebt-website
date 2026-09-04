import React from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { PageTab } from '../types';
import { 
  GitCommit, 
  ChevronLeft, 
  ShieldCheck, 
  Camera, 
  CheckCircle2, 
  FileCheck2, 
  Clock, 
  Sparkles,
  Layers,
  Wrench,
  Paintbrush,
  Home
} from 'lucide-react';

interface ProcessPageProps {
  onNavigate: (page: PageTab) => void;
  onOpenConsultation: () => void;
}

export const ProcessPage: React.FC<ProcessPageProps> = ({ onNavigate, onOpenConsultation }) => {
  const { executionSteps } = useSiteData();

  const stageIcons = [
    <Sparkles className="w-5 h-5" />,
    <Wrench className="w-5 h-5" />,
    <Layers className="w-5 h-5" />,
    <Paintbrush className="w-5 h-5" />,
    <Layers className="w-5 h-5" />,
    <Home className="w-5 h-5" />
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
            <span className="text-red-400 font-bold">مراحل التنفيذ والاستلام</span>
          </div>

          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/20 border border-red-500/30 text-red-400 text-xs font-bold">
              <GitCommit className="w-3.5 h-3.5" />
              <span>منهجية هندسية مرحلية صارمة</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              مراحل التنفيذ والاستلام خطوة بخطوة
            </h1>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              تعرف على بروتوكول العمل الهندسي الدقيق داخل موقعك؛ حيث لا ننتقل من مرحلة إلى أخرى إلا بعد اجتياز اختبارات الجودة المعتمدة واستلامك الشخصي.
            </p>
          </div>

        </div>
      </section>

      {/* 2. Execution Timeline / Stages */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-red-600">المراحل الستة للتشطيب</span>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">
            رحلة تشطيب وحدتك من الاستلام حتى تسليم المفتاح
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500">
            خطوات منظمة تضمن أعلى دقة تنفيذ بدون أي عشوائية أو هدر في الخامات
          </p>
        </div>

        <div className="space-y-6 relative before:absolute before:inset-y-0 before:right-6 md:before:right-8 before:w-1 before:bg-zinc-200">
          {executionSteps.map((step, idx) => (
            <div
              key={step.stepNumber}
              className="relative pr-16 md:pr-20 group"
            >
              {/* Step Circle Badge */}
              <div className="absolute right-0 top-0 w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-white border-2 border-red-600 shadow-md flex items-center justify-center text-red-600 font-black text-lg md:text-xl group-hover:bg-red-600 group-hover:text-white transition-colors">
                {step.stepNumber}
              </div>

              {/* Step Card Content */}
              <div className="p-6 sm:p-8 rounded-3xl bg-white border border-zinc-200/90 shadow-2xs hover:shadow-md transition-shadow space-y-4">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-zinc-100 pb-4">
                  <h3 className="text-lg sm:text-xl font-black text-zinc-900">
                    {step.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-red-600 bg-red-50 px-3 py-1 rounded-full w-fit">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{step.duration}</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                  {step.description}
                </p>

                {/* Key Deliverables in Step */}
                <div className="space-y-2 pt-2">
                  <span className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider block">
                    بنود الفحص والتسليم الهندسي في هذه المرحلة:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {step.deliverables.map((deliv, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-zinc-700 bg-zinc-50 p-2.5 rounded-xl border border-zinc-100">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{deliv}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Digital Follow-up for Expats & Busy Clients */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-black text-white border border-zinc-800 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-300 text-xs font-bold">
                <Camera className="w-4 h-4" />
                <span>خدمة حصرية للمغتربين وأصحاب الأعمال</span>
              </div>
              
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black">
                نظام المتابعة الرقمية والتقارير الأسبوعية المصورة
              </h2>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                سواء كنت خارج مصر أو مشغولاً في عملك اليومي، يرسل لك مهندس الموقع تقارير أسبوعية تفصيلية مصحوبة بفيديوهات عالية الدقة وصور 360° لتوثيق أعمال السباكة، الكهرباء، المحارة، والتشطيب خطوة بخطوة.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2 text-xs text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>تقارير هندسية أسبوعية على الواتساب والإيميل</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>توثيق مسارات المواسير والأسلاك قبل الدفن</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>محاضر استلام موثقة لكل مرحلة</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-zinc-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>اطمئنان تام وشفافية كاملة أينما كنت</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 p-6 rounded-2xl bg-white/5 border border-white/10 text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300 mx-auto">
                <FileCheck2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <div className="text-lg font-black text-white">متابعة الموقع لحظة بلحظة</div>
                <div className="text-xs text-purple-300">بدون الحاجة لزيارات متكررة شاقة</div>
              </div>
              <button
                onClick={onOpenConsultation}
                className="w-full py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md transition-colors cursor-pointer"
              >
                طلب معاينة وتجربة النظام
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Bottom Action */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="p-8 rounded-3xl bg-zinc-100 border border-zinc-200 space-y-4 max-w-3xl mx-auto">
          <h3 className="text-xl font-black text-zinc-900">
            جاهز لبدء الخطوة الأولى لمعاينة وحدتك ورفع المقاسات؟
          </h3>
          <p className="text-xs sm:text-sm text-zinc-600">
            المعاينة الهندسية ورفع المقاسات والتصميم المبدئي مجاناً تماماً وبدون أي التزام مسبق.
          </p>
          <button
            onClick={onOpenConsultation}
            className="px-8 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm shadow-md transition-colors cursor-pointer inline-flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>حجز موعد المعاينة الهندسية المجانية</span>
          </button>
        </div>
      </section>

    </div>
  );
};
