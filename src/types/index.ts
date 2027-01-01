export type PageTab = 'home' | 'about' | 'packages' | 'calculator' | 'process' | 'blog' | 'tips' | 'contact';

export type PackageTier = 'basic' | 'silver' | 'gold' | 'diamond';

/** الباقة بقت من غير افتراضي: '' يعني العميل لسه ما اختارش */
export type PackageChoice = PackageTier | '';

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

export interface ProjectItem {
  id: string;
  title: string;
  category: 'residential' | 'villa' | 'commercial' | 'duplex';
  categoryLabel: string;
  location: string;
  area: number;
  package: string;
  duration: string;
  year: string;
  coverImage: string;
  beforeImage?: string;
  afterImage?: string;
  images: string[];
  description: string;
  keyFeatures: string[];
  badge?: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  summary: string;
  content: string[];
  checklist?: string[];
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  unitType: string;
  location: string;
  rating: number;
  review: string;
  package: string;
  date: string;
}

