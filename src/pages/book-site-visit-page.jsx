import React from 'react';
import PageHeader from '../components/ui/page-header';
import SiteVisitSection from '../components/sections/site-visit-section';
import FaqAccordion from '../components/sections/faq-accordion';
import { PROJECT_INFO } from '../data/artefino.data';

export default function BookSiteVisitPage({ onShowToast }) {
  return (
    <div>
      <PageHeader
        eyebrow="PRIVATE TOUR SCHEDULING · SAMPLE HOUSE READY"
        title="Book a"
        accent="Site Visit"
        subtitle={`Reserve a private appointment to walk through our Furnished Sample House and 4000 Sq. Ft. Naked Residence at ${PROJECT_INFO.address}.`}
        breadcrumbs={[{ label: 'Book Site Visit' }]}
        actions={[
          { label: 'Watch Sample House First', to: '/sample-house' },
          { label: 'View Thaltej Location', to: '/location', variant: 'secondary' },
        ]}
        stats={[
          { label: 'Visiting Hours', value: 'Daily · By Appointment' },
          { label: 'Tour Options', value: 'Furnished & Naked Flats' },
          { label: 'Advisory Line', value: PROJECT_INFO.contact.phoneDisplay },
          { label: 'Landmark', value: '1 Km from Palladium Mall' },
        ]}
      />

      <SiteVisitSection onShowToast={onShowToast} />
      <FaqAccordion />
    </div>
  );
}
