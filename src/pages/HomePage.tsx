import React from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { HeroSection } from '../components/HeroSection';
import { PillarsSection } from '../components/PillarsSection';
import { FinishingSystemsSection } from '../components/FinishingSystemsSection';
import { PackagesSection } from '../components/PackagesSection';
import { CostCalculator } from '../components/CostCalculator';
import { FAQSection } from '../components/FAQSection';
import { TESTIMONIALS_DATA } from '../data/companyData';
import { PageTab, PackageTier } from '../types';
import { 
  ShieldCheck, 
  Clock, 
  Sparkles, 
  ArrowLeft, 
  CheckCircle2, 
  Star, 
  Building2, 
  Layers, 
  PhoneCall,
  Calendar
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageTab) => void;
  onSelectPackageForCalc: (pkgId: PackageTier) => void;
  onOpenConsultation: () => void;
  onOpenConsultationWithPackage: (pkgId: PackageTier) => void;
  selectedPackageId: PackageTier;
  setSelectedPackageId: (pkgId: PackageTier) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectPackageForCalc,
  onOpenConsultation,
  onOpenConsultationWithPackage,
  selectedPackageId,
  setSelectedPackageId
}) => {
  const { companyInfo } = useSiteData();

  return (
    <div className="space-y-0">
      
      {/* 1. Hero Section */}
      <HeroSection
        onOpenCalculator={() => onNavigate('calculator')}
        onOpenConsultation={onOpenConsultation}
      />

      {/* 2. Trust Metrics Highlight Banner */}
      <section className="bg-black text-white py-8 border-y border-zinc-800 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-x-reverse md:divide-x divide-zinc-800">
            <div className="space-y-1">
              <div className="flex items-center justify-center gap-1.5 text-amber-400">
                <ShieldCheck className="w-5 h-5 text-red-500" />
                <span className="text-2xl sm:text-3xl font-black">3 سنوات</span>
              </div>
              <p className="text-xs text-zinc-400 font-bold">ضمان معتمد على الأعمال المنفذة</p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-center gap-1.5 text-amber-400">
                <Clock className="w-5 h-5 text-amber-400" />
                <span className="text-2xl sm:text-3xl font-black">12 شهر</span>
              </div>
              <p className="text-xs text-zinc-400 font-bold">تقسيط مباشر بدون فوائد (0%)</p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-center gap-1.5 text-amber-400">
                <Building2 className="w-5 h-5 text-emerald-400" />
                <span className="text-2xl sm:text-3xl font-black">250+</span>
              </div>
              <p className="text-xs text-zinc-400 font-bold">وحدة سكنية وتجارية منفذة</p>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-center gap-1.5 text-amber-400">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <span className="text-2xl sm:text-3xl font-black">3D / 360°</span>
              </div>
              <p className="text-xs text-zinc-400 font-bold">تصميم ومعاينة افتراضية مجانية</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Pillars */}
      <PillarsSection />

      {/* 4. Finishing Systems (Packages vs 15% Supervision) */}
      <FinishingSystemsSection
        onSelectPackages={() => onNavigate('packages')}
        onOpenConsultation={onOpenConsultation}
      />

      {/* 5. Finishing Packages Showcase */}
      <PackagesSection
        onSelectPackageForCalc={(pkgId) => {
          setSelectedPackageId(pkgId);
          onNavigate('calculator');
        }}
        onOpenConsultationWithPackage={onOpenConsultationWithPackage}
      />

      {/* View Full Packages Comparison Button Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 -mt-4 text-center">
        <button
          onClick={() => onNavigate('packages')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-900 text-white hover:bg-zinc-800 text-xs sm:text-sm font-bold shadow-md transition-all cursor-pointer group"
        >
          <Layers className="w-4 h-4 text-red-500 group-hover:scale-110 transition-transform" />
          <span>عرض المواصفات الفنية التفصيلية وجدول المقارنة الكامل للباقات</span>
          <ArrowLeft className="w-4 h-4 mr-1 text-zinc-400 group-hover:-translate-x-1 transition-transform" />
        </button>
      </div>

      {/* 6. Interactive Cost Calculator */}
      <CostCalculator
        selectedPackageId={selectedPackageId}
        onSelectPackageId={(id) => setSelectedPackageId(id)}
        onOpenConsultation={onOpenConsultation}
      />

      {/* 8. Testimonials Section */}
      <section className="py-16 bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold border border-amber-200">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span>تجارب وآراء عملائنا</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-zinc-900">
              ثقة متبادلة وتجارب تسليم ناجحة
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500">
              نفتخر برضا عملائنا عن التزامنا الهندسي، مواعيد التسليم، وجودة الخامات المنفذة
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS_DATA.map((t) => (
              <div
                key={t.id}
                className="p-6 rounded-2xl bg-zinc-50 border border-zinc-200/80 shadow-2xs space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="text-[10px] font-bold text-red-600 bg-red-50 px-2.5 py-0.5 rounded-full border border-red-100">
                      {t.package}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed italic">
                    "{t.review}"
                  </p>
                </div>

                <div className="pt-4 border-t border-zinc-200 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-zinc-900">{t.clientName}</div>
                    <div className="text-[11px] text-zinc-500">{t.unitType} • {t.location}</div>
                  </div>
                  <span className="text-[10px] text-zinc-400 font-mono">{t.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FAQs Section */}
      <FAQSection />

      {/* 10. Direct Consultation CTA Banner */}
      <section className="py-14 bg-linear-to-br from-zinc-900 via-zinc-950 to-zinc-900 text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600/20 border border-red-500/30 text-red-400 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>معاينة ورفع مساحي هندسي مجاني</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
            جاهز لبدء تشطيب وحدتك بأعلى معايير الجودة وبدون أي عناء؟
          </h2>

          <p className="text-xs sm:text-base text-zinc-300 max-w-2xl mx-auto leading-relaxed">
            فريق مهندسي شركة الكارما (KEBT) جاهز لزيارة موقعك، أخذ المقاسات الدقيقة بالليزر، وتقديم مقايسة وتصميم ثلاثي الأبعاد مجاناً.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={onOpenConsultation}
              className="px-8 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-bold shadow-lg hover:shadow-red-600/25 transition-all cursor-pointer flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>احجز موعد المعاينة المجانية الآن</span>
            </button>

            <a
              href={`tel:${companyInfo.phone}`}
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-bold transition-all flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-emerald-400" />
              <span>اتصال فوري: {companyInfo.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};
