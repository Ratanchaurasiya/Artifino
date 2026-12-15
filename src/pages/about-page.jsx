import React from 'react';
import PageHeader from '../components/ui/page-header';
import AboutSection from '../components/sections/about-section';
import FaqAccordion from '../components/sections/faq-accordion';
import BrochureSection from '../components/sections/brochure-section';
import { PROJECT_INFO } from '../data/artefino.data';

export default function AboutPage({ onOpenBrochure }) {
  return (
    <div>
      <PageHeader
        eyebrow={`A PROJECT BY ${PROJECT_INFO.developer} · RGB PHILOSOPHY`}
        title="About"
        accent="SHELADIA | PUSHP"
        subtitle={PROJECT_INFO.sellingProposition}
        breadcrumbs={[{ label: 'About Us' }]}
        actions={[
          { label: 'Project Overview', to: '/project-overview' },
          { label: 'Schedule Site Visit', to: '/book-site-visit', variant: 'secondary' },
        ]}
        stats={[
          { label: 'Developer', value: PROJECT_INFO.developer },
          { label: 'Philosophy', value: PROJECT_INFO.rgbPhilosophy },
          { label: 'Architect', value: 'The Diagram Architects' },
          { label: 'Possession', value: PROJECT_INFO.possessionStatus },
        ]}
      />

      <AboutSection showIntro showHighlightsBand={false} showSpecsCards={false} />
      <FaqAccordion />
      <BrochureSection onOpenBrochure={onOpenBrochure} />
    </div>
  );
}
