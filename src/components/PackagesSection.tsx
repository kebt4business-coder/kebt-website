import React from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { FinishingPackage, PackageTier } from '../types';
import { 
  Sparkles, 
  Calculator, 
  MessageCircle, 
  Layers, 
  Info, 
  CheckCircle2, 
} from 'lucide-react';

interface PackagesSectionProps {
  onSelectPackageForCalc: (pkgId: PackageTier) => void;
  onOpenConsultationWithPackage: (pkgId: PackageTier) => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({
  onSelectPackageForCalc,
  onOpenConsultationWithPackage
}) => {
  const { packagesData, companyInfo } = useSiteData();

  // wa.me needs the international format, so strip the local leading zero (01006191995 -> 201006191995)
  const cleanPhone = companyInfo.phone.replace(/[^0-9]/g, '');
  const whatsappNumber = cleanPhone.startsWith('0') ? `2${cleanPhone}` : cleanPhone;

  const getPackageColorStyles = (id: PackageTier) => {
    switch (id) {
      case 'basic':
        return {
          border: 'border-zinc-200 hover:border-zinc-300',
          badgeBg: 'bg-zinc-100 text-zinc-700 border border-zinc-200',
          priceColor: 'text-zinc-900',
          cardBg: 'bg-white',
          buttonPrimary: 'bg-black text-white hover:bg-zinc-800',
        };
      case 'silver':
        return {
          border: 'border-zinc-200 hover:border-zinc-300',
          badgeBg: 'bg-zinc-100 text-zinc-800 border border-zinc-200',
          priceColor: 'text-zinc-900',
          cardBg: 'bg-white',
          buttonPrimary: 'bg-black text-white hover:bg-zinc-800',
        };
      case 'gold':
        return {
          border: 'border-2 border-red-600 shadow-md',
          badgeBg: 'bg-red-600 text-white font-bold',
          priceColor: 'text-red-600',
          cardBg: 'bg-white',
          buttonPrimary: 'bg-red-600 text-white hover:bg-red-700 active:bg-red-800',
        };
      case 'diamond':
        return {
          border: 'border-zinc-200 hover:border-zinc-300',
          badgeBg: 'bg-zinc-900 text-white border border-zinc-800',
          priceColor: 'text-zinc-900',
          cardBg: 'bg-white',
          buttonPrimary: 'bg-black text-white hover:bg-zinc-800',
        };
    }
  };

  return (
    <section id="packages" className="py-20 sm:py-24 relative bg-zinc-50 border-b border-zinc-200">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-zinc-200 text-zinc-900 text-xs font-bold uppercase tracking-wider shadow-2xs">
            <Layers className="w-3.5 h-3.5 text-red-600" />
            <span>باقات التشطيبات المعتمدة (2026)</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-zinc-900 tracking-tight">
            اختر الباقة <span className="text-red-600">الأنسب لميزانيتك وتطلعاتك</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            مواصفات هندسية دقيقة وخامات من كبرى الماركات المعتمدة، مع إمكانية التعديل وإضافة أي بنود إضافية بمقايسة منفصلة.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
          {packagesData.map((pkg) => {
            const styles = getPackageColorStyles(pkg.id);
            const isFeatured = pkg.highlighted;

            return (
              <div
                key={pkg.id}
                className={`relative rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between shadow-2xs ${
                  styles.cardBg
                } ${styles.border} ${isFeatured ? 'lg:-translate-y-2' : ''}`}
              >
                {/* Featured Badge */}
                {pkg.badge && (
                  <div className="absolute -top-3 right-6">
                    <span className={`px-3 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider shadow-xs ${styles.badgeBg}`}>
                      {pkg.badge}
                    </span>
                  </div>
                )}

                <div>
                  {/* Header info */}
                  <div className="border-b border-zinc-100 pb-4 mb-4 pt-1">
                    <span className="text-[11px] font-bold tracking-widest text-zinc-400 uppercase block mb-1">
                      {pkg.englishName}
                    </span>
                    <h3 className="text-xl font-black text-zinc-900 mb-1">
                      {pkg.name}
                    </h3>
                    <p className="text-xs text-zinc-600 min-h-[32px] leading-relaxed">
                      {pkg.tagline}
                    </p>
                  </div>

                  {/* Price Block */}
                  <div className="mb-4 p-4 rounded-xl bg-zinc-50 border border-zinc-200 text-center">
                    <div className="flex items-baseline justify-center gap-1">
                      <span className={`text-3xl font-black font-mono ${styles.priceColor}`}>
                        {pkg.pricePerMeter.toLocaleString('ar-EG')}
                      </span>
                      <span className="text-xs font-bold text-zinc-500">
                        ج.م / م²
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-500 mt-1">
                      شامل الخامات والمصنعيات
                    </p>
                  </div>

                  {/* Ideal For tag */}
                  <div className="p-2.5 rounded-xl bg-zinc-100 border border-zinc-200 mb-4">
                    <p className="text-[11px] text-zinc-700 leading-tight">
                      <strong className="text-zinc-900 font-bold">مثالي لـ: </strong>
                      {pkg.idealFor}
                    </p>
                  </div>

                  {/* 3D Visual Tag */}
                  {pkg.includes3D ? (
                    <div className="mb-4 p-2.5 rounded-xl bg-amber-50 border border-amber-200 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                      <span className="text-[11px] font-bold text-amber-900">
                        معاينة ثلاثية الأبعاد (3D/360°) مجاناً
                      </span>
                    </div>
                  ) : (
                    <div className="mb-4 p-2 rounded-xl bg-zinc-100 border border-zinc-200 flex items-center gap-2 text-zinc-500">
                      <Info className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                      <span className="text-[10px]">
                        معاينة 3D غير مشمولة في باقات (Basic/Silver)
                      </span>
                    </div>
                  )}

                  {/* Specifications List */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center justify-between text-xs font-bold text-zinc-400 pb-1 border-b border-zinc-100">
                      <span>المواصفات الفنية المعتمدة</span>
                      <span>{pkg.features.length} بنود</span>
                    </div>

                    {pkg.features.map((feat, idx) => (
                      <div key={idx} className="space-y-0.5 text-xs">
                        <div className="flex items-center gap-1.5 font-bold text-zinc-900">
                          <CheckCircle2 className="w-3.5 h-3.5 text-red-600 shrink-0" />
                          <span>{feat.category}:</span>
                        </div>
                        <p className="text-[11px] text-zinc-600 pr-5 leading-relaxed">
                          {feat.details}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Bottom CTA Actions */}
                <div className="space-y-2 pt-4 border-t border-zinc-100">
                  <button
                    onClick={() => onSelectPackageForCalc(pkg.id)}
                    className={`w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl font-bold text-xs shadow-xs transition-all cursor-pointer ${styles.buttonPrimary}`}
                  >
                    <Calculator className="w-3.5 h-3.5" />
                    <span>احسب تكلفة شقتك بـ {pkg.name}</span>
                  </button>

                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(`السلام عليكم شركة الكارما (KEBT)، أرغب في الاستفسار عن تفاصيل ${pkg.name} (${pkg.pricePerMeter} ج/م) ومواعيد المعاينة`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-white hover:bg-zinc-50 text-zinc-900 border border-zinc-200 font-bold text-xs transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                    <span>طلب الباقة عبر واتساب</span>
                  </a>
                </div>

              </div>
            );
          })}
        </div>

        {/* Footnote about customizations */}
        <div className="mt-10 p-4 rounded-2xl bg-white border border-zinc-200 text-center max-w-2xl mx-auto flex items-center justify-center gap-2 shadow-2xs">
          <Info className="w-4 h-4 text-red-600 shrink-0" />
          <p className="text-xs sm:text-sm text-zinc-700 font-medium">
            <strong className="text-zinc-900">ملحوظة هامة: </strong>
            متاح أي تعديل أو إضافات خاصة على الباقة المختارة بمقايسة تفصيلية منفصلة.
          </p>
        </div>

      </div>
    </section>
  );
};
