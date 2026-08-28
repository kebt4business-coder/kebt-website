import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  COMPANY_INFO as DEFAULT_COMPANY_INFO, 
  PACKAGES_DATA as DEFAULT_PACKAGES_DATA, 
  PAYMENT_SYSTEMS as DEFAULT_PAYMENT_SYSTEMS, 
  EXECUTION_STEPS as DEFAULT_EXECUTION_STEPS, 
  FAQS as DEFAULT_FAQS 
} from '../data/companyData';
import { FinishingPackage, PaymentSystem, ExecutionStep, PackageTier } from '../types';

export interface CompanyInfoType {
  nameAr: string;
  nameEn: string;
  acronym: string;
  phone: string;
  phoneDisplay: string;
  email: string;
  facebook: string;
  whatsappUrl: string;
  about: string;
  slogan: string;
  supervisionRate?: number;
  logoUrl?: string;
}

export interface FAQItem {
  id?: string;
  question: string;
  answer: string;
}

export interface ConsultationLead {
  id: string;
  date: string;
  name: string;
  phone: string;
  location: string;
  unitType: string;
  area: string | number;
  package: string;
  paymentType: string;
  notes?: string;
  status: 'new' | 'contacted' | 'meeting_scheduled' | 'contracted' | 'cancelled';
}

interface SiteDataContextType {
  companyInfo: CompanyInfoType;
  packagesData: FinishingPackage[];
  paymentSystems: PaymentSystem[];
  executionSteps: ExecutionStep[];
  faqs: FAQItem[];
  leads: ConsultationLead[];
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;
  updateCompanyInfo: (newInfo: Partial<CompanyInfoType>) => void;
  updatePackage: (pkgId: PackageTier, updatedPkg: Partial<FinishingPackage>) => void;
  updatePaymentSystem: (systemId: string, updatedSystem: Partial<PaymentSystem>) => void;
  updateExecutionStep: (stepNumber: string, updatedStep: Partial<ExecutionStep>) => void;
  addFaq: (faq: FAQItem) => void;
  updateFaq: (index: number, updatedFaq: FAQItem) => void;
  deleteFaq: (index: number) => void;
  addLead: (lead: Omit<ConsultationLead, 'id' | 'date' | 'status'>) => void;
  updateLeadStatus: (leadId: string, status: ConsultationLead['status']) => void;
  deleteLead: (leadId: string) => void;
  resetToDefaults: () => void;
  exportBackupJSON: () => string;
  importBackupJSON: (jsonStr: string) => boolean;
}

const STORAGE_KEY_DATA = 'kebt_site_content_v1';
const STORAGE_KEY_LEADS = 'kebt_consultation_leads_v1';

const SiteDataContext = createContext<SiteDataContextType | undefined>(undefined);

export const SiteDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [companyInfo, setCompanyInfo] = useState<CompanyInfoType>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DATA);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.companyInfo) return { ...DEFAULT_COMPANY_INFO, ...parsed.companyInfo };
      }
    } catch {
      // ignore
    }
    return { ...DEFAULT_COMPANY_INFO, supervisionRate: 15 };
  });

  const [packagesData, setPackagesData] = useState<FinishingPackage[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DATA);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.packagesData && Array.isArray(parsed.packagesData)) return parsed.packagesData;
      }
    } catch {
      // ignore
    }
    return DEFAULT_PACKAGES_DATA;
  });

  const [paymentSystems, setPaymentSystems] = useState<PaymentSystem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DATA);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.paymentSystems && Array.isArray(parsed.paymentSystems)) return parsed.paymentSystems;
      }
    } catch {
      // ignore
    }
    return DEFAULT_PAYMENT_SYSTEMS;
  });

  const [executionSteps, setExecutionSteps] = useState<ExecutionStep[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DATA);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.executionSteps && Array.isArray(parsed.executionSteps)) return parsed.executionSteps;
      }
    } catch {
      // ignore
    }
    return DEFAULT_EXECUTION_STEPS;
  });

  const [faqs, setFaqs] = useState<FAQItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DATA);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.faqs && Array.isArray(parsed.faqs)) return parsed.faqs;
      }
    } catch {
      // ignore
    }
    return DEFAULT_FAQS;
  });

  const [leads, setLeads] = useState<ConsultationLead[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LEADS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return [
      {
        id: 'sample-1',
        date: new Date(Date.now() - 1000 * 60 * 60 * 24).toLocaleDateString('ar-EG'),
        name: 'م. أحمد عبد الرحمن',
        phone: '01012345678',
        location: 'التجمع الخامس - حي النرجس',
        unitType: 'شقة سكنية',
        area: 160,
        package: 'باقة جولد (GOLD)',
        paymentType: 'عرض 12 شهر (0% فوائد)',
        notes: 'يرغب في تعديل إضاءة بيت النور والريسبشن',
        status: 'new'
      },
      {
        id: 'sample-2',
        date: new Date(Date.now() - 1000 * 60 * 60 * 48).toLocaleDateString('ar-EG'),
        name: 'د. سارة عادل',
        phone: '01198765432',
        location: 'الشيخ زايد',
        unitType: 'دوبلكس / بنتهاوس',
        area: 240,
        package: 'باقة دايموند (DIAMOND)',
        paymentType: 'تقسيط 24 شهر',
        notes: 'مطلوب معاينة هندسية خلال الأسبوع القادم',
        status: 'contacted'
      }
    ];
  });

  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Sync Content to LocalStorage
  useEffect(() => {
    try {
      const payload = {
        companyInfo,
        packagesData,
        paymentSystems,
        executionSteps,
        faqs,
        lastUpdated: new Date().toISOString()
      };
      localStorage.setItem(STORAGE_KEY_DATA, JSON.stringify(payload));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  }, [companyInfo, packagesData, paymentSystems, executionSteps, faqs]);

  // Sync Leads to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_LEADS, JSON.stringify(leads));
    } catch (e) {
      console.error('Failed to save leads to localStorage', e);
    }
  }, [leads]);

  const updateCompanyInfo = (newInfo: Partial<CompanyInfoType>) => {
    setCompanyInfo((prev) => {
      const updated = { ...prev, ...newInfo };
      // Auto-update whatsapp URL if phone is updated
      if (newInfo.phone && !newInfo.whatsappUrl) {
        const cleanPhone = newInfo.phone.replace(/[^0-9]/g, '');
        const intlPhone = cleanPhone.startsWith('0') ? `2${cleanPhone}` : cleanPhone;
        updated.whatsappUrl = `https://wa.me/${intlPhone}`;
      }
      return updated;
    });
  };

  const updatePackage = (pkgId: PackageTier, updatedPkg: Partial<FinishingPackage>) => {
    setPackagesData((prev) =>
      prev.map((pkg) => (pkg.id === pkgId ? { ...pkg, ...updatedPkg } : pkg))
    );
  };

  const updatePaymentSystem = (systemId: string, updatedSystem: Partial<PaymentSystem>) => {
    setPaymentSystems((prev) =>
      prev.map((sys) => (sys.id === systemId ? { ...sys, ...updatedSystem } : sys))
    );
  };

  const updateExecutionStep = (stepNumber: string, updatedStep: Partial<ExecutionStep>) => {
    setExecutionSteps((prev) =>
      prev.map((st) => (st.number === stepNumber ? { ...st, ...updatedStep } : st))
    );
  };

  const addFaq = (faq: FAQItem) => {
    setFaqs((prev) => [...prev, faq]);
  };

  const updateFaq = (index: number, updatedFaq: FAQItem) => {
    setFaqs((prev) => {
      const next = [...prev];
      next[index] = updatedFaq;
      return next;
    });
  };

  const deleteFaq = (index: number) => {
    setFaqs((prev) => prev.filter((_, i) => i !== index));
  };

  const addLead = (leadData: Omit<ConsultationLead, 'id' | 'date' | 'status'>) => {
    const newLead: ConsultationLead = {
      ...leadData,
      id: `lead-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      date: new Date().toLocaleDateString('ar-EG', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      status: 'new'
    };
    setLeads((prev) => [newLead, ...prev]);
  };

  const updateLeadStatus = (leadId: string, status: ConsultationLead['status']) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, status } : l))
    );
  };

  const deleteLead = (leadId: string) => {
    setLeads((prev) => prev.filter((l) => l.id !== leadId));
  };

  const resetToDefaults = () => {
    if (window.confirm('هل أنت متأكد من استعادة البيانات والأسعار الافتراضية الأصلية للموقع؟ سيتم استبدال أي تعديلات قمت بها.')) {
      setCompanyInfo({ ...DEFAULT_COMPANY_INFO, supervisionRate: 15 });
      setPackagesData(DEFAULT_PACKAGES_DATA);
      setPaymentSystems(DEFAULT_PAYMENT_SYSTEMS);
      setExecutionSteps(DEFAULT_EXECUTION_STEPS);
      setFaqs(DEFAULT_FAQS);
      localStorage.removeItem(STORAGE_KEY_DATA);
    }
  };

  const exportBackupJSON = () => {
    const backup = {
      companyInfo,
      packagesData,
      paymentSystems,
      executionSteps,
      faqs,
      leads,
      exportedAt: new Date().toISOString()
    };
    return JSON.stringify(backup, null, 2);
  };

  const importBackupJSON = (jsonStr: string): boolean => {
    try {
      const data = JSON.parse(jsonStr);
      if (data.companyInfo) setCompanyInfo(data.companyInfo);
      if (data.packagesData && Array.isArray(data.packagesData)) setPackagesData(data.packagesData);
      if (data.paymentSystems && Array.isArray(data.paymentSystems)) setPaymentSystems(data.paymentSystems);
      if (data.executionSteps && Array.isArray(data.executionSteps)) setExecutionSteps(data.executionSteps);
      if (data.faqs && Array.isArray(data.faqs)) setFaqs(data.faqs);
      if (data.leads && Array.isArray(data.leads)) setLeads(data.leads);
      return true;
    } catch (e) {
      console.error('Failed to import backup JSON', e);
      return false;
    }
  };

  return (
    <SiteDataContext.Provider
      value={{
        companyInfo,
        packagesData,
        paymentSystems,
        executionSteps,
        faqs,
        leads,
        isAdminOpen,
        setIsAdminOpen,
        updateCompanyInfo,
        updatePackage,
        updatePaymentSystem,
        updateExecutionStep,
        addFaq,
        updateFaq,
        deleteFaq,
        addLead,
        updateLeadStatus,
        deleteLead,
        resetToDefaults,
        exportBackupJSON,
        importBackupJSON
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
};

export const useSiteData = () => {
  const context = useContext(SiteDataContext);
  if (!context) {
    throw new Error('useSiteData must be used within a SiteDataProvider');
  }
  return context;
};
