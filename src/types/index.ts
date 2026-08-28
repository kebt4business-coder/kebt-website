export type PackageTier = 'basic' | 'silver' | 'gold' | 'diamond';

export interface PackageFeature {
  category: 'سباكة' | 'كهرباء' | 'أرضيات' | 'أسقف' | 'شبابيك' | 'دهانات' | 'أبواب' | 'تشطيب كهرباء' | 'صحي' | 'ديكورات' | 'معاينة 3D';
  details: string;
}

export interface FinishingPackage {
  id: PackageTier;
  name: string;
  englishName: string;
  pricePerMeter: number;
  badge?: string;
  tagline: string;
  highlighted?: boolean;
  color: string;
  features: PackageFeature[];
  idealFor: string;
  includes3D: boolean;
}

export interface ExecutionStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  deliverables: string[];
}

export interface PaymentSystem {
  id: 'cash' | 'installment-standard' | 'installment-zero-interest';
  title: string;
  badge?: string;
  downPaymentPercent: number;
  durationMonths: number;
  interestRate: number;
  deliveryTime: string;
  description: string;
  highlights: string[];
}

export interface ConsultationForm {
  name: string;
  phone: string;
  unitType: 'apartment' | 'villa' | 'commercial' | 'duplex' | 'other';
  area: number;
  selectedPackage: PackageTier | 'supervision';
  paymentPreference: 'cash' | 'installment_12_zero' | 'installment_24' | 'not_sure';
  location: string;
  notes: string;
}
