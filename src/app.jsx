import React, { useState, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import MainLayout from './layouts/main-layout';
import AppRouter from './router/app-router';
import ScrollToTop from './components/routing/scroll-to-top';
import ArchitecturalBackdrop from './components/ui/architectural-backdrop';
import ScrollProgressBar from './components/ui/scroll-progress-bar';
import FloatingWhatsApp from './components/layout/floating-whatsapp';
import MobileBottomBar from './components/layout/mobile-bottom-bar';
import BackToTop from './components/layout/back-to-top';
import ToastNotification from './components/ui/toast-notification';
import BrochureModal from './components/modals/brochure-modal';
import { useDocumentMeta } from './hooks/use-document-meta';

function App() {
  const { pathname } = useLocation();
  const [toast, setToast] = useState(null);
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const [brochureAccess, setBrochureAccess] = useState(null);

  useDocumentMeta(pathname);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const openBrochureModal = useCallback(() => {
    setIsBrochureOpen(true);
  }, []);

  const closeBrochureModal = useCallback(() => {
    setIsBrochureOpen(false);
  }, []);

  const resetBrochureAccess = useCallback(() => setBrochureAccess(null), []);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[400] focus:px-5 focus:py-3 focus:rounded-full focus:bg-[#14130f] focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>
      <div className="min-h-screen relative font-sans bg-[#0c0b09] text-[#f4efe6]">
        <ScrollProgressBar />
        <ArchitecturalBackdrop />

        <MainLayout onOpenBrochure={openBrochureModal}>
          <AppRouter onOpenBrochure={openBrochureModal} onShowToast={showToast} />
        </MainLayout>

        <FloatingWhatsApp />
        <MobileBottomBar />
        <BackToTop />

        <BrochureModal
          isOpen={isBrochureOpen}
          onClose={closeBrochureModal}
          brochureAccess={brochureAccess}
          onUnlock={setBrochureAccess}
          onResetAccess={resetBrochureAccess}
          onShowToast={showToast}
        />

        {toast && (
          <ToastNotification
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={dismissToast}
          />
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
