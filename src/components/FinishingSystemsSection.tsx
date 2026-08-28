import React, { useState } from 'react';
import { FINISHING_SYSTEMS } from '../data/companyData';
import { useSiteData } from '../context/SiteDataContext';
import { Layers, Briefcase, CheckCircle, ArrowLeft, Sparkles } from 'lucide-react';

interface FinishingSystemsSectionProps {
  onSelectPackages: () => void;
  onOpenConsultation: () => void;
}

export const FinishingSystemsSection: React.FC<FinishingSystemsSectionProps> = ({
  onSelectPackages,
  onOpenConsultation
}) => {
  const { companyInfo } = useSiteData();
  const [activeTab, setActiveTab] = useState<'packages' | 'supervision'>('packages');

  const rate = companyInfo.supervisionRate || 15;

  return (
    <section id="systems" className="py-20 sm:py-24 relative bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-900 text-xs font-bold uppercase tracking-wider shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
            <span>ثانياً: أنظمة التشطيب المتاحة</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            اختر أسلوب التعاقد والتنفيذ <span className="text-red-600">الأنسب لوحدتك</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            سواء كنت تفضل باقة سعرية محددة للمتر بمواصفات جاهزة، أو تفضل نظام الإشراف الهندسي مع حرية كاملة في اختيار الخامات، نوفر لك النموذجين بأعلى درجات الاحترافية.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 rounded-xl bg-slate-100 border border-slate-200">
            <button
              onClick={() => setActiveTab('packages')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                activeTab === 'packages'
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers className="w-4 h-4 text-white" />
              <span>1. نظام الباقات (تحسب بالمتر)</span>
            </button>

            <button
              onClick={() => setActiveTab('supervision')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                activeTab === 'supervision'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Briefcase className="w-4 h-4 text-red-400" />
              <span>2. نظام الإشراف والتنفيذ ({rate}%)</span>
            </button>
          </div>
        </div>

        {/* System Cards Grid / Active View */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Package System Card */}
          <div
            className={`relative rounded-2xl p-8 transition-all duration-300 flex flex-col justify-between ${
              activeTab === 'packages'
                ? 'bg-white border-2 border-red-600 shadow-md'
                : 'bg-white border border-slate-200 opacity-90 hover:opacity-100 shadow-2xs'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full bg-red-50 text-red-700 border border-red-200 text-xs font-bold uppercase tracking-wider">
                  النظام الأول
                </span>
                <span className="text-xs font-semibold text-slate-700 bg-slate-100 border border-slate-200 px-3 py-1 rounded-lg">
                  حساب التكلفة بالمتر المربع
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-2">
                نظام الباقات الجاهزة
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mb-6 leading-relaxed">
                اختيار الباقة التي تناسب تطلعاتك وميزانيتك من بين 4 مستويات محددة، مع إمكانية التعديل والتخصيص وإضافة أي بنود بمقايسة منفصلة.
              </p>

              <div className="space-y-3 mb-8">
                {FINISHING_SYSTEMS[0].features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-800 font-medium">
                    <CheckCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 mb-6">
                <p className="text-xs text-slate-900 font-bold mb-1">مناسب لـ:</p>
                <p className="text-xs text-slate-600">{FINISHING_SYSTEMS[0].recommendedFor}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <a
                href="#packages"
                onClick={onSelectPackages}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs transition-all cursor-pointer shadow-xs"
              >
                <span>استعراض الـ 4 باقات واختيار الأنسب</span>
                <ArrowLeft className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Supervision System Card */}
          <div
            className={`relative rounded-2xl p-8 transition-all duration-300 flex flex-col justify-between ${
              activeTab === 'supervision'
                ? 'bg-white border-2 border-slate-900 shadow-md'
                : 'bg-white border border-slate-200 opacity-90 hover:opacity-100 shadow-2xs'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-900 border border-slate-300 text-xs font-bold uppercase tracking-wider">
                  النظام الثاني
                </span>
                <span className="text-xs font-bold text-slate-900 bg-amber-50 border border-amber-200 px-3 py-1 rounded-lg">
                  نسبة {rate}% فقط على التكلفة الفعلية
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-2">
                نظام الإشراف والتنفيذ
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mb-6 leading-relaxed">
                تحكم كامل في اختيار الخامات المستخدمة وعملية التنفيذ من خلال مقايسة تفصيلية للأعمال، وتُحسب أتعاب الشركة بنسبة {rate}% على إجمالي مشتريات وتنفيذ التشطيب.
              </p>

              <div className="space-y-3 mb-8">
                {FINISHING_SYSTEMS[1].features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-slate-800 font-medium">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 mb-6">
                <p className="text-xs text-slate-900 font-bold mb-1">مناسب لـ:</p>
                <p className="text-xs text-slate-600">{FINISHING_SYSTEMS[1].recommendedFor}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <button
                onClick={onOpenConsultation}
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-all cursor-pointer shadow-xs"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>طلب معاينة وإعداد مقايسة بنسبة {rate}%</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
