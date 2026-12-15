import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ShieldCheck, MapPin, Building2, ArrowRight, Compass, Play } from 'lucide-react';
import TypewriterTitle from '../ui/typewriter-title';
import { MotionCard, MotionItem } from '../ui/motion-primitives';
import {
  COMMUNITY_KEY_METRICS,
  PREMIUM_SPECIFICATIONS,
  PROJECT_CONSULTANTS,
  PROJECT_INFO,
  SPECIAL_FEATURES,
} from '../../data/artefino.data';

const AboutSection = ({
  showIntro = true,
  showHighlightsBand = true,
  showSpecsCards = true,
}) => {
  const hasObsidianBand = showHighlightsBand || showSpecsCards;

  return (
    <section id="about" className="relative bg-transparent border-t border-white/10">
      {showIntro && (
      <div className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="editorial-eyebrow text-[12px] font-sans font-bold uppercase tracking-[0.24em] text-[#b08d4f] justify-center">
            A PROJECT BY {PROJECT_INFO.developer} · LIVE ARTFULLY
          </span>
          <TypewriterTitle
            as="h2"
            className="text-4xl sm:text-5xl font-serif font-semibold text-[#f4efe6] tracking-tight block"
          >
            4 BHK <em className="italic text-[#b08d4f] font-medium">Artistic Homes</em>
          </TypewriterTitle>
          <p className="text-[#a8a194] text-sm sm:text-base leading-relaxed">
            <strong className="font-semibold text-[#f4efe6]">A piece of art to adore while calling it your own.</strong>{' '}
            Guided by our RGB philosophy ({PROJECT_INFO.rgbPhilosophy}), ARTEFINO blends 11 storeys across Blocks A to I with 350 ft. of open space — just 1 km from Palladium Mall.
          </p>
        </div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5 relative">
            <MotionCard
              delay={0.05}
              hoverY={-4}
              className="relative rounded-[18px] overflow-hidden border border-white/10 bg-[#15130f] text-[#f4efe6] shadow-[0_20px_60px_-25px_rgba(20,19,15,0.18)]"
            >
              <div className="relative h-[240px] sm:h-[260px] overflow-hidden bg-[#121110]">
                <img
                  src={PROJECT_INFO.media.gateDuskUrl}
                  alt="ARTEFINO Thaltej dusk entrance elevation"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121110]/70 via-transparent to-transparent" />
                <Link
                  to="/sample-house"
                  className="absolute inset-0 flex items-center justify-center group"
                  aria-label="Watch Furnished Sample House Video"
                >
                  <span className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#b08d4f] text-[#0c0b09] text-xs font-bold uppercase tracking-wider shadow-xl group-hover:scale-105 transition-transform">
                    <Play className="w-4 h-4 fill-current" />
                    <span>Watch Sample House</span>
                  </span>
                </Link>
              </div>

              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-[#0c0b09] border border-white/10">
                    <span className="text-[10px] font-sans uppercase tracking-[0.18em] text-[#d9bf86] font-bold block">
                      Land Parcel
                    </span>
                    <strong className="font-serif text-xl text-[#f4efe6] mt-0.5 block">1,18,935 Sq. Ft.</strong>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#0c0b09] border border-white/10">
                    <span className="text-[10px] font-sans uppercase tracking-[0.18em] text-[#d9bf86] font-bold block">
                      Elevated Podium
                    </span>
                    <strong className="font-serif text-xl text-[#f4efe6] mt-0.5 block">43,200 Sq. Ft.</strong>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#0c0b09] text-[#f4efe6] border border-white/10 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-full bg-[#15130f] border border-white/10 text-[#d9bf86] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#f4efe6] font-serif">
                      {PROJECT_INFO.storeys} · Possession Shortly
                    </h3>
                    <p className="text-[11px] text-[#a8a194] mt-0.5 break-all">
                      RERA: {PROJECT_INFO.reraNumber}
                    </p>
                  </div>
                </div>
              </div>
            </MotionCard>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7 space-y-4">
            <MotionCard
              delay={0.08}
              className="p-6 rounded-[18px] bg-[#0c0b09] border border-white/10 hover:border-[#b08d4f] transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#15130f] border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Building2 className="w-4 h-4 text-[#d9bf86]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#f4efe6] font-serif">
                    Only 165 Exclusive Residences · Just 2 Homes Per Floor
                  </h3>
                  <p className="text-xs sm:text-sm text-[#a8a194] mt-1.5 leading-relaxed">
                    Crafted as a pure residential 4 BHK community across a 1,18,935 sq. ft. land parcel — offering enhanced floor privacy with only two residences per floor and possession scheduled shortly.
                  </p>
                </div>
              </div>
            </MotionCard>

            <MotionCard
              delay={0.14}
              className="p-6 rounded-[18px] bg-[#0c0b09] border border-white/10 hover:border-[#b08d4f] transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#15130f] border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4 text-[#d9bf86]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#f4efe6] font-serif">
                    2 Living Areas + 4 Master Bedrooms · 21&apos;7&quot; × 5&apos; Balcony Option
                  </h3>
                  <p className="text-xs sm:text-sm text-[#a8a194] mt-1.5 leading-relaxed">
                    Every 4 BHK home pairs 2 spacious living areas with 4 master bedrooms, 2 airy balconies (with a 21&apos;7&quot; × 5&apos; large balcony option), and 3 dedicated car parks per residence.
                  </p>
                </div>
              </div>
            </MotionCard>

            <MotionCard
              delay={0.2}
              className="p-6 rounded-[18px] bg-[#0c0b09] border border-white/10 hover:border-[#b08d4f] transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#15130f] border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  <Compass className="w-4 h-4 text-[#d9bf86]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[#f4efe6] font-serif">
                    350 Ft. Open Space &amp; 43,200 Sq. Ft. Podium
                  </h3>
                  <p className="text-xs sm:text-sm text-[#a8a194] mt-1.5 leading-relaxed">
                    With 350 ft. of open space between towers and a 43,200 sq. ft. elevated podium hosting 40+ club-class amenities, ARTEFINO brings resort-grade calm just 1 km from Palladium Mall.
                  </p>
                </div>
              </div>
            </MotionCard>

            <MotionItem delay={0.25}>
              <div className="p-4 rounded-xl bg-[#0c0b09] text-[#f4efe6] border border-white/10 flex items-start sm:items-center justify-between gap-3 text-xs flex-wrap">
                <div className="flex items-start sm:items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#b08d4f] shrink-0 mt-0.5 sm:mt-0" />
                  <span className="leading-relaxed">{PROJECT_INFO.address}</span>
                </div>
                <a
                  href={PROJECT_INFO.media.googleMapsShortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#d9bf86] hover:text-[#f4efe6] underline underline-offset-4 font-semibold shrink-0"
                >
                  Open Google Map ↗
                </a>
              </div>
            </MotionItem>
          </div>
        </div>

        {/* Community Key Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 pt-2">
          {COMMUNITY_KEY_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="p-4 rounded-xl bg-[#0c0b09] border border-white/10 text-center sm:text-left"
            >
              <span className="text-[10px] font-sans font-bold uppercase tracking-[0.18em] text-[#b08d4f] block">
                {metric.label}
              </span>
              <span className="text-xs sm:text-sm font-serif font-bold text-[#f4efe6] mt-1 block">
                {metric.value}
              </span>
            </div>
          ))}
        </div>

        {/* RGB Philosophy & Consultants */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3">
            {PROJECT_INFO.rgbPillars.map((pillar) => (
              <div
                key={pillar.letter}
                className="p-4 rounded-xl bg-[#0c0b09] border border-white/10 flex items-start gap-3.5"
              >
                <span className="w-9 h-9 rounded-full bg-[#b08d4f]/15 text-[#d9bf86] font-serif text-lg font-bold flex items-center justify-center shrink-0">
                  {pillar.letter}
                </span>
                <div>
                  <h4 className="text-base font-serif font-semibold text-[#f4efe6]">{pillar.title}</h4>
                  <p className="text-xs text-[#a8a194] leading-relaxed mt-0.5">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-7 p-6 rounded-[18px] bg-[#0c0b09] border border-white/10 flex flex-col justify-between gap-4">
            <div>
              <span className="text-[10px] font-sans font-bold uppercase tracking-[0.22em] text-[#b08d4f] block">
                BROCHURE DESIGN &amp; ENGINEERING CONSULTANTS
              </span>
              <h3 className="text-2xl font-serif font-semibold text-[#f4efe6] mt-1">
                Built by Leading Domain Specialists
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {PROJECT_CONSULTANTS.map((c) => (
                <div
                  key={c.role}
                  className="p-3.5 rounded-xl bg-[#15130f] border border-white/10"
                >
                  <span className="text-[10px] font-sans font-bold uppercase tracking-[0.16em] text-[#b08d4f] block">
                    {c.role}
                  </span>
                  <span className="text-xs font-semibold text-[#f4efe6] mt-1 block">
                    {c.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Obsidian Contrast Specifications Band */}
      {hasObsidianBand && (
      <div className="bg-[#121110] text-[#f3efe6] py-20 sm:py-28 border-t border-[#2e2b26]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {showHighlightsBand && (
          <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-[70px] items-start">
            {/* Sticky Intro */}
            <div className="lg:sticky lg:top-28 space-y-4">
              <span className="editorial-eyebrow text-[12px] font-sans font-bold uppercase tracking-[0.24em] text-[#b08d4f]">
                VERIFIED SPECIFICATIONS
              </span>
              <h3 className="text-4xl sm:text-5xl font-serif font-semibold text-white leading-[1.06]">
                12 Signature <em className="italic text-[#e3cf9f] font-medium">Community Highlights</em>
              </h3>
              <p className="text-sm sm:text-base text-[#a9a49a] leading-relaxed max-w-md">
                Every detail of ARTEFINO | THALTEJ is conceived around low density, generous privacy, and dependable construction standards.
              </p>
              <div className="pt-2">
                <Link
                  to="/book-site-visit"
                  className="inline-flex items-center gap-2.5 px-[26px] py-[15px] rounded-full bg-[#b08d4f] hover:bg-[#c9a466] text-[#0c0b09] text-[13px] font-bold tracking-[0.06em] transition-all hover:-translate-y-0.5"
                >
                  <span>Request Full Specification</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Right Two-Column Hairline Feature Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-[#2e2b26]">
              {SPECIAL_FEATURES.map((spec, idx) => (
                <MotionItem
                  key={spec.category}
                  delay={(idx % 4) * 0.05}
                  className={`flex gap-4 py-7 border-b border-[#2e2b26] ${
                    idx % 2 === 0 ? 'sm:pr-6 sm:border-r sm:border-[#2e2b26]' : 'sm:pl-6'
                  }`}
                >
                  <span className="font-serif text-[15px] text-[#b08d4f] shrink-0 pt-0.5 min-w-[26px]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="space-y-1.5">
                    <h4 className="text-[13px] font-sans font-bold uppercase tracking-[0.14em] text-[#e3cf9f]">
                      {spec.category}
                    </h4>
                    <p className="text-[15px] text-[#bdb7aa] leading-relaxed">
                      {spec.detail}
                    </p>
                  </div>
                </MotionItem>
              ))}
            </div>
          </div>
          )}

          {/* Brochure Premium Specifications Cards */}
          {showSpecsCards && (
          <div className={`${showHighlightsBand ? 'pt-12 border-t border-[#2e2b26]' : ''} space-y-8`}>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-[12px] font-sans font-bold uppercase tracking-[0.24em] text-[#b08d4f] block">
                  MATERIAL &amp; ENGINEERING STANDARDS
                </span>
                <h3 className="text-3xl sm:text-4xl font-serif font-semibold text-white mt-1.5">
                  Premium Specifications
                </h3>
              </div>
              <span className="text-xs text-[#a9a49a]">
                Kohler · Kone / Schindler · Schneider / Legrand · Italian Marble
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {PREMIUM_SPECIFICATIONS.map((spec) => (
                <div
                  key={spec.category}
                  className="p-5 rounded-xl bg-[#1c1a17] border border-[#2e2b26] space-y-2.5"
                >
                  <h4 className="text-xs font-sans font-bold uppercase tracking-[0.16em] text-[#e3cf9f]">
                    {spec.category}
                  </h4>
                  <ul className="space-y-1.5 text-xs text-[#bdb7aa] leading-relaxed">
                    {spec.items.map((line) => (
                      <li key={line} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#b08d4f] shrink-0 mt-1.5" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          )}
        </div>
      </div>
      )}
    </section>
  );
};

export default AboutSection;
