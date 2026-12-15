import React from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import HomePage from '../pages/home-page';
import AboutPage from '../pages/about-page';
import ProjectOverviewPage from '../pages/project-overview-page';
import HighlightsPage from '../pages/highlights-page';
import SampleHousePage from '../pages/sample-house-page';
import FloorPlansPage from '../pages/floor-plans-page';
import AmenitiesPage from '../pages/amenities-page';
import LocationPage from '../pages/location-page';
import GalleryPage from '../pages/gallery-page';
import VideosPage from '../pages/videos-page';
import ContactPage from '../pages/contact-page';
import BookSiteVisitPage from '../pages/book-site-visit-page';
import PrivacyPolicyPage from '../pages/privacy-policy-page';
import TermsPage from '../pages/terms-page';
import LogsPage from '../pages/logs-page';
import NotFoundPage from '../pages/not-found-page';

export default function AppRouter({ onOpenBrochure, onShowToast }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        onAnimationComplete={(definition) => {
          // Drop the filter once settled so fixed-position children are never trapped by it
          if (definition?.filter === 'blur(0px)') {
            const el = document.querySelector('[data-route-frame]');
            if (el) el.style.filter = 'none';
          }
        }}
        data-route-frame
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage onOpenBrochure={onOpenBrochure} onShowToast={onShowToast} />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="/overview" element={<Navigate to="/project-overview" replace />} />
          <Route path="/about" element={<AboutPage onOpenBrochure={onOpenBrochure} />} />
          <Route path="/project-overview" element={<ProjectOverviewPage />} />
          <Route path="/highlights" element={<HighlightsPage onOpenBrochure={onOpenBrochure} />} />
          <Route path="/sample-house" element={<SampleHousePage onOpenBrochure={onOpenBrochure} />} />
          <Route path="/floor-plans" element={<FloorPlansPage onOpenBrochure={onOpenBrochure} />} />
          <Route path="/amenities" element={<AmenitiesPage onOpenBrochure={onOpenBrochure} />} />
          <Route path="/location" element={<LocationPage />} />
          <Route path="/gallery" element={<GalleryPage onOpenBrochure={onOpenBrochure} />} />
          <Route path="/videos" element={<VideosPage onOpenBrochure={onOpenBrochure} />} />
          <Route path="/contact" element={<ContactPage onOpenBrochure={onOpenBrochure} onShowToast={onShowToast} />} />
          <Route path="/book-site-visit" element={<BookSiteVisitPage onShowToast={onShowToast} />} />
          <Route path="/enquiry" element={<Navigate to="/book-site-visit" replace />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="/logs" element={<LogsPage onShowToast={onShowToast} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}
