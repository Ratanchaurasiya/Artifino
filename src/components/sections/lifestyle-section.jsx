import React from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  ArrowRight,
  ShieldCheck,
  Trees,
  Building,
  Sparkles,
  Home,
  BedDouble,
  Droplets,
  Film,
  Coffee,
  Dumbbell,
  Gamepad2,
  BookOpen,
  ShoppingBag,
  Waves,
  Play,
} from 'lucide-react';
import TypewriterTitle from '../ui/typewriter-title';
import { MotionCard, MotionItem, ParallaxFrame } from '../ui/motion-primitives';
import { LIFESTYLE_PILLARS, AMENITY_HIGHLIGHT_GROUPS } from '../../data/artefino.data';

const AMENITY_ICON_MAP = {
  theatre: Film,
  banquet: Building,
  cafeteria: Coffee,
  'kitty-party': Sparkles,
  pool: Waves,
  gym: Dumbbell,
  aerobics: Trees,
  spa: Sparkles,
  'indoor-games': Gamepad2,
  multipurpose: ShieldCheck,
  skating: Trees,
  toddlers: Home,
  coworking: BookOpen,
  'guest-rooms': BedDouble,
  grocery: ShoppingBag,
  'soft-water': Droplets,
};

export default function LifestyleSection() {
  return (
    <section id="lifestyle" className="py-20 sm:py-28 relative bg-transparent border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16 sm:space-y-24">
        {/* Centered Editorial Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="editorial-eyebrow text-[12px] font-sans font-bold uppercase tracking-[0.24em] text-[#b08d4f] justify-center">
            PURE RESIDENCE · PODIUM LIVING
          </span>
          <TypewriterTitle
            as="h2"
            className="text-4xl sm:text-5xl font-serif font-semibold text-[#f4efe6] tracking-tight block"
          >
            40+ Club-Class <em className="italic text-[#b08d4f] font-medium">Experiences</em>
          </TypewriterTitle>
          <p className="text-sm sm:text-base text-[#a8a194] leading-relaxed">
            Every corner at ARTEFINO | THALTEJ is planned to bring serenity, openness, and belonging — combining a 43,200 sq. ft. podium and 350 ft. tower spacing.
          </p>
        </div>

        {/* Alternating 5:6 Split Showcases */}
        <div className="space-y-16 sm:space-y-24">
          {LIFESTYLE_PILLARS.map((pillar, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={pillar.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                {/* Parallax Frame */}
                <MotionCard
                  delay={0.05}
                  hoverY={-4}
                  className={`lg:col-span-6 relative rounded-[18px] overflow-hidden border border-white/10 bg-[#121110] group ${isReversed ? 'lg:order-2' : ''
                    }`}
                >
                  <ParallaxFrame offset={24} className="aspect-[5/5] sm:aspect-[5/6] w-full">
                    <img
                      src={pillar.image}
                      alt={pillar.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-[116%] -mt-[8%] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                  </ParallaxFrame>
                  <a
                    href={pillar.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Watch tour for ${pillar.title}`}
                    className="absolute inset-0 bg-gradient-to-t from-[#121110]/55 via-transparent to-transparent flex items-center justify-center"
                  >
                    <span className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/40 text-white flex items-center justify-center shadow-2xl group-hover:bg-[#b08d4f] group-hover:scale-110 transition-all">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                  </a>
                  <div className="absolute right-5 bottom-5 bg-[#15130f] border border-white/10 rounded-[14px] px-5 py-4 shadow-[0_20px_60px_-25px_rgba(20,19,15,0.28)] pointer-events-none">
                    <strong className="block font-serif text-3xl sm:text-4xl font-semibold leading-none text-[#d9bf86]">
                      {pillar.badgeMetric}
                    </strong>
                    <span className="block text-[11px] font-sans uppercase tracking-[0.12em] text-[#a8a194] mt-1">
                      {pillar.badgeLabel}
                    </span>
                  </div>
                </MotionCard>

                {/* Narrative & Checklists */}
                <MotionItem delay={0.12} className={`lg:col-span-6 space-y-5 ${isReversed ? 'lg:order-1' : ''}`}>
                  <span className="editorial-eyebrow text-[12px] font-sans font-bold uppercase tracking-[0.22em] text-[#b08d4f]">
                    {pillar.tag}
                  </span>
                  <h3 className="text-3xl sm:text-4xl font-serif font-semibold text-[#f4efe6] leading-tight">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#a8a194] leading-relaxed">
                    {pillar.description}
                  </p>

                  <ul className="space-y-3 pt-1">
                    {pillar.points.map((point, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-3.5 text-sm sm:text-[15px] text-[#f4efe6] font-medium">
                        <span className="w-[26px] h-[26px] rounded-full bg-[#b08d4f]/15 text-[#d9bf86] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5 stroke-[2.2]" />
                        </span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <Link
                      to="/book-site-visit"
                      className="inline-flex items-center gap-2.5 px-[26px] py-[15px] rounded-full bg-[#b08d4f] hover:bg-[#c9a466] text-[#0c0b09] text-[13px] font-bold tracking-[0.06em] transition-all hover:-translate-y-0.5"
                    >
                      <span>Experience ARTEFINO</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to="/sample-house"
                      className="inline-flex items-center gap-2 px-5 py-[15px] rounded-full border border-white/10 bg-[#0c0b09] hover:border-[#e3cf9f] text-[#f4efe6] text-[13px] font-semibold tracking-[0.04em] transition-colors"
                    >
                      <Play className="w-3.5 h-3.5 text-[#d9bf86] fill-current" />
                      <span>Watch Tour</span>
                    </Link>
                  </div>
                </MotionItem>
              </article>
            );
          })}
        </div>

        {/* Categorized Podium & Club Amenities Showcase */}
        <div
          id="amenities"
          className="mt-8 rounded-[22px] bg-[#0c0b09] border border-white/10 p-6 sm:p-10 lg:p-12 space-y-10 sm:space-y-12"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-7">
            <div className="space-y-2.5">
              <span className="editorial-eyebrow text-[12px] font-sans font-bold uppercase tracking-[0.24em] text-[#b08d4f]">
                All Within Your Community
              </span>
              <h3 className="text-3xl sm:text-4xl font-serif font-semibold text-[#f4efe6] tracking-tight leading-[1.08]">
                Community &amp; <em className="italic text-[#b08d4f] font-medium">Lifestyle Pillars</em>
              </h3>
            </div>

            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#15130f] border border-white/10 self-start md:self-auto shrink-0">
              <span className="w-2 h-2 rounded-full bg-[#b08d4f] shrink-0" />
              <span className="text-xs font-sans font-semibold text-[#f4efe6] tracking-wide">
                43,200 Sq. Ft. Podium · 40+ Club-Class Amenities
              </span>
            </div>
          </div>

          <div className="space-y-10">
            {AMENITY_HIGHLIGHT_GROUPS.map((category, catIdx) => (
              <div
                key={category.id}
                className={catIdx > 0 ? 'pt-8 border-t border-white/10' : ''}
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-5">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-sans font-bold tracking-[0.18em] text-[#b08d4f]">
                      {String(catIdx + 1).padStart(2, '0')}
                    </span>
                    <h4 className="text-2xl font-serif font-semibold text-[#f4efe6]">
                      {category.title}
                    </h4>
                  </div>
                  <p className="text-xs font-sans text-[#a8a194]">
                    {category.subtitle}
                  </p>
                </div>

                <div className={`grid ${category.columnsClass} gap-4 sm:gap-5`}>
                  {category.items.map((amenity, itemIdx) => {
                    const IconComp = AMENITY_ICON_MAP[amenity.id] || ShieldCheck;
                    return (
                      <MotionCard
                        key={amenity.id}
                        delay={(itemIdx % 4) * 0.04}
                        hoverY={-4}
                        className="group bg-[#15130f] border border-white/10 hover:border-[#b08d4f] rounded-[16px] p-5 sm:p-6 hover:shadow-[0_20px_50px_-24px_rgba(20,19,15,0.2)] transition-all duration-300 flex items-start gap-4 h-full"
                      >
                        <div className="w-11 h-11 rounded-full bg-[#b08d4f]/15 text-[#d9bf86] flex items-center justify-center shrink-0">
                          <IconComp className="w-5 h-5 stroke-[1.6]" />
                        </div>

                        <div className="min-w-0 space-y-1">
                          <h5 className="text-base font-serif font-semibold text-[#f4efe6] leading-snug group-hover:text-[#d9bf86] transition-colors">
                            {amenity.label}
                          </h5>
                          <p className="text-xs text-[#a8a194] font-sans leading-relaxed">
                            {amenity.description}
                          </p>
                        </div>
                      </MotionCard>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
