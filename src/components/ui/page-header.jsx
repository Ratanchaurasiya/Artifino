import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { assetUrl } from '../../utils/asset-url';
import { ArrowUpRight } from 'lucide-react';
import Breadcrumbs from './breadcrumbs';

const LUXURY_EASE = [0.22, 1, 0.36, 1];

// Signature visual per page for the floating 3D image stack
const HEADER_VISUALS = {
  '/about': ['artefino-elevation-day.webp', 'artefino-gate-dusk.webp'],
  '/project-overview': ['artefino-aerial-master.webp', 'artefino-hero-dusk.webp'],
  '/highlights': ['artefino-courtyard-pond.webp', 'artefino-pool-deck.webp'],
  '/sample-house': ['artefino-furnished-poster.webp', 'artefino-naked-poster.webp'],
  '/floor-plans': ['artefino-unit-type-a.webp', 'artefino-plan-podium.webp'],
  '/amenities': ['artefino-pool-deck.webp', 'artefino-theatre.webp'],
  '/location': ['artefino-location-epic.webp', 'artefino-aerial-master.webp'],
  '/gallery': ['artefino-hero-dusk.webp', 'artefino-arrival-fountain.webp'],
  '/videos': ['artefino-furnished-poster.webp', 'artefino-hero-bg-poster.webp'],
  '/contact': ['artefino-gate-dusk.webp', 'artefino-foyer.webp'],
  '/book-site-visit': ['artefino-arrival-fountain.webp', 'artefino-guest-suite.webp'],
};

/**
 * Consistent editorial header banner used across dedicated inner pages with breadcrumbs,
 * typography hierarchy, optional stats bar, and primary/secondary actions.
 */
export default function PageHeader({
  eyebrow,
  title,
  accent,
  subtitle,
  breadcrumbs = [],
  actions = [],
  stats = [],
}) {
  const { pathname } = useLocation();
  const visuals = HEADER_VISUALS[pathname.replace(/\/+$/, '') || '/'];
  const sectionRef = React.useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const stackRotate = useSpring(useTransform(scrollYProgress, [0, 1], [0, 14]), { stiffness: 90, damping: 22 });
  const stackY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 70]), { stiffness: 90, damping: 22 });

  return (
    <section
      ref={sectionRef}
      className="relative border-b border-white/10 pt-[110px] sm:pt-[128px] pb-12 sm:pb-16 overflow-hidden"
    >
      {/* Immersive depth layer: perspective grid floor + warm key light */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 right-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#b08d4f]/[0.14] blur-[110px]" />
        <div className="af-grid-floor opacity-60" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0c0b09] to-transparent" />
      </div>

      {visuals && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, rotateY: -35, x: 60 }}
          animate={{ opacity: 1, rotateY: -16, x: 0 }}
          transition={{ duration: 1.2, ease: LUXURY_EASE }}
          style={{ transformPerspective: 1400, transformStyle: 'preserve-3d' }}
          className="hidden lg:block absolute right-[max(24px,calc((100vw-1280px)/2))] top-[118px] w-[min(34vw,440px)] aspect-[4/3] pointer-events-none"
        >
          <motion.div style={{ rotateX: stackRotate, y: stackY, transformStyle: 'preserve-3d' }} className="relative w-full h-full">
            <img
              src={assetUrl(`/images/${visuals[1]}`)}
              alt=""
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover rounded-[22px] border border-white/10 opacity-50 [transform:translate3d(-70px,50px,-120px)] shadow-2xl"
            />
            <img
              src={assetUrl(`/images/${visuals[0]}`)}
              alt=""
              decoding="async"
              fetchPriority="high"
              className="absolute inset-0 w-full h-full object-cover rounded-[22px] border border-white/15 shadow-[0_50px_100px_-40px_rgba(0,0,0,0.95)] [transform:translateZ(40px)]"
            />
            <div className="absolute inset-0 rounded-[22px] bg-gradient-to-tr from-[#0c0b09]/70 via-transparent to-[#e3cf9f]/10 [transform:translateZ(41px)]" />
          </motion.div>
        </motion.div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
        {breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} />}

        <div className={`flex flex-col gap-8 ${visuals ? 'lg:max-w-[58%]' : 'lg:flex-row lg:items-end justify-between'}`}>
          <motion.div
            initial={{ opacity: 0, y: 26, rotateX: 14 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.9, ease: LUXURY_EASE }}
            style={{ transformPerspective: 1200, transformOrigin: '50% 100%' }}
            className="max-w-3xl space-y-4"
          >
            {eyebrow && (
              <span className="editorial-eyebrow text-[12px] font-sans font-bold uppercase tracking-[0.24em] text-[#b08d4f]">
                {eyebrow}
              </span>
            )}
            <h1 className="font-serif font-semibold text-[clamp(40px,5.6vw,76px)] leading-[0.98] text-[#f4efe6] tracking-tight">
              {title}{' '}
              {accent && <em className="italic text-[#b08d4f] font-medium">{accent}</em>}
            </h1>
            {subtitle && (
              <p className="text-sm sm:text-base text-[#a8a194] leading-relaxed max-w-2xl">
                {subtitle}
              </p>
            )}
          </motion.div>

          {actions.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: LUXURY_EASE }}
              className="flex flex-wrap items-center gap-3 shrink-0"
            >
              {actions.map((act) =>
                act.to ? (
                  <Link
                    key={act.label}
                    to={act.to}
                    className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.14em] transition-all ${
                      act.variant === 'secondary'
                        ? 'af-glass text-[#f4efe6] hover:border-[#b08d4f]'
                        : 'bg-[#b08d4f] hover:bg-[#c9a466] text-[#0c0b09]'
                    }`}
                  >
                    <span>{act.label}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <button
                    key={act.label}
                    type="button"
                    onClick={act.onClick}
                    className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.14em] transition-all cursor-pointer ${
                      act.variant === 'secondary'
                        ? 'af-glass text-[#f4efe6] hover:border-[#b08d4f]'
                        : 'bg-[#b08d4f] hover:bg-[#c9a466] text-[#0c0b09]'
                    }`}
                  >
                    <span>{act.label}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                ),
              )}
            </motion.div>
          )}
        </div>

        {stats.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6">
            {stats.map((item) => (
              <div
                key={item.label}
                className="af-glass p-4 sm:p-5 rounded-2xl"
              >
                <span className="text-[10px] font-sans font-bold uppercase tracking-[0.18em] text-[#e3cf9f] block">
                  {item.label}
                </span>
                <strong className="font-serif text-lg sm:text-xl text-[#f4efe6] mt-0.5 block">
                  {item.value}
                </strong>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
