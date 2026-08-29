import React, { useState } from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { PackageTier } from '../types';
import { Check, FileSpreadsheet, Calculator } from 'lucide-react';

interface PackagesComparisonTableProps {
  onSelectPackageForCalc: (pkgId: PackageTier) => void;
}

export const PackagesComparisonTable: React.FC<PackagesComparisonTableProps> = ({
  onSelectPackageForCalc
}) => {
  const { packagesData } = useSiteData();
  const [selectedMobilePkg, setSelectedMobilePkg] = useState<PackageTier>('gold');

  const categories = [
    { key: 'price', label: 'السعر للمتر المربع' },
    { key: 'سباكة', label: 'أعمال السباكة والتغذية' },
    { key: 'كهرباء', label: 'تأسيس الكهرباء والتكييف' },
    { key: 'أرضيات', label: 'الأرضيات والبورسلين' },
    { key: 'أسقف', label: 'الأسقف والجبسون بورد' },
    { key: 'شبابيك', label: 'الشبابيك والواجهات' },
    { key: 'دهانات', label: 'الدهانات والماركات' },
    { key: 'أبواب', label: 'الأبواب المصفحة والداخلية' },
    { key: 'تشطيب كهرباء', label: 'تشطيب المفاتيح والإنارة' },
    { key: 'صحي', label: 'الأطقم والخلاطات والأحواض' },
    { key: 'ديكورات', label: 'اللمسات الديكورية والجدارية' },
    { key: 'guarantee', label: 'الضمان والإشراف الهندسي' }
  ];

  const getCellContent = (pkgId: PackageTier, categoryKey: string) => {
    const pkg = packagesData.find((p) => p.id === pkgId);
    if (!pkg) return '-';

    if (categoryKey === 'price') {
      return (
        <div className="font-black font-mono text-slate-900 text-base">
          {pkg.pricePerMeter.toLocaleString('ar-EG')} ج.م / م²
        </div>
      );
    }

    if (categoryKey === 'guarantee') {
      return (
        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
          <Check className="w-3.5 h-3.5 text-emerald-600" /> ضمان 3 سنوات على الأعمال المنفذة
        </span>
      );
    }

    const feature = pkg.features.find((f) => f.category === categoryKey);
    return feature ? feature.details : '-';
  };

  return (
    <section id="comparison-table" className="py-20 sm:py-24 relative bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-900 text-xs font-bold uppercase tracking-wider">
            <FileSpreadsheet className="w-3.5 h-3.5 text-red-600" />
            <span>مقارنة المواصفات الفنية الشاملة</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            جدول المقارنة التفصيلي <span className="text-red-600">بين باقات التشطيب</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            اطلع على الفروق والمواصفات الفنية الدقيقة لكل بند من بنود التشطيب لمساعدتك في اتخاذ القرار الأمثل.
          </p>
        </div>

        {/* Mobile View Selector */}
        <div className="lg:hidden mb-6">
          <div className="flex rounded-xl bg-slate-100 p-1 border border-slate-200">
            {packagesData.map((pkg) => (
              <button
                key={pkg.id}
                onClick={() => setSelectedMobilePkg(pkg.id)}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  selectedMobilePkg === pkg.id
                    ? 'bg-red-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {pkg.name}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile View Card */}
        <div className="lg:hidden bg-slate-50 rounded-2xl p-6 border border-slate-200 space-y-4 shadow-2xs">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div>
              <h3 className="font-black text-lg text-slate-900">
                {packagesData.find((p) => p.id === selectedMobilePkg)?.name}
              </h3>
              <p className="text-xs text-slate-500 font-mono">
                {packagesData.find((p) => p.id === selectedMobilePkg)?.englishName}
              </p>
            </div>
            <span className="text-xl font-black font-mono text-red-600">
              {packagesData.find((p) => p.id === selectedMobilePkg)?.pricePerMeter.toLocaleString('ar-EG')} ج.م/م²
            </span>
          </div>

          <div className="space-y-3">
            {categories.slice(1).map((cat) => (
              <div key={cat.key} className="space-y-1 text-xs">
                <span className="font-bold text-slate-900 block">{cat.label}:</span>
                <div className="text-slate-600 pr-2 leading-relaxed font-medium">
                  {getCellContent(selectedMobilePkg, cat.key)}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => onSelectPackageForCalc(selectedMobilePkg)}
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-red-600 text-white font-bold text-xs shadow-xs hover:bg-red-700 transition-colors cursor-pointer"
          >
            <Calculator className="w-4 h-4 text-white" />
            <span>احسب تكلفة وحدتك بهذه الباقة</span>
          </button>
        </div>

        {/* Desktop Comparison Table */}
        <div className="hidden lg:block overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-2xs">
          <table className="w-full text-right border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-100">
                <th className="p-4 text-xs font-black uppercase tracking-wider text-slate-900 w-1/5">
                  البند والمواصفة الفنية
                </th>
                {packagesData.map((pkg) => (
                  <th
                    key={pkg.id}
                    className={`p-4 text-center w-1/5 transition-colors ${
                      pkg.highlighted ? 'bg-red-50/70 border-x border-red-200' : ''
                    }`}
                  >
                    <div className="space-y-1">
                      {pkg.badge && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-red-600 text-white inline-block mb-1">
                          {pkg.badge}
                        </span>
                      )}
                      <h4 className="font-black text-base text-slate-900">{pkg.name}</h4>
                      <p className="text-[11px] text-slate-500 font-mono">{pkg.englishName}</p>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {categories.map((cat, idx) => (
                <tr
                  key={cat.key}
                  className={`hover:bg-slate-50/80 transition-colors ${
                    idx % 2 === 0 ? 'bg-slate-50/40' : 'bg-white'
                  }`}
                >
                  <td className="p-3.5 font-bold text-xs text-slate-900 bg-slate-100/50 border-l border-slate-200">
                    {cat.label}
                  </td>
                  {packagesData.map((pkg) => (
                    <td
                      key={pkg.id}
                      className={`p-3.5 text-xs text-slate-600 leading-relaxed text-center font-medium ${
                        pkg.highlighted ? 'bg-red-50/30 border-x border-red-100 text-slate-900' : ''
                      }`}
                    >
                      {getCellContent(pkg.id, cat.key)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-slate-200 bg-slate-100">
                <td className="p-4 font-black text-xs text-slate-900">
                  الحاسبة التقديرية
                </td>
                {packagesData.map((pkg) => (
                  <td
                    key={pkg.id}
                    className={`p-4 text-center ${
                      pkg.highlighted ? 'bg-red-50/70 border-x border-red-200' : ''
                    }`}
                  >
                    <button
                      onClick={() => onSelectPackageForCalc(pkg.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-2xs ${
                        pkg.highlighted
                          ? 'bg-red-600 hover:bg-red-700 text-white'
                          : 'bg-slate-900 hover:bg-slate-800 text-white'
                      }`}
                    >
                      <Calculator className="w-3.5 h-3.5" />
                      <span>اختيار وحساب</span>
                    </button>
                  </td>
                ))}
              </tr>
            </tfoot>
          </table>
        </div>

      </div>
    </section>
  );
};
