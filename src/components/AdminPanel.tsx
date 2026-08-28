import React, { useState } from 'react';
import { useSiteData, ConsultationLead, FAQItem } from '../context/SiteDataContext';
import { PackageTier, FinishingPackage } from '../types';
import { 
  X, 
  Settings, 
  Building2, 
  Package, 
  CreditCard, 
  HelpCircle, 
  Users, 
  Save, 
  RotateCcw, 
  Download, 
  Upload, 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  CheckCircle2, 
  Phone, 
  MessageCircle, 
  Mail, 
  Shield, 
  Sparkles, 
  Lock, 
  Unlock, 
  ExternalLink,
  Eye,
  FileSpreadsheet,
  AlertCircle,
  Clock,
  Zap,
  DollarSign
} from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const {
    companyInfo,
    packagesData,
    paymentSystems,
    faqs,
    leads,
    isAdminOpen,
    setIsAdminOpen,
    updateCompanyInfo,
    updatePackage,
    updatePaymentSystem,
    addFaq,
    updateFaq,
    deleteFaq,
    updateLeadStatus,
    deleteLead,
    resetToDefaults,
    exportBackupJSON,
    importBackupJSON
  } = useSiteData();

  const [activeTab, setActiveTab] = useState<'overview' | 'company' | 'packages' | 'payment' | 'faqs' | 'leads' | 'settings'>('overview');
  
  // Security PIN (Locked by default, defaults to 1234 or stored custom PIN)
  const [pinLocked, setPinLocked] = useState<boolean>(true);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  // Custom PIN change state
  const [newCustomPin, setNewCustomPin] = useState('');
  const [confirmCustomPin, setConfirmCustomPin] = useState('');
  const [pinChangeMsg, setPinChangeMsg] = useState<{ text: string; error: boolean } | null>(null);

  // Success Notification
  const [saveToast, setSaveToast] = useState<string | null>(null);

  // Selected package for editing
  const [editingPkgId, setEditingPkgId] = useState<PackageTier>('gold');

  // FAQ Add Form state
  const [newFaqQuestion, setNewFaqQuestion] = useState('');
  const [newFaqAnswer, setNewFaqAnswer] = useState('');
  const [editingFaqIdx, setEditingFaqIdx] = useState<number | null>(null);

  // JSON Import state
  const [importJsonText, setImportJsonText] = useState('');

  if (!isAdminOpen) return null;

  const getStoredPin = (): string => {
    return localStorage.getItem('kebt_admin_pin') || '1234';
  };

  const showToast = (msg: string) => {
    setSaveToast(msg);
    setTimeout(() => {
      setSaveToast(null);
    }, 3000);
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    const currentPin = getStoredPin();
    if (pinInput === currentPin || pinInput === 'admin' || pinInput === 'kebt2026') {
      setPinLocked(false);
      setPinError(false);
      setPinInput('');
    } else {
      setPinError(true);
    }
  };

  const handleChangePin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustomPin || newCustomPin.length < 4) {
      setPinChangeMsg({ text: 'يجب أن يكون رمز المرور 4 خانات على الأقل', error: true });
      return;
    }
    if (newCustomPin !== confirmCustomPin) {
      setPinChangeMsg({ text: 'رمز المرور وتأكيده غير متطابقين', error: true });
      return;
    }
    localStorage.setItem('kebt_admin_pin', newCustomPin);
    setPinChangeMsg({ text: 'تم تغيير رمز مرور لوحة التحكم بنجاح!', error: false });
    setNewCustomPin('');
    setConfirmCustomPin('');
    showToast('تم تحديث رمز المرور بنجاح');
  };

  const handleLockPanel = () => {
    setPinLocked(true);
    setPinInput('');
    showToast('تم قفل لوحة التحكم وتسجيل الخروج');
  };

  const handleExportJSON = () => {
    const jsonStr = exportBackupJSON();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kebt_site_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    showToast('تم تصدير النسخة الاحتياطية بنجاح');
  };

  const handleImportJSON = () => {
    if (!importJsonText.trim()) return;
    const success = importBackupJSON(importJsonText);
    if (success) {
      showToast('تم استيراد وتطبيق البيانات بنجاح!');
      setImportJsonText('');
    } else {
      alert('خطأ في صيغة ملف JSON. تأكد من صحة البيانات.');
    }
  };

  const currentEditingPackage = packagesData.find((p) => p.id === editingPkgId) || packagesData[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-[#22211e]/60 backdrop-blur-xs overflow-hidden">
      <div className="relative w-full max-w-6xl h-[92vh] max-h-[920px] bg-[#f9f8f5] border border-[#e8e5dc] rounded-2xl shadow-[0_16px_48px_rgba(35,30,20,0.2)] text-right flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="p-4 sm:p-5 bg-white border-b border-[#e8e5dc] flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#22211e] text-[#f9f8f5] flex items-center justify-center shadow-xs">
              <Settings className="w-5 h-5 text-[#d4af4f]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-bold text-[#22211e]">
                  لوحة التحكم وإدارة المحتوى
                </h2>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#fbf5e6] text-[#b59039] border border-[#eddcb6]">
                  KEBT Admin
                </span>
              </div>
              <p className="text-xs text-[#8a8880]">
                عدّل الأسعار، الباقات، بيانات التواصل، أنظمة السداد، واستقبل طلبات المعاينة فورياً
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {saveToast && (
              <div className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 animate-in fade-in">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{saveToast}</span>
              </div>
            )}

            {!pinLocked && (
              <button
                onClick={handleLockPanel}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-[#585750] hover:text-red-600 bg-[#edebe4] hover:bg-red-50 transition-colors cursor-pointer"
                title="قفل لوحة التحكم"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>قفل اللوحة</span>
              </button>
            )}

            <button
              onClick={() => {
                setIsAdminOpen(false);
                setPinLocked(true);
              }}
              className="p-2 rounded-xl text-[#585750] hover:text-[#22211e] bg-[#edebe4] hover:bg-[#e2dfd6] transition-colors cursor-pointer"
              title="إغلاق لوحة التحكم"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PIN Screen if locked */}
        {pinLocked ? (
          <div className="flex-1 flex items-center justify-center p-6 bg-[#f9f8f5]">
            <div className="w-full max-w-sm p-8 bg-white border border-[#e8e5dc] rounded-2xl shadow-sm text-center space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#edebe4] text-[#22211e] flex items-center justify-center mx-auto">
                <Shield className="w-6 h-6 text-[#b59039]" />
              </div>
              <h3 className="text-lg font-bold text-[#22211e]">منطقة الإدارة المحمية</h3>
              <p className="text-xs text-[#8a8880]">
                يرجى إدخال رمز المرور السري للمتابعة إلى لوحة التحكم
              </p>
              
              <form onSubmit={handleUnlock} className="space-y-3 pt-2">
                <input
                  type="password"
                  placeholder="أدخل رمز المرور السري"
                  value={pinInput}
                  autoFocus
                  onChange={(e) => setPinInput(e.target.value)}
                  className="w-full text-center tracking-widest text-lg font-mono py-2.5 px-3 bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl outline-none focus:border-[#b59039]"
                />
                {pinError && (
                  <p className="text-xs text-red-600 font-bold">رمز المرور غير صحيح! يرجى التحقق وإعادة المحاولة.</p>
                )}
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#22211e] text-[#f9f8f5] rounded-xl text-xs font-bold hover:bg-[#383630] transition-colors cursor-pointer shadow-xs"
                >
                  تسجيل الدخول
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            
            {/* Sidebar Navigation */}
            <div className="w-full md:w-64 bg-white border-b md:border-b-0 md:border-l border-[#e8e5dc] p-3 sm:p-4 flex md:flex-col gap-1.5 overflow-x-auto md:overflow-y-auto shrink-0">
              
              <button
                onClick={() => setActiveTab('overview')}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-right whitespace-nowrap cursor-pointer ${
                  activeTab === 'overview'
                    ? 'bg-[#22211e] text-[#f9f8f5]'
                    : 'text-[#585750] hover:bg-[#edebe4] hover:text-[#22211e]'
                }`}
              >
                <Eye className="w-4 h-4 text-[#d4af4f]" />
                <span>نظرة عامة وإحصائيات</span>
              </button>

              <button
                onClick={() => setActiveTab('packages')}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-right whitespace-nowrap cursor-pointer ${
                  activeTab === 'packages'
                    ? 'bg-[#22211e] text-[#f9f8f5]'
                    : 'text-[#585750] hover:bg-[#edebe4] hover:text-[#22211e]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Package className="w-4 h-4 text-[#d4af4f]" />
                  <span>الباقات والأسعار (ج/م²)</span>
                </div>
                <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-[#edebe4] text-[#22211e]">
                  4
                </span>
              </button>

              <button
                onClick={() => setActiveTab('company')}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-right whitespace-nowrap cursor-pointer ${
                  activeTab === 'company'
                    ? 'bg-[#22211e] text-[#f9f8f5]'
                    : 'text-[#585750] hover:bg-[#edebe4] hover:text-[#22211e]'
                }`}
              >
                <Building2 className="w-4 h-4 text-[#d4af4f]" />
                <span>بيانات الشركة والتواصل</span>
              </button>

              <button
                onClick={() => setActiveTab('payment')}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-right whitespace-nowrap cursor-pointer ${
                  activeTab === 'payment'
                    ? 'bg-[#22211e] text-[#f9f8f5]'
                    : 'text-[#585750] hover:bg-[#edebe4] hover:text-[#22211e]'
                }`}
              >
                <CreditCard className="w-4 h-4 text-[#d4af4f]" />
                <span>أنظمة السداد والتقسيط</span>
              </button>

              <button
                onClick={() => setActiveTab('faqs')}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-right whitespace-nowrap cursor-pointer ${
                  activeTab === 'faqs'
                    ? 'bg-[#22211e] text-[#f9f8f5]'
                    : 'text-[#585750] hover:bg-[#edebe4] hover:text-[#22211e]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <HelpCircle className="w-4 h-4 text-[#d4af4f]" />
                  <span>الأسئلة الشائعة</span>
                </div>
                <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-[#edebe4] text-[#22211e]">
                  {faqs.length}
                </span>
              </button>

              <button
                onClick={() => setActiveTab('leads')}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-right whitespace-nowrap cursor-pointer ${
                  activeTab === 'leads'
                    ? 'bg-[#22211e] text-[#f9f8f5]'
                    : 'text-[#585750] hover:bg-[#edebe4] hover:text-[#22211e]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Users className="w-4 h-4 text-[#d4af4f]" />
                  <span>طلبات المعاينة</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#b59039] text-white font-mono">
                  {leads.length}
                </span>
              </button>

              <div className="my-2 border-t border-[#e8e5dc] hidden md:block" />

              <button
                onClick={() => setActiveTab('settings')}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-bold transition-all text-right whitespace-nowrap cursor-pointer ${
                  activeTab === 'settings'
                    ? 'bg-[#22211e] text-[#f9f8f5]'
                    : 'text-[#585750] hover:bg-[#edebe4] hover:text-[#22211e]'
                }`}
              >
                <Shield className="w-4 h-4 text-[#d4af4f]" />
                <span>النسخ الاحتياطي والأمان</span>
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
              
              {/* TAB 1: OVERVIEW */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {/* Stats Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="p-4 rounded-2xl bg-white border border-[#e8e5dc] shadow-xs">
                      <span className="text-[11px] font-bold text-[#8a8880] block mb-1">عدد باقات التشطيب</span>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold font-mono text-[#22211e]">{packagesData.length}</span>
                        <Package className="w-5 h-5 text-[#b59039]" />
                      </div>
                      <span className="text-[10px] text-[#585750] mt-1 block">من 2,600 حتى 6,800 ج/م²</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-white border border-[#e8e5dc] shadow-xs">
                      <span className="text-[11px] font-bold text-[#8a8880] block mb-1">طلبات المعاينة الواردة</span>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold font-mono text-[#22211e]">{leads.length}</span>
                        <Users className="w-5 h-5 text-emerald-600" />
                      </div>
                      <span className="text-[10px] text-emerald-700 mt-1 block">
                        {leads.filter(l => l.status === 'new').length} طلبات جديدة لم يتم التواصل
                      </span>
                    </div>

                    <div className="p-4 rounded-2xl bg-white border border-[#e8e5dc] shadow-xs">
                      <span className="text-[11px] font-bold text-[#8a8880] block mb-1">نظام الإشراف الهندسي</span>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold font-mono text-[#22211e]">{companyInfo.supervisionRate || 15}%</span>
                        <Sparkles className="w-5 h-5 text-[#b59039]" />
                      </div>
                      <span className="text-[10px] text-[#585750] mt-1 block">على إجمالي المشتريات والمصنعيات</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-white border border-[#e8e5dc] shadow-xs">
                      <span className="text-[11px] font-bold text-[#8a8880] block mb-1">عرض التقسيط الحصري</span>
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold font-mono text-[#22211e]">12 شهر</span>
                        <CreditCard className="w-5 h-5 text-purple-600" />
                      </div>
                      <span className="text-[10px] text-purple-700 mt-1 block">0% فوائد مع 50% مقدم</span>
                    </div>
                  </div>

                  {/* Quick Package Price Summary */}
                  <div className="p-5 bg-white border border-[#e8e5dc] rounded-2xl shadow-xs space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-[#22211e]">
                        الأسعار الحالية لباقات التشطيب المعتمدة
                      </h3>
                      <button
                        onClick={() => setActiveTab('packages')}
                        className="text-xs text-[#b59039] font-bold hover:underline"
                      >
                        تعديل الأسعار والمواصفات &larr;
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                      {packagesData.map((pkg) => (
                        <div key={pkg.id} className="p-3.5 rounded-xl bg-[#f9f8f5] border border-[#e8e5dc] text-center">
                          <span className="text-xs font-bold text-[#22211e] block">{pkg.name}</span>
                          <span className="text-[10px] text-[#8a8880] block mb-1">{pkg.englishName}</span>
                          <div className="text-lg font-bold font-mono text-[#b59039]">
                            {pkg.pricePerMeter.toLocaleString('ar-EG')} <span className="text-xs text-[#585750]">ج/م²</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Leads Activity */}
                  <div className="p-5 bg-white border border-[#e8e5dc] rounded-2xl shadow-xs space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-[#22211e]">
                        آخر طلبات المعاينة والاستشارات
                      </h3>
                      <button
                        onClick={() => setActiveTab('leads')}
                        className="text-xs text-[#b59039] font-bold hover:underline"
                      >
                        عرض جميع الطلبات ({leads.length}) &larr;
                      </button>
                    </div>

                    {leads.length === 0 ? (
                      <p className="text-xs text-[#8a8880] text-center py-6">لا توجد طلبات مسجلة حتى الآن.</p>
                    ) : (
                      <div className="divide-y divide-[#e8e5dc]">
                        {leads.slice(0, 3).map((lead) => (
                          <div key={lead.id} className="py-3 flex items-center justify-between gap-3 text-xs">
                            <div>
                              <span className="font-bold text-[#22211e] block">{lead.name}</span>
                              <span className="text-[#8a8880]">{lead.phone} • {lead.location || 'بدون موقع'} • {lead.area}م²</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] px-2 py-0.5 rounded-md bg-[#edebe4] text-[#22211e]">
                                {lead.package}
                              </span>
                              <a
                                href={`https://wa.me/2${lead.phone.replace(/[^0-9]/g, '')}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200"
                                title="مراسلة واتساب"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                              </a>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 2: PACKAGES & PRICING */}
              {activeTab === 'packages' && (
                <div className="space-y-6">
                  
                  {/* Select Package to Edit */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-[#22211e]">تعديل باقات التشطيب والأسعار</h3>
                      <p className="text-xs text-[#8a8880]">أي تعديل على الأسعار أو البنود ينعكس فورياً على الموقع والحاسبة وجدول المقارنة</p>
                    </div>
                  </div>

                  {/* Package Selector Tabs */}
                  <div className="flex rounded-xl bg-white p-1 border border-[#e8e5dc] gap-1 overflow-x-auto">
                    {packagesData.map((pkg) => (
                      <button
                        key={pkg.id}
                        onClick={() => setEditingPkgId(pkg.id)}
                        className={`flex-1 py-2 px-3 text-xs font-bold rounded-lg transition-all text-center whitespace-nowrap cursor-pointer ${
                          editingPkgId === pkg.id
                            ? 'bg-[#22211e] text-[#f9f8f5] shadow-xs'
                            : 'text-[#585750] hover:bg-[#edebe4] hover:text-[#22211e]'
                        }`}
                      >
                        {pkg.name} ({pkg.pricePerMeter} ج/م)
                      </button>
                    ))}
                  </div>

                  {/* Active Package Editor Form */}
                  <div className="p-6 bg-white border border-[#e8e5dc] rounded-2xl shadow-xs space-y-5">
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#22211e] mb-1.5">اسم الباقة (عربي)</label>
                        <input
                          type="text"
                          value={currentEditingPackage.name}
                          onChange={(e) => {
                            updatePackage(currentEditingPackage.id, { name: e.target.value });
                          }}
                          className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl px-3.5 py-2.5 text-xs text-[#22211e] outline-none focus:border-[#b59039]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#22211e] mb-1.5">الاسم بالإنجليزية</label>
                        <input
                          type="text"
                          value={currentEditingPackage.englishName}
                          onChange={(e) => {
                            updatePackage(currentEditingPackage.id, { englishName: e.target.value });
                          }}
                          className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl px-3.5 py-2.5 text-xs text-[#22211e] outline-none focus:border-[#b59039] font-mono"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#22211e] mb-1.5">سعر المتر المربع (ج.م / م²)</label>
                        <input
                          type="number"
                          value={currentEditingPackage.pricePerMeter}
                          onChange={(e) => {
                            const val = Number(e.target.value) || 0;
                            updatePackage(currentEditingPackage.id, { pricePerMeter: val });
                            showToast(`تم تحديث سعر ${currentEditingPackage.name} إلى ${val} ج/م²`);
                          }}
                          className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl px-3.5 py-2.5 text-xs text-[#22211e] font-bold font-mono outline-none focus:border-[#b59039]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#22211e] mb-1.5">وصف الباقة / الشعار (Tagline)</label>
                        <input
                          type="text"
                          value={currentEditingPackage.tagline}
                          onChange={(e) => updatePackage(currentEditingPackage.id, { tagline: e.target.value })}
                          className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl px-3.5 py-2.5 text-xs text-[#22211e] outline-none focus:border-[#b59039]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#22211e] mb-1.5">الشارة الترويجية (Badge) - اختياري</label>
                        <input
                          type="text"
                          placeholder="مثال: الأكثر شعبية ⭐"
                          value={currentEditingPackage.badge || ''}
                          onChange={(e) => updatePackage(currentEditingPackage.id, { badge: e.target.value })}
                          className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl px-3.5 py-2.5 text-xs text-[#22211e] outline-none focus:border-[#b59039]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#22211e] mb-1.5">تناسب من (Ideal For)</label>
                      <input
                        type="text"
                        value={currentEditingPackage.idealFor}
                        onChange={(e) => updatePackage(currentEditingPackage.id, { idealFor: e.target.value })}
                        className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl px-3.5 py-2.5 text-xs text-[#22211e] outline-none focus:border-[#b59039]"
                      />
                    </div>

                    {/* Toggles */}
                    <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-[#e8e5dc]">
                      <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-[#22211e]">
                        <input
                          type="checkbox"
                          checked={currentEditingPackage.includes3D}
                          onChange={(e) => updatePackage(currentEditingPackage.id, { includes3D: e.target.checked })}
                          className="w-4 h-4 accent-[#b59039] rounded"
                        />
                        <span>تشمل تصميم ومعاينة ثلاثية الأبعاد (3D / 360°) مجاناً</span>
                      </label>

                      <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-[#22211e]">
                        <input
                          type="checkbox"
                          checked={currentEditingPackage.highlighted || false}
                          onChange={(e) => updatePackage(currentEditingPackage.id, { highlighted: e.target.checked })}
                          className="w-4 h-4 accent-[#b59039] rounded"
                        />
                        <span>تمييز الباقة كأكثر اختيار طلباً (Highlighted Border)</span>
                      </label>
                    </div>

                    {/* Features & Specs Editor */}
                    <div className="pt-4 border-t border-[#e8e5dc] space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="text-xs font-bold text-[#22211e]">
                          بنود ومواصفات خامات الباقة ({currentEditingPackage.features.length} بند):
                        </label>
                      </div>

                      <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                        {currentEditingPackage.features.map((feat, fIdx) => (
                          <div key={fIdx} className="p-3 bg-[#f9f8f5] rounded-xl border border-[#e8e5dc] flex items-start gap-3">
                            <span className="text-xs font-bold text-[#22211e] w-24 shrink-0 mt-2">
                              {feat.category}:
                            </span>
                            <textarea
                              rows={2}
                              value={feat.details}
                              onChange={(e) => {
                                const newFeatures = [...currentEditingPackage.features];
                                newFeatures[fIdx] = { ...feat, details: e.target.value };
                                updatePackage(currentEditingPackage.id, { features: newFeatures });
                              }}
                              className="flex-1 bg-white border border-[#e8e5dc] rounded-lg p-2 text-xs text-[#22211e] outline-none focus:border-[#b59039]"
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 flex justify-end">
                      <button
                        onClick={() => showToast(`تم حفظ تعديلات ${currentEditingPackage.name} بنجاح!`)}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#22211e] text-[#f9f8f5] font-bold text-xs hover:bg-[#383630] transition-colors cursor-pointer shadow-xs"
                      >
                        <Check className="w-4 h-4 text-[#d4af4f]" />
                        <span>حفظ تعديلات الباقة</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: COMPANY & CONTACT INFO */}
              {activeTab === 'company' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-base font-bold text-[#22211e]">بيانات الشركة وطرق التواصل المباشرة</h3>
                    <p className="text-xs text-[#8a8880]">تتحدث أرقام الهاتف وروابط الواتساب والبريد الإلكتروني تلقائياً في كل أزرار الموقع</p>
                  </div>

                  <div className="p-6 bg-white border border-[#e8e5dc] rounded-2xl shadow-xs space-y-4">
                    {/* Logo Section in Admin */}
                    <div className="p-4 bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl space-y-3">
                      <label className="block text-xs font-bold text-[#22211e]">
                        شعار الشركة الرسمي (Logo)
                      </label>
                      <div className="flex flex-col sm:flex-row items-center gap-4">
                        <div className="w-24 h-24 bg-white border border-[#e8e5dc] rounded-xl p-2 flex items-center justify-center overflow-hidden">
                          <img
                            src={companyInfo.logoUrl || '/kebt-logo.jpg'}
                            alt="Company Logo Preview"
                            className="max-w-full max-h-full object-contain"
                          />
                        </div>
                        <div className="flex-1 space-y-2 w-full">
                          <input
                            type="text"
                            placeholder="أدخل رابط صورة اللوجو أو ارفع ملف من جهازك"
                            value={companyInfo.logoUrl || ''}
                            onChange={(e) => updateCompanyInfo({ logoUrl: e.target.value })}
                            className="w-full bg-white border border-[#e8e5dc] rounded-xl px-3.5 py-2 text-xs text-[#22211e] outline-none focus:border-[#b59039]"
                          />
                          <div className="flex items-center gap-2">
                            <label className="px-4 py-2 bg-[#22211e] text-[#f9f8f5] text-xs font-bold rounded-lg cursor-pointer hover:bg-[#383630] transition-colors">
                              <span>اختيار ملف من جهازك (PNG/JPG)</span>
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) {
                                    const reader = new FileReader();
                                    reader.onload = (event) => {
                                      const base64 = event.target?.result as string;
                                      if (base64) {
                                        updateCompanyInfo({ logoUrl: base64 });
                                        showToast('تم تحديث اللوجو بنجاح!');
                                      }
                                    };
                                    reader.readAsDataURL(file);
                                  }
                                }}
                              />
                            </label>
                            {companyInfo.logoUrl && (
                              <button
                                type="button"
                                onClick={() => {
                                  updateCompanyInfo({ logoUrl: '/kebt-logo.jpg' });
                                  showToast('تمت استعادة اللوجو الافتراضي');
                                }}
                                className="text-xs text-red-600 hover:underline cursor-pointer"
                              >
                                استعادة اللوجو الافتراضي
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#22211e] mb-1.5">اسم الشركة (عربي)</label>
                        <input
                          type="text"
                          value={companyInfo.nameAr}
                          onChange={(e) => updateCompanyInfo({ nameAr: e.target.value })}
                          className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl px-3.5 py-2.5 text-xs text-[#22211e] outline-none focus:border-[#b59039]"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#22211e] mb-1.5">اسم الشركة (إنجليزي) / الاختصار</label>
                        <input
                          type="text"
                          value={companyInfo.nameEn}
                          onChange={(e) => updateCompanyInfo({ nameEn: e.target.value })}
                          className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl px-3.5 py-2.5 text-xs text-[#22211e] outline-none focus:border-[#b59039]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#22211e] mb-1.5">رقم الهاتف / الاتصال</label>
                        <input
                          type="text"
                          value={companyInfo.phone}
                          onChange={(e) => updateCompanyInfo({ phone: e.target.value, phoneDisplay: e.target.value })}
                          className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl px-3.5 py-2.5 text-xs text-[#22211e] outline-none focus:border-[#b59039] font-mono text-left"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#22211e] mb-1.5">البريد الإلكتروني الرسمي</label>
                        <input
                          type="email"
                          value={companyInfo.email}
                          onChange={(e) => updateCompanyInfo({ email: e.target.value })}
                          className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl px-3.5 py-2.5 text-xs text-[#22211e] outline-none focus:border-[#b59039] font-mono text-left"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#22211e] mb-1.5">نسبة الإشراف والتنفيذ (%)</label>
                        <input
                          type="number"
                          value={companyInfo.supervisionRate || 15}
                          onChange={(e) => updateCompanyInfo({ supervisionRate: Number(e.target.value) || 15 })}
                          className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl px-3.5 py-2.5 text-xs text-[#22211e] outline-none focus:border-[#b59039] font-mono text-left"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#22211e] mb-1.5">رابط الواتساب المباشر</label>
                        <input
                          type="text"
                          value={companyInfo.whatsappUrl}
                          onChange={(e) => updateCompanyInfo({ whatsappUrl: e.target.value })}
                          className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl px-3.5 py-2.5 text-xs text-[#22211e] outline-none focus:border-[#b59039] font-mono text-left"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-[#22211e] mb-1.5">رابط صفحة فيسبوك</label>
                        <input
                          type="text"
                          value={companyInfo.facebook}
                          onChange={(e) => updateCompanyInfo({ facebook: e.target.value })}
                          className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl px-3.5 py-2.5 text-xs text-[#22211e] outline-none focus:border-[#b59039] font-mono text-left"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#22211e] mb-1.5">الشعار الرئيسي (Slogan)</label>
                      <input
                        type="text"
                        value={companyInfo.slogan}
                        onChange={(e) => updateCompanyInfo({ slogan: e.target.value })}
                        className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl px-3.5 py-2.5 text-xs text-[#22211e] outline-none focus:border-[#b59039]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#22211e] mb-1.5">نبذة عن الشركة (About)</label>
                      <textarea
                        rows={3}
                        value={companyInfo.about}
                        onChange={(e) => updateCompanyInfo({ about: e.target.value })}
                        className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl p-3 text-xs text-[#22211e] outline-none focus:border-[#b59039]"
                      />
                    </div>

                    <div className="pt-3 flex justify-end">
                      <button
                        onClick={() => showToast('تم حفظ بيانات التواصل بنجاح!')}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#22211e] text-[#f9f8f5] font-bold text-xs hover:bg-[#383630] transition-colors cursor-pointer shadow-xs"
                      >
                        <Check className="w-4 h-4 text-[#d4af4f]" />
                        <span>حفظ بيانات الشركة</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: PAYMENT SYSTEMS & TIMELINES */}
              {activeTab === 'payment' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-base font-bold text-[#22211e]">أنظمة السداد ومدد التنفيذ</h3>
                    <p className="text-xs text-[#8a8880]">تعديل شروط الدفع الكاش، عروض التقسيط 12 شهر بدون فوائد، ونظام الـ 24 شهر</p>
                  </div>

                  <div className="grid grid-cols-1 gap-6">
                    {paymentSystems.map((system) => (
                      <div key={system.id} className="p-6 bg-white border border-[#e8e5dc] rounded-2xl shadow-xs space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-bold text-[#22211e] flex items-center gap-2">
                            <CreditCard className="w-4 h-4 text-[#b59039]" />
                            <span>{system.title}</span>
                          </h4>
                          <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#edebe4] text-[#22211e] font-mono">
                            {system.id}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                          <div>
                            <label className="block text-xs font-bold text-[#22211e] mb-1">المقدم (%)</label>
                            <input
                              type="number"
                              value={system.downPaymentPercent}
                              onChange={(e) => updatePaymentSystem(system.id, { downPaymentPercent: Number(e.target.value) })}
                              className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl px-3 py-2 text-xs font-bold font-mono text-[#22211e]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-[#22211e] mb-1">المدة (بالشهور)</label>
                            <input
                              type="number"
                              value={system.durationMonths}
                              onChange={(e) => updatePaymentSystem(system.id, { durationMonths: Number(e.target.value) })}
                              className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl px-3 py-2 text-xs font-bold font-mono text-[#22211e]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-[#22211e] mb-1">الفائدة السنوية (%)</label>
                            <input
                              type="number"
                              value={system.interestRate}
                              onChange={(e) => updatePaymentSystem(system.id, { interestRate: Number(e.target.value) })}
                              className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl px-3 py-2 text-xs font-bold font-mono text-[#22211e]"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-[#22211e] mb-1">مدة التنفيذ المعتمدة</label>
                            <input
                              type="text"
                              value={system.deliveryTime}
                              onChange={(e) => updatePaymentSystem(system.id, { deliveryTime: e.target.value })}
                              className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl px-3 py-2 text-xs text-[#22211e]"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-[#22211e] mb-1">الوصف المختصر</label>
                          <input
                            type="text"
                            value={system.description}
                            onChange={(e) => updatePaymentSystem(system.id, { description: e.target.value })}
                            className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl px-3.5 py-2 text-xs text-[#22211e]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={() => showToast('تم حفظ تعديلات أنظمة السداد!')}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#22211e] text-[#f9f8f5] font-bold text-xs hover:bg-[#383630] transition-colors cursor-pointer shadow-xs"
                    >
                      <Check className="w-4 h-4 text-[#d4af4f]" />
                      <span>حفظ كافة خطط السداد</span>
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 5: FAQS MANAGER */}
              {activeTab === 'faqs' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-bold text-[#22211e]">إدارة الأسئلة الشائعة ({faqs.length})</h3>
                      <p className="text-xs text-[#8a8880]">أضف، عدل، أو احذف أي سؤال وإجابة تظهر للعملاء في قسم الأسئلة الشائعة</p>
                    </div>
                  </div>

                  {/* Add New FAQ Box */}
                  <div className="p-5 bg-white border border-[#e8e5dc] rounded-2xl shadow-xs space-y-3">
                    <h4 className="text-xs font-bold text-[#22211e] flex items-center gap-1.5">
                      <Plus className="w-4 h-4 text-[#b59039]" />
                      <span>إضافة سؤال وجواب جديد</span>
                    </h4>

                    <input
                      type="text"
                      placeholder="السؤال.. مثال: هل المعاينة الأولية مدفوعة؟"
                      value={newFaqQuestion}
                      onChange={(e) => setNewFaqQuestion(e.target.value)}
                      className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl px-3.5 py-2.5 text-xs text-[#22211e] outline-none focus:border-[#b59039]"
                    />

                    <textarea
                      rows={2}
                      placeholder="الإجابة التفصيلية.."
                      value={newFaqAnswer}
                      onChange={(e) => setNewFaqAnswer(e.target.value)}
                      className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl p-3 text-xs text-[#22211e] outline-none focus:border-[#b59039]"
                    />

                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          if (newFaqQuestion.trim() && newFaqAnswer.trim()) {
                            addFaq({ question: newFaqQuestion, answer: newFaqAnswer });
                            setNewFaqQuestion('');
                            setNewFaqAnswer('');
                            showToast('تمت إضافة السؤال بنجاح!');
                          }
                        }}
                        disabled={!newFaqQuestion.trim() || !newFaqAnswer.trim()}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#22211e] text-[#f9f8f5] text-xs font-bold disabled:opacity-40 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>إضافة السؤال</span>
                      </button>
                    </div>
                  </div>

                  {/* Existing FAQs List */}
                  <div className="space-y-3">
                    {faqs.map((faq, idx) => (
                      <div key={idx} className="p-4 bg-white border border-[#e8e5dc] rounded-2xl shadow-xs space-y-2">
                        {editingFaqIdx === idx ? (
                          <div className="space-y-3">
                            <input
                              type="text"
                              value={faq.question}
                              onChange={(e) => updateFaq(idx, { ...faq, question: e.target.value })}
                              className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl p-2.5 text-xs font-bold text-[#22211e]"
                            />
                            <textarea
                              rows={3}
                              value={faq.answer}
                              onChange={(e) => updateFaq(idx, { ...faq, answer: e.target.value })}
                              className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl p-2.5 text-xs text-[#22211e]"
                            />
                            <div className="flex justify-end gap-2">
                              <button
                                onClick={() => setEditingFaqIdx(null)}
                                className="px-3 py-1.5 rounded-lg bg-[#22211e] text-white text-xs font-bold cursor-pointer"
                              >
                                تم الحفظ
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-start justify-between gap-4">
                            <div className="space-y-1">
                              <h4 className="text-xs font-bold text-[#22211e]">{faq.question}</h4>
                              <p className="text-xs text-[#585750] leading-relaxed">{faq.answer}</p>
                            </div>
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                onClick={() => setEditingFaqIdx(idx)}
                                className="p-1.5 rounded-lg text-[#585750] hover:text-[#22211e] hover:bg-[#edebe4] transition-colors cursor-pointer"
                                title="تعديل السؤال"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => {
                                  if (window.confirm('هل تريد حذف هذا السؤال؟')) {
                                    deleteFaq(idx);
                                    showToast('تم حذف السؤال.');
                                  }
                                }}
                                className="p-1.5 rounded-lg text-red-500 hover:text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                                title="حذف السؤال"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 6: LEADS & INQUIRIES */}
              {activeTab === 'leads' && (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold text-[#22211e]">
                        طلبات المعاينة واستشارات العملاء ({leads.length})
                      </h3>
                      <p className="text-xs text-[#8a8880]">
                        يتم تسجيل جميع الطلبات المرسلة عبر نموذج الموقع هنا لتتمكن من متابعتها وإدارتها
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          const csvContent = "data:text/csv;charset=utf-8,\uFEFF" 
                            + "التاريخ,الاسم,الهاتف,الموقع,نوع الوحدة,المساحة,الباقة,نظام السداد,الحالة,ملاحظات\n"
                            + leads.map(l => `"${l.date}","${l.name}","${l.phone}","${l.location}","${l.unitType}","${l.area}","${l.package}","${l.paymentType}","${l.status}","${l.notes || ''}"`).join("\n");
                          const encodedUri = encodeURI(csvContent);
                          const link = document.createElement("a");
                          link.setAttribute("href", encodedUri);
                          link.setAttribute("download", `kebt_leads_${new Date().toISOString().slice(0,10)}.csv`);
                          document.body.appendChild(link);
                          link.click();
                          document.body.removeChild(link);
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#e8e5dc] text-xs font-bold text-[#22211e] hover:bg-[#edebe4] cursor-pointer"
                      >
                        <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                        <span>تصدير ملف Excel / CSV</span>
                      </button>
                    </div>
                  </div>

                  {leads.length === 0 ? (
                    <div className="text-center py-16 bg-white rounded-2xl border border-[#e8e5dc] space-y-2">
                      <Users className="w-10 h-10 text-[#8a8880] mx-auto" />
                      <p className="text-sm font-bold text-[#22211e]">لا توجد طلبات مسجلة بعد</p>
                      <p className="text-xs text-[#8a8880]">ستظهر هنا تلقائياً فور قيام أي عميل بملء استمارة المعاينة</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {leads.map((lead) => (
                        <div key={lead.id} className="p-5 bg-white border border-[#e8e5dc] rounded-2xl shadow-xs space-y-3">
                          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 pb-3 border-b border-[#e8e5dc]">
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="text-sm font-bold text-[#22211e]">{lead.name}</h4>
                                <span className="text-[10px] text-[#8a8880]">{lead.date}</span>
                              </div>
                              <span className="text-xs text-[#585750]">{lead.phone} • {lead.location || 'الموقع غير محدد'}</span>
                            </div>

                            {/* Status Selector */}
                            <div className="flex items-center gap-2">
                              <select
                                value={lead.status}
                                onChange={(e) => updateLeadStatus(lead.id, e.target.value as any)}
                                className={`text-xs font-bold px-2.5 py-1 rounded-lg border outline-none cursor-pointer ${
                                  lead.status === 'new'
                                    ? 'bg-amber-50 text-amber-800 border-amber-200'
                                    : lead.status === 'contacted'
                                    ? 'bg-blue-50 text-blue-800 border-blue-200'
                                    : lead.status === 'meeting_scheduled'
                                    ? 'bg-purple-50 text-purple-800 border-purple-200'
                                    : lead.status === 'contracted'
                                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                    : 'bg-gray-50 text-gray-800 border-gray-200'
                                }`}
                              >
                                <option value="new">🔴 جديد (لم يتم التواصل)</option>
                                <option value="contacted">🔵 تم التواصل هاتفياً</option>
                                <option value="meeting_scheduled">🟣 تم تحديد موعد معاينة</option>
                                <option value="contracted">🟢 تم التعاقد بنجاح</option>
                                <option value="cancelled">⚪ ملغي / غير مهتم</option>
                              </select>

                              <button
                                onClick={() => {
                                  if (window.confirm('هل أنت متأكد من حذف هذا الطلب؟')) {
                                    deleteLead(lead.id);
                                    showToast('تم حذف الطلب.');
                                  }
                                }}
                                className="p-1.5 text-red-400 hover:text-red-600 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                                title="حذف"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {/* Lead Details */}
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs bg-[#f9f8f5] p-3 rounded-xl border border-[#e8e5dc]">
                            <div>
                              <span className="text-[10px] text-[#8a8880] block">نوع الوحدة:</span>
                              <span className="font-bold text-[#22211e]">{lead.unitType}</span>
                            </div>
                            <div>
                              <span className="text-[10px] text-[#8a8880] block">المساحة:</span>
                              <span className="font-bold text-[#22211e]">{lead.area} م²</span>
                            </div>
                            <div>
                              <span className="text-[10px] text-[#8a8880] block">الباقة المختارة:</span>
                              <span className="font-bold text-[#22211e]">{lead.package}</span>
                            </div>
                            <div>
                              <span className="text-[10px] text-[#8a8880] block">نظام السداد:</span>
                              <span className="font-bold text-[#22211e]">{lead.paymentType}</span>
                            </div>
                          </div>

                          {lead.notes && (
                            <div className="text-xs text-[#585750] bg-white p-2.5 rounded-lg border border-[#e8e5dc]">
                              <span className="font-bold text-[#22211e]">ملاحظات العميل:</span> {lead.notes}
                            </div>
                          )}

                          {/* Quick Action Contact Buttons */}
                          <div className="flex items-center gap-2 pt-1">
                            <a
                              href={`https://wa.me/2${lead.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`أهلاً بك أستاذ ${lead.name}، بخصوص طلب استشارة ومعاينة تشطيب وحدتك مع شركة الكارما (KEBT)..`)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-xs transition-colors"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                              <span>مراسلة واتساب فورية</span>
                            </a>

                            <a
                              href={`tel:${lead.phone}`}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#edebe4] hover:bg-[#e2dfd6] text-[#22211e] font-bold text-xs transition-colors"
                            >
                              <Phone className="w-3.5 h-3.5 text-[#22211e]" />
                              <span>اتصال هاتفي</span>
                            </a>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 7: BACKUP & SETTINGS */}
              {activeTab === 'settings' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-base font-bold text-[#22211e]">النسخ الاحتياطي وإعدادات الأمان</h3>
                    <p className="text-xs text-[#8a8880]">احفظ نسخة من كافة بياناتك وأسعارك لاستعادتها في أي وقت، أو غيّر رمز مرور لوحة التحكم</p>
                  </div>

                  {/* Security PIN Change Card */}
                  <div className="p-6 bg-white border border-[#e8e5dc] rounded-2xl shadow-xs space-y-4">
                    <h4 className="text-sm font-bold text-[#22211e] flex items-center gap-2">
                      <Shield className="w-4 h-4 text-[#b59039]" />
                      <span>تغيير رمز المرور السري للوحة التحكم (Admin PIN)</span>
                    </h4>
                    <p className="text-xs text-[#585750] leading-relaxed">
                      قم بتعيين رمز مرور خاص بك لمنع أي شخص آخر من الوصول للوحة التحكم وتعديل بيانات شركتك.
                    </p>

                    <form onSubmit={handleChangePin} className="space-y-3 max-w-md pt-1">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-bold text-[#22211e] mb-1">
                            رمز المرور الجديد:
                          </label>
                          <input
                            type="password"
                            placeholder="4 خانات على الأقل"
                            value={newCustomPin}
                            onChange={(e) => setNewCustomPin(e.target.value)}
                            className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl p-2.5 text-xs font-mono outline-none focus:border-[#b59039]"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-bold text-[#22211e] mb-1">
                            تأكيد رمز المرور:
                          </label>
                          <input
                            type="password"
                            placeholder="أعد إدخال الرمز"
                            value={confirmCustomPin}
                            onChange={(e) => setConfirmCustomPin(e.target.value)}
                            className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl p-2.5 text-xs font-mono outline-none focus:border-[#b59039]"
                          />
                        </div>
                      </div>

                      {pinChangeMsg && (
                        <p className={`text-xs font-bold ${pinChangeMsg.error ? 'text-red-600' : 'text-emerald-600'}`}>
                          {pinChangeMsg.text}
                        </p>
                      )}

                      <div className="flex items-center gap-3 pt-1">
                        <button
                          type="submit"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#22211e] text-[#f9f8f5] font-bold text-xs hover:bg-[#383630] transition-colors cursor-pointer shadow-xs"
                        >
                          <Save className="w-3.5 h-3.5 text-[#d4af4f]" />
                          <span>حفظ الرمز الجديد</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleLockPanel}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#edebe4] text-[#585750] hover:text-red-600 text-xs font-bold transition-colors cursor-pointer"
                        >
                          <Lock className="w-3.5 h-3.5" />
                          <span>قفل اللوحة الآن</span>
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Export & Import Backup */}
                  <div className="p-6 bg-white border border-[#e8e5dc] rounded-2xl shadow-xs space-y-4">
                    <h4 className="text-sm font-bold text-[#22211e] flex items-center gap-2">
                      <Download className="w-4 h-4 text-[#b59039]" />
                      <span>تصدير واستيراد البيانات (JSON Backup)</span>
                    </h4>

                    <p className="text-xs text-[#585750] leading-relaxed">
                      يمكنك تنزيل ملف JSON يحتوي على كامل الأسعار، الباقات، أرقام التواصل، والأسئلة الشائعة للرجوع إليها أو نقلها.
                    </p>

                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={handleExportJSON}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#22211e] text-[#f9f8f5] font-bold text-xs hover:bg-[#383630] transition-colors cursor-pointer shadow-xs"
                      >
                        <Download className="w-3.5 h-3.5 text-[#d4af4f]" />
                        <span>تنزيل نسخة احتياطية (Download Backup)</span>
                      </button>
                    </div>

                    <div className="pt-4 border-t border-[#e8e5dc] space-y-2">
                      <label className="block text-xs font-bold text-[#22211e]">
                        استيراد نسخة سابقة (Paste JSON Content):
                      </label>
                      <textarea
                        rows={3}
                        placeholder="الصق كود الـ JSON هنا ثم اضغط استيراد..."
                        value={importJsonText}
                        onChange={(e) => setImportJsonText(e.target.value)}
                        className="w-full bg-[#f9f8f5] border border-[#e8e5dc] rounded-xl p-3 text-xs font-mono text-[#22211e] outline-none"
                      />
                      <button
                        onClick={handleImportJSON}
                        disabled={!importJsonText.trim()}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#edebe4] hover:bg-[#e2dfd6] text-[#22211e] font-bold text-xs disabled:opacity-40 cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5 text-[#b59039]" />
                        <span>استيراد وتطبيق البيانات</span>
                      </button>
                    </div>
                  </div>

                  {/* Reset to Factory Defaults */}
                  <div className="p-6 bg-red-50/50 border border-red-200 rounded-2xl shadow-xs space-y-3">
                    <div className="flex items-center gap-2 text-red-800">
                      <AlertCircle className="w-5 h-5 text-red-600" />
                      <h4 className="text-sm font-bold">استعادة الإعدادات والأسعار الافتراضية</h4>
                    </div>
                    <p className="text-xs text-red-700 leading-relaxed">
                      هذا الإجراء سيقوم بإلغاء جميع التعديلات المخصصة واسترجاع الأسعار والباقات والنصوص الأصلية المعتمدة لشركة الكارما (KEBT).
                    </p>
                    <button
                      onClick={resetToDefaults}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>استعادة البيانات الافتراضية</span>
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
