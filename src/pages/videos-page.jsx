import React from 'react';
import PageHeader from '../components/ui/page-header';
import VideoShowcaseSection from '../components/sections/video-showcase-section';
import BrochureSection from '../components/sections/brochure-section';

export default function VideosPage({ onOpenBrochure }) {
  return (
    <div>
      <PageHeader
        eyebrow="HIGH-DEFINITION HLS & MP4 PROJECT FILMS"
        title="Walkthrough"
        accent="Videos & Films"
        subtitle="Experience ARTEFINO | THALTEJ through our Furnished Sample House walkthrough, 4000 Sq. Ft. Naked Sample House spatial tour, and Artefino Road Location Video."
        breadcrumbs={[{ label: 'Videos' }]}
        actions={[
          { label: 'Sample House Page', to: '/sample-house' },
          { label: 'Book Site Visit', to: '/book-site-visit', variant: 'secondary' },
        ]}
      />

      <VideoShowcaseSection autoPlayFeaturedOnView />
      <BrochureSection onOpenBrochure={onOpenBrochure} />
    </div>
  );
}
