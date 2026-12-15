import React from 'react';
import PageHeader from '../components/ui/page-header';
import HighlightsStats from '../components/sections/highlights-stats';
import AboutSection from '../components/sections/about-section';
import BrochureSection from '../components/sections/brochure-section';

export default function HighlightsPage({ onOpenBrochure }) {
  return (
    <div>
      <PageHeader
        eyebrow="PURE RESIDENTIAL 4 BHK COMMUNITY · THALTEJ"
        title="Project"
        accent="Highlights"
        subtitle="Six defining scale benchmarks and 12 community specifications crafted around openness, quiet privacy, and enduring architectural value."
        breadcrumbs={[{ label: 'Project Highlights' }]}
        actions={[
          { label: 'Explore Sample House', to: '/sample-house' },
          { label: 'Floor Plans & Specs', to: '/floor-plans', variant: 'secondary' },
        ]}
      />

      <HighlightsStats />
      <AboutSection showIntro={false} showHighlightsBand showSpecsCards={false} />
      <BrochureSection onOpenBrochure={onOpenBrochure} />
    </div>
  );
}
