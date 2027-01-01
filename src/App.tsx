import React, { useState, useEffect } from 'react';
import { SiteDataProvider, useSiteData } from './context/SiteDataContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';
import { FloatingContactButtons } from './components/FloatingContactButtons';
import { AdminPanel } from './components/AdminPanel';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PackagesPage } from './pages/PackagesPage';
import { CalculatorPage } from './pages/CalculatorPage';
import { ProcessPage } from './pages/ProcessPage';
import { BlogTipsPage } from './pages/BlogTipsPage';
import { ContactPage } from './pages/ContactPage';
import { PackageChoice, PackageTier, PageTab } from './types';

function AppContent() {
  const { setIsAdminOpen } = useSiteData();
  const [currentPage, setCurrentPage] = useState<PageTab>('home');
  const [selectedPackageId, setSelectedPackageId] = useState<PackageChoice>('');
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);

  useEffect(() => {
    // Read page from hash or search query on initial mount
    const syncPageFromUrl = () => {
      const hash = window.location.hash.replace('#', '');
      const validPages: PageTab[] = ['home', 'about', 'packages', 'calculator', 'process', 'blog', 'contact'];
      
      if (validPages.includes(hash as PageTab)) {
        setCurrentPage(hash as PageTab);
      }

      if (hash === 'admin' || window.location.search.includes('admin=')) {
        setIsAdminOpen(true);
      }
    };

    syncPageFromUrl();
    window.addEventListener('hashchange', syncPageFromUrl);

    // Keyboard shortcut for admin: Alt + A or Ctrl + Shift + K
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.altKey && (e.key === 'a' || e.key === 'A' || e.key === 'ش')) || 
          (e.ctrlKey && e.shiftKey && (e.key === 'k' || e.key === 'K'))) {
        e.preventDefault();
        setIsAdminOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('hashchange', syncPageFromUrl);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [setIsAdminOpen]);

  const handleNavigate = (page: PageTab) => {
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPackageForCalc = (pkgId: PackageTier) => {
    setSelectedPackageId(pkgId);
    handleNavigate('calculator');
  };

  const handleOpenConsultationWithPackage = (pkgId: PackageTier) => {
    setSelectedPackageId(pkgId);
    setIsConsultationModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#1a1a1a] font-['Cairo',sans-serif] selection:bg-[#1a1a1a] selection:text-white relative overflow-x-hidden flex flex-col justify-between">
      
      {/* Global Navigation Header */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenConsultation={() => setIsConsultationModalOpen(true)}
      />

      {/* Main Multi-Page Container */}
      <main className="grow">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectPackageForCalc={handleSelectPackageForCalc}
            onOpenConsultation={() => setIsConsultationModalOpen(true)}
            onOpenConsultationWithPackage={handleOpenConsultationWithPackage}
            selectedPackageId={selectedPackageId}
            setSelectedPackageId={setSelectedPackageId}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
            onOpenConsultation={() => setIsConsultationModalOpen(true)}
          />
        )}

        {currentPage === 'packages' && (
          <PackagesPage
            onNavigate={handleNavigate}
            onSelectPackageForCalc={handleSelectPackageForCalc}
            onOpenConsultation={() => setIsConsultationModalOpen(true)}
            onOpenConsultationWithPackage={handleOpenConsultationWithPackage}
          />
        )}

        {currentPage === 'calculator' && (
          <CalculatorPage
            onNavigate={handleNavigate}
            onOpenConsultation={() => setIsConsultationModalOpen(true)}
            selectedPackageId={selectedPackageId}
            setSelectedPackageId={setSelectedPackageId}
          />
        )}

        {currentPage === 'process' && (
          <ProcessPage
            onNavigate={handleNavigate}
            onOpenConsultation={() => setIsConsultationModalOpen(true)}
          />
        )}

        {currentPage === 'blog' && (
          <BlogTipsPage
            onNavigate={handleNavigate}
            onOpenConsultation={() => setIsConsultationModalOpen(true)}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {/* Global Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenConsultation={() => setIsConsultationModalOpen(true)}
      />

      {/* Floating Action Buttons */}
      <FloatingContactButtons
        onOpenCalculator={() => handleNavigate('calculator')}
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
