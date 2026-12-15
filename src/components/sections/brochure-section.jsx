import React, { useCallback, useState } from 'react';
import { CheckCircle2, FileText, MessageCircle, Play, ExternalLink, Maximize2 } from 'lucide-react';
import TypewriterTitle from '../ui/typewriter-title';
import VideoLightbox from '../media/video-lightbox';
import { MotionCard, MotionItem } from '../ui/motion-primitives';
import { PROJECT_INFO } from '../../data/artefino.data';

export default function BrochureSection({ onOpenBrochure }) {
  const [activeVideo, setActiveVideo] = useState(null);
  const closeActiveVideo = useCallback(() => setActiveVideo(null), []);
  const furnishedVideo = PROJECT_INFO.media.videos[0];
  const nakedVideo = PROJECT_INFO.media.videos[1];

  return (
    <section id="brochure" className="py-20 sm:py-28 relative bg-transparent text-[#f4efe6] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Details & CTAs */}
          <MotionItem className="lg:col-span-6 space-y-6">
            <span className="editorial-eyebrow text-[12px] font-sans font-bold uppercase tracking-[0.24em] text-[#b08d4f]">
              OFFICIAL 28-PAGE E-BROCHURE PDF
            </span>
            <TypewriterTitle
              as="h2"
              className="text-4xl sm:text-5xl font-serif font-semibold text-[#f4efe6] tracking-tight block"
            >
              Download{' '}
              <em className="italic text-[#b08d4f] font-medium">ARTEFINO | THALTEJ</em>{' '}
              E-Brochure
            </TypewriterTitle>
            <p className="text-sm sm:text-base text-[#a8a194] leading-relaxed">
              Access the complete architectural brochure for{' '}
              <strong className="text-[#f4efe6] font-semibold">ARTEFINO | THALTEJ</strong> by {PROJECT_INFO.developer} — featuring Basement, Ground, First-Floor Podium, Typical Floor, and 4 BHK Unit Plans (Type A, B &amp; C), RERA credentials, and premium specifications.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {[
                '11 Storeys · 165 Exclusive Residences',
                '4 BHK Unit Plans (Type A, B & C)',
                '43,200 Sq. Ft. Podium · 40+ Amenities',
                'Only 1 Km from Palladium Mall',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-xs text-[#f4efe6] font-medium">
                  <CheckCircle2 className="w-4 h-4 text-[#d9bf86] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={PROJECT_INFO.media.brochurePdfUrl}
                download={PROJECT_INFO.media.brochureFileName}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#b08d4f] text-[#0c0b09] text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#c9a466] transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>Download E-Brochure PDF</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenBrochure && onOpenBrochure()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#121110] text-white text-xs font-semibold uppercase tracking-[0.16em] hover:bg-black transition-colors cursor-pointer"
              >
                <span>Request Floor Plans &amp; Price</span>
              </button>

              <a
                href={PROJECT_INFO.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-white/10 bg-[#15130f] text-[#f4efe6] text-xs font-semibold uppercase tracking-[0.14em] hover:border-[#e3cf9f] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#d9bf86]" />
                <span>WhatsApp {PROJECT_INFO.contact.phoneShortDisplay}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </MotionItem>

          {/* Right: Furnished & Naked Sample House Previews */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
            <MotionCard delay={0.06} hoverY={-6} className="flex">
              <button
                type="button"
                onClick={() => setActiveVideo(furnishedVideo)}
                className="group relative w-full rounded-[18px] overflow-hidden border border-white/10 bg-[#15130f] hover:border-[#b08d4f] transition-all text-left flex flex-col justify-between hover:shadow-[0_20px_60px_-25px_rgba(20,19,15,0.22)] cursor-pointer"
              >
                <div className="relative h-64 sm:h-72 overflow-hidden bg-[#121110]">
                  <img
                    src={furnishedVideo.thumbnailUrl}
                    alt={furnishedVideo.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-[#121110]/20 group-hover:bg-[#121110]/10 transition-colors flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-[#b08d4f] text-[#0c0b09] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </span>
                  </div>
                </div>
                <div className="p-4 border-t border-white/10 flex items-center justify-between text-xs w-full bg-[#15130f]">
                  <span className="font-semibold text-[#f4efe6]">Furnished Sample House</span>
                  <Maximize2 className="w-4 h-4 text-[#d9bf86]" />
                </div>
              </button>
            </MotionCard>

            <MotionCard delay={0.14} hoverY={-6} className="flex">
              <button
                type="button"
                onClick={() => setActiveVideo(nakedVideo)}
                className="group relative w-full rounded-[18px] overflow-hidden border border-white/10 bg-[#15130f] hover:border-[#b08d4f] transition-all text-left flex flex-col justify-between hover:shadow-[0_20px_60px_-25px_rgba(20,19,15,0.22)] cursor-pointer"
              >
                <div className="relative h-64 sm:h-72 overflow-hidden bg-[#121110]">
                  <img
                    src={nakedVideo.thumbnailUrl}
                    alt={nakedVideo.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-[#121110]/20 group-hover:bg-[#121110]/10 transition-colors flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-[#b08d4f] text-[#0c0b09] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </span>
                  </div>
                </div>
                <div className="p-4 border-t border-white/10 flex items-center justify-between text-xs w-full bg-[#15130f]">
                  <span className="font-semibold text-[#f4efe6]">Naked Sample House</span>
                  <Maximize2 className="w-4 h-4 text-[#d9bf86]" />
                </div>
              </button>
            </MotionCard>
          </div>
        </div>
      </div>

      <VideoLightbox video={activeVideo} onClose={closeActiveVideo} />
    </section>
  );
}
