import React, { useState, useEffect } from 'react';
import { SiteDataProvider, useSiteData } from './context/SiteDataContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PillarsSection } from './components/PillarsSection';
import { FinishingSystemsSection } from './components/FinishingSystemsSection';
import { PackagesSection } from './components/PackagesSection';
import { CostCalculator } from './components/CostCalculator';
import { PackagesComparisonTable } from './components/PackagesComparisonTable';
import { PaymentSystemsSection } from './components/PaymentSystemsSection';
import { ExecutionStepsSection } from './components/ExecutionStepsSection';
import { FAQSection } from './components/FAQSection';
import { ConsultationModal } from './components/ConsultationModal';
import { FloatingContactButtons } from './components/FloatingContactButtons';
import { Footer } from './components/Footer';
import { AdminPanel } from './components/AdminPanel';
import { PackageTier } from './types';

function AppContent() {
  const { setIsAdminOpen } = useSiteData();
  const [selectedPackageId, setSelectedPackageId] = useState<PackageTier>('gold');
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);

  useEffect(() => {
    // Check if URL contains #admin or ?admin=true
    const checkAdminTrigger = () => {
      if (window.location.hash === '#admin' || window.location.search.includes('admin=')) {
        setIsAdminOpen(true);
      }
    };
    checkAdminTrigger();
    window.addEventListener('hashchange', checkAdminTrigger);

    // Keyboard shortcut for owner: Alt + A or Ctrl + Shift + K
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.altKey && (e.key === 'a' || e.key === 'A' || e.key === 'ش')) || 
          (e.ctrlKey && e.shiftKey && (e.key === 'k' || e.key === 'K'))) {
        e.preventDefault();
        setIsAdminOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('hashchange', checkAdminTrigger);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [setIsAdminOpen]);

  const handleOpenCalculator = () => {
    const calcElement = document.getElementById('calculator');
    if (calcElement) {
      calcElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectPackageForCalc = (pkgId: PackageTier) => {
    setSelectedPackageId(pkgId);
    handleOpenCalculator();
  };

  const handleOpenConsultationWithPackage = (pkgId: PackageTier) => {
    setSelectedPackageId(pkgId);
    setIsConsultationModalOpen(true);
  };

  const handleSelectPackagesSection = () => {
    const pkgElement = document.getElementById('packages');
    if (pkgElement) {
      pkgElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#1a1a1a] font-['Cairo',sans-serif] selection:bg-[#1a1a1a] selection:text-white relative overflow-x-hidden">
      
      {/* Navigation Header */}
      <Navbar
        onOpenCalculator={handleOpenCalculator}
        onOpenConsultation={() => setIsConsultationModalOpen(true)}
      />

      {/* Hero Section */}
      <main>
        <HeroSection
          onOpenCalculator={handleOpenCalculator}
          onOpenConsultation={() => setIsConsultationModalOpen(true)}
        />

        {/* 1. Core Pillars */}
        <PillarsSection />

        {/* 2. Finishing Systems (Packages vs 15% Supervision) */}
        <FinishingSystemsSection
          onSelectPackages={handleSelectPackagesSection}
          onOpenConsultation={() => setIsConsultationModalOpen(true)}
        />

        {/* 3. Finishing Packages (Basic, Silver, Gold, Diamond) */}
        <PackagesSection
          onSelectPackageForCalc={handleSelectPackageForCalc}
          onOpenConsultationWithPackage={handleOpenConsultationWithPackage}
        />

        {/* 4. Interactive Cost & Installment Calculator */}
        <CostCalculator
          selectedPackageId={selectedPackageId}
          onSelectPackageId={(id) => setSelectedPackageId(id)}
          onOpenConsultation={() => setIsConsultationModalOpen(true)}
        />

        {/* 5. Comprehensive Packages Comparison Matrix */}
        <PackagesComparisonTable
          onSelectPackageForCalc={handleSelectPackageForCalc}
        />

        {/* 6. Payment Systems & Timelines (Cash vs 12M 0% vs 24M) */}
        <PaymentSystemsSection
          onOpenCalculator={handleOpenCalculator}
          onOpenConsultation={() => setIsConsultationModalOpen(true)}
        />

        {/* 7. Execution Steps & Progress Video Tracking */}
        <ExecutionStepsSection
          onOpenConsultation={() => setIsConsultationModalOpen(true)}
        />

        {/* 8. FAQs */}
        <FAQSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenConsultation={() => setIsConsultationModalOpen(true)}
      />

      {/* Floating Action Buttons */}
      <FloatingContactButtons
        onOpenCalculator={handleOpenCalculator}
      />

      {/* Consultation & Booking Modal */}
      <ConsultationModal
        isOpen={isConsultationModalOpen}
        onClose={() => setIsConsultationModalOpen(false)}
        initialPackageId={selectedPackageId}
      />

      {/* Interactive Admin / Content Management Control Panel */}
      <AdminPanel />

    </div>
  );
}

export default function App() {
  return (
    <SiteDataProvider>
      <AppContent />
    </SiteDataProvider>
  );
}
