import React from 'react';
import PageHeader from '../components/ui/page-header';
import LifestyleSection from '../components/sections/lifestyle-section';
import BrochureSection from '../components/sections/brochure-section';

export default function AmenitiesPage({ onOpenBrochure }) {
  return (
    <div>
      <PageHeader
        eyebrow="43,200 SQ. FT. FIRST FLOOR PODIUM · VEHICLE-FREE LIVING"
        title="40+ Club-Class"
        accent="Amenities"
        subtitle="Designed for wellness, celebration, sport, and quiet contemplation — linking all 9 residential blocks through landscaped lily ponds, water courts, and curated club zones."
        breadcrumbs={[{ label: 'Amenities' }]}
        actions={[
          { label: 'View Podium Plan', to: '/floor-plans' },
          { label: 'Schedule Site Visit', to: '/book-site-visit', variant: 'secondary' },
        ]}
        stats={[
          { label: 'Elevated Podium', value: '43,200 Sq. Ft.' },
          { label: 'Experiences', value: '40+ Club Amenities' },
          { label: 'Tower Separation', value: '350 Ft. Open Space' },
          { label: 'Hospitality', value: '5 Resident Guest Suites' },
        ]}
      />

      <LifestyleSection />
      <BrochureSection onOpenBrochure={onOpenBrochure} />
    </div>
  );
}
