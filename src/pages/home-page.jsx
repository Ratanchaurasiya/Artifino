import React from 'react';
import HeroSection from '../components/sections/hero-section';
import VideoShowcaseSection from '../components/sections/video-showcase-section';
import FloorPlansSection from '../components/sections/floor-plans-section';
import SiteVisitSection from '../components/sections/site-visit-section';
import ScrollReveal from '../components/ui/scroll-reveal';

export default function HomePage({ onOpenBrochure, onShowToast }) {
  return (
    <div>
      {/* 1. Architectural Hero + Full-Bleed Silent Background Video (Voice Off) + Marquee */}
      <HeroSection onOpenBrochure={onOpenBrochure} />

      {/* 2. Sample House & Walkthrough Films */}
      <ScrollReveal>
        <VideoShowcaseSection />
      </ScrollReveal>

      {/* 3. Official Floor Plans & 4 BHK Unit Plans */}
      <ScrollReveal>
        <FloorPlansSection onOpenBrochure={onOpenBrochure} />
      </ScrollReveal>

      {/* 4. Site Visit & Enquiry Form */}
      <ScrollReveal>
        <SiteVisitSection onShowToast={onShowToast} />
      </ScrollReveal>
    </div>
  );
}
