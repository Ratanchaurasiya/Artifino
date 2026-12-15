import React from 'react';
import Navbar from '../components/layout/navbar';
import Footer from '../components/layout/footer';

/**
 * Primary multi-page application shell rendering the sticky Navbar, active route content, and Footer.
 */
export default function MainLayout({ onOpenBrochure, children }) {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="relative z-10 min-h-[60vh] outline-none">{children}</main>
      <Footer onOpenBrochure={onOpenBrochure} />
    </>
  );
}
