import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  ShieldCheck,
  MapPin,
  ArrowUpRight,
  FileText,
  Play,
} from 'lucide-react';
import AnimatedCounter from '../ui/animated-counter';

import { useInViewVideo } from '../../hooks/use-in-view-video';
import { PROJECT_INFO } from '../../data/artefino.data';

const HeroScene3D = lazy(() => import('../media/hero-scene-3d'));

const MARQUEE_ITEMS = [
  'Live Artfully — 4 BHK Artistic Homes',
  'A Project by SHELADIA | PUSHP',
  'Only 165 Exclusive Residences',
  '11 Storeys · Blocks A to I',
  'Just 2 Homes Per Floor',
  '350 Ft. Open Space Between Towers',
  '1,18,935 Sq. Ft. Land Parcel',
  '43,200 Sq. Ft. First-Floor Podium',
  '40+ Club-Class Amenities',
  '2 Living Areas + 4 Master Bedrooms',
  '21\'7" × 5\' Large Balcony Option',
  '3 Dedicated Car Parks Per Residence',
  'Only 1 Km from Palladium Mall',
];

const LUXURY_EASE = [0.22, 1, 0.36, 1];

const STATS = [
  { value: '165', unit: 'Homes', label: '4 BHK · 2 per floor', counter: true },
  { value: '43,200', unit: 'Sq.Ft.', label: 'Podium · 40+ amenities' },
  { value: '350', unit: 'Ft.', label: 'Open space between towers', counter: true },
  { value: '1', unit: 'Km', label: 'From Palladium Mall', counter: true },
];

const HeroSection = ({ onOpenBrochure }) => {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [sceneReady, setSceneReady] = useState(false);

  useInViewVideo(videoRef, {
    autoPlayOnView: !prefersReducedMotion,
    pauseWhenHidden: true,
    threshold: 0.2,
  });

  // Mount the WebGL scene and attach the film after first paint (fast LCP); skip the film
  // on Data Saver / reduced motion.
  useEffect(() => {
    const id = window.requestAnimationFrame(() => setSceneReady(true));
    const video = videoRef.current;
    const saveData = typeof navigator !== 'undefined' && navigator.connection?.saveData;
    if (video && !prefersReducedMotion && !saveData) {
      video.defaultMuted = true;
      video.muted = true;
      video.src = PROJECT_INFO.media.heroBgVideoUrl;
      video.play().catch(() => {});
    }
    return () => window.cancelAnimationFrame(id);
  }, [prefersReducedMotion]);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const contentY = useSpring(useTransform(scrollYProgress, [0, 1], [0, -60]), { stiffness: 110, damping: 26 });
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const cardRotate = useSpring(useTransform(scrollYProgress, [0, 1], [-14, 4]), { stiffness: 90, damping: 22 });
  const cardY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 80]), { stiffness: 90, damping: 22 });

  return (
    <>
      <section
        ref={sectionRef}
        id="hero"
        aria-label="ARTEFINO | THALTEJ overview"
        className="relative min-h-[100svh] flex items-center text-white overflow-hidden bg-transparent"
      >
        {/* Real-time 3D masterplan scene */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(176,141,79,0.22),transparent_60%)]" />
          {sceneReady && (
            <Suspense fallback={null}>
              <HeroScene3D />
            </Suspense>
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0c0b09]/95 via-[#0c0b09]/55 to-transparent lg:from-[#0c0b09]/85 lg:via-[#0c0b09]/20" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0c0b09] to-transparent" />
        </div>

        <motion.div
          style={prefersReducedMotion ? undefined : { y: contentY, opacity: contentOpacity }}
          className="relative z-[2] w-[min(1280px,calc(100%-32px))] sm:w-[min(1280px,calc(100%-48px))] mx-auto pt-[110px] sm:pt-[118px] pb-10 grid lg:grid-cols-[1.08fr_0.92fr] gap-12 lg:gap-8 items-center"
        >
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: LUXURY_EASE }}
              className="inline-flex items-center gap-2.5 af-glass rounded-full pl-2 pr-2 min-[400px]:pr-4 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em]"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#b08d4f] text-[#0c0b09] px-2.5 py-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0c0b09] animate-pulse" />
                Possession shortly
              </span>
              <span className="text-[#e8e2d4] hidden min-[400px]:inline">4 BHK Artistic Homes · Thaltej</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30, rotateX: 18 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 1, delay: 0.18, ease: LUXURY_EASE }}
              style={{ transformPerspective: 1200, transformOrigin: '50% 100%' }}
              className="font-serif font-semibold text-[clamp(44px,6.2vw,92px)] leading-[0.94] text-white mt-7 mb-6 tracking-[-0.02em]"
            >
              Less Density.
              <br />
              More Privacy.
              <br />
              <em className="italic font-medium whitespace-nowrap">ARTEFINO | Thaltej.</em>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.32, ease: LUXURY_EASE }}
              className="font-serif italic text-[clamp(19px,1.7vw,24px)] leading-[1.45] mb-8 text-[#ece6d8] max-w-[560px]"
            >
              &ldquo;{PROJECT_INFO.supportingMessage}&rdquo;
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.42, ease: LUXURY_EASE }}
              className="flex flex-wrap items-center gap-3"
            >
              <Link
                to="/book-site-visit"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full border border-[#b08d4f] bg-[#b08d4f] hover:bg-[#c9a466] text-[#0c0b09] text-[13px] font-bold tracking-[0.06em] transition-all hover:-translate-y-0.5 group"
              >
                <span>Schedule Site Visit</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                to="/project-overview"
                className="af-glass inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full hover:bg-white hover:text-[#0c0b09] text-white text-[13px] font-semibold tracking-[0.06em] transition-all hover:-translate-y-0.5"
              >
                Explore Project
              </Link>
              <button
                type="button"
                onClick={() => onOpenBrochure && onOpenBrochure()}
                className="af-glass inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full hover:bg-white hover:text-[#0c0b09] text-white text-[13px] font-semibold tracking-[0.06em] transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Brochure</span>
              </button>
            </motion.div>

            <p className="text-[11px] text-[#cfc8b8]/80 mt-5 tracking-tight max-w-[560px] break-words">
              <ShieldCheck className="inline w-3.5 h-3.5 mr-1 -mt-0.5 text-[#e3cf9f]" />
              A project by {PROJECT_INFO.developer} · RERA: {PROJECT_INFO.reraNumber}
            </p>
          </div>

          {/* Floating 3D film card */}
          <motion.div
            initial={{ opacity: 0, y: 40, rotateY: -28 }}
            animate={{ opacity: 1, y: 0, rotateY: 0 }}
            transition={{ duration: 1.2, delay: 0.35, ease: LUXURY_EASE }}
            style={{ transformPerspective: 1400 }}
            className="relative w-full max-w-[440px] mx-auto lg:mr-0 lg:ml-auto"
          >
            <motion.div
              style={prefersReducedMotion ? undefined : { rotateY: cardRotate, y: cardY, transformPerspective: 1400 }}
              className="relative"
            >
              <div className="absolute -inset-6 rounded-[36px] bg-[#b08d4f]/25 blur-3xl" aria-hidden="true" />
              <Link
                to="/sample-house"
                aria-label="Watch the furnished sample house film"
                className="relative block af-glass rounded-[28px] p-2.5 group"
              >
                <div className="relative aspect-[4/5] sm:aspect-[16/11] lg:aspect-[5/6] rounded-[20px] overflow-hidden bg-black">
                  <video
                    ref={videoRef}
                    poster={PROJECT_INFO.media.heroBgPosterUrl}
                    muted
                    loop
                    playsInline
                    disableRemotePlayback
                    preload="none"
                    aria-hidden="true"
                    tabIndex={-1}
                    className="w-full h-full object-cover scale-[1.04] group-hover:scale-[1.08] transition-transform duration-[1.2s]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0b09]/85 via-transparent to-transparent" />
                  <div className="absolute left-5 right-5 bottom-5 flex items-end justify-between gap-4">
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-[0.22em] text-[#e3cf9f]">Sample House Ready</span>
                      <strong className="block font-serif text-2xl sm:text-3xl font-medium text-white mt-1">Step inside the home</strong>
                    </div>
                    <span className="shrink-0 w-14 h-14 rounded-full bg-[#b08d4f] text-[#0c0b09] grid place-items-center shadow-[0_0_0_8px_rgba(176,141,79,0.25)] group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                  </div>
                </div>
              </Link>

              {/* Floating location chip */}
              <div className="hidden sm:flex absolute -left-8 top-10 af-glass rounded-2xl px-4 py-3 items-center gap-3 shadow-2xl">
                <MapPin className="w-5 h-5 text-[#e3cf9f]" />
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.18em] text-[#cfc8b8]">Thaltej, Ahmedabad</span>
                  <span className="block text-sm font-semibold">1 Km from Palladium Mall</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Glass stat chips */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: LUXURY_EASE }}
            className="lg:col-span-2 grid grid-cols-2 md:grid-cols-4 gap-3"
          >
            {STATS.map((stat) => (
              <div key={stat.label} className="af-glass rounded-2xl px-5 py-4">
                <strong className="block font-serif text-[clamp(30px,3.2vw,44px)] font-semibold leading-none text-white">
                  {stat.counter ? <AnimatedCounter value={stat.value} /> : stat.value}
                  <sup className="text-[0.42em] text-[#e3cf9f] ml-1">{stat.unit}</sup>
                </strong>
                <span className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.12em] text-[#cfc8b8] block mt-2">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Signature gold marquee */}
      <div
        className="relative z-[2] w-full bg-gradient-to-r from-[#8f7038] via-[#b08d4f] to-[#8f7038] text-[#0c0b09] overflow-hidden py-[16px] whitespace-nowrap"
        aria-hidden="true"
      >
        <div className="animate-marquee font-serif text-[22px] sm:text-[24px] italic">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-12 mx-6">
              <span>{item}</span>
              <span className="not-italic text-sm opacity-60">✦</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
};

export default HeroSection;
