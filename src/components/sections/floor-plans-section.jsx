import React, { useCallback, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { ZoomIn, ZoomOut, Maximize2, X, ArrowUpRight, FileText, Download } from 'lucide-react';
import { MotionCard, ScrollScaleFrame } from '../ui/motion-primitives';
import { PROJECT_INFO, RESIDENCE_BLUEPRINTS } from '../../data/artefino.data';
import { useModalBehavior } from '../../hooks/use-modal-behavior';

export default function FloorPlansSection({ onOpenBrochure }) {
  const [activePlanId, setActivePlanId] = useState(RESIDENCE_BLUEPRINTS[0].id);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activePlan = RESIDENCE_BLUEPRINTS.find((p) => p.id === activePlanId) || RESIDENCE_BLUEPRINTS[0];

  const handlePlanChange = (id) => {
    if (id === activePlanId) return;
    setActivePlanId(id);
    setZoom(1);
  };

  const zoomDialogRef = useRef(null);
  const closeFullscreen = useCallback(() => setIsFullscreen(false), []);
  useModalBehavior(isFullscreen, closeFullscreen, {
    containerRef: zoomDialogRef,
    onKeyDown: (event) => {
      if (event.key === '+' || event.key === '=') setZoom((z) => Math.min(3, Number((z + 0.35).toFixed(2))));
      if (event.key === '-') setZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))));
    },
  });

  return (
    <section id="floor-plans" className="py-20 sm:py-28 relative bg-transparent border-t border-white/10">
      <div className="w-[min(1200px,calc(100%-32px))] sm:w-[min(1200px,calc(100%-48px))] mx-auto space-y-12">
        {/* Section Head */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="editorial-eyebrow text-[12px] font-sans font-bold uppercase tracking-[0.24em] text-[#b08d4f]">
              Official Brochure Drawings · Blocks A to I
            </span>
            <h2 className="font-serif font-semibold text-[clamp(36px,4.6vw,58px)] leading-[1.05] text-[#f4efe6] mt-3.5 mb-0">
              Floor plans &amp; <em className="italic text-[#b08d4f] font-medium">4 BHK unit plans</em>
            </h2>
          </div>
          <p className="max-w-[440px] text-[#a8a194] text-sm sm:text-base m-0 leading-relaxed">
            Inspect verified brochure plans — Unit Plans Type A, B &amp; C alongside the 43,200 sq. ft. First Floor Podium, Typical Floor, Ground Floor, and Basement Parking.
          </p>
        </div>

        {/* 2-Col Floor Grid with Scroll Scale */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-12 items-start">
          {/* Left Real Brochure Blueprint Card */}
          <ScrollScaleFrame className="bg-[#15130f] border border-white/10 rounded-[18px] p-4 sm:p-[18px]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div
                className="inline-flex flex-wrap gap-1 bg-[#0c0b09] border border-white/10 rounded-full p-1"
                role="group"
                aria-label="Floor and unit plan selector"
              >
                {RESIDENCE_BLUEPRINTS.map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    aria-pressed={activePlanId === plan.id}
                    onClick={() => handlePlanChange(plan.id)}
                    className={`px-3 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer ${activePlanId === plan.id
                      ? 'bg-[#e3cf9f] text-[#0c0b09]'
                      : 'text-[#a8a194] hover:text-[#f4efe6]'
                      }`}
                  >
                    {plan.tabLabel}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setIsFullscreen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 bg-[#0c0b09] hover:border-[#b08d4f] text-xs font-semibold text-[#f4efe6] transition-colors cursor-pointer shrink-0"
                aria-label="Zoom fullscreen plan"
              >
                <Maximize2 className="w-3.5 h-3.5 text-[#d9bf86]" />
                <span>Zoom Plan</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsFullscreen(true)}
              aria-label={`Open ${activePlan.title} in fullscreen zoom`}
              className="relative w-full aspect-[16/9] sm:aspect-[4/3] rounded-[12px] overflow-hidden bg-white block cursor-zoom-in focus:outline-none border border-white/10"
            >
              <img
                src={activePlan.image}
                alt={activePlan.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain bg-white"
              />
            </button>

            <small className="block text-center text-[#a8a194] text-xs mt-3">
              {activePlan.subtitle} — click drawing to inspect dimensions in fullscreen zoom
            </small>
          </ScrollScaleFrame>

          {/* Right Room Details Panel */}
          <div>
            <span className="editorial-eyebrow text-[12px] font-sans font-bold uppercase tracking-[0.24em] text-[#b08d4f]">
              {PROJECT_INFO.fullTitle}
            </span>
            <h3 className="font-serif font-semibold text-[clamp(30px,3.2vw,42px)] leading-[1.08] text-[#f4efe6] mt-3.5 mb-2.5">
              {activePlan.title}
            </h3>
            <p className="text-sm sm:text-base text-[#a8a194] leading-relaxed m-0">
              {activePlan.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-6">
              {activePlan.roomDimensions.map((dim, idx) => (
                <MotionCard
                  key={dim.label}
                  delay={idx * 0.04}
                  hoverY={-3}
                  className="bg-[#15130f] border border-white/10 hover:border-[#b08d4f] rounded-[12px] px-[18px] py-3.5 transition-colors"
                >
                  <span className="block text-[11px] uppercase tracking-[0.14em] text-[#a8a194] mb-0.5">
                    {dim.label}
                  </span>
                  <strong className="text-sm sm:text-[15px] font-semibold text-[#f4efe6]">{dim.size}</strong>
                </MotionCard>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/book-site-visit"
                onClick={(e) => {
                  const el = document.getElementById('site-visit');
                  if (el) {
                    e.preventDefault();
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className="inline-flex items-center justify-center gap-2.5 px-[26px] py-[15px] rounded-full border border-[#b08d4f] bg-[#b08d4f] hover:bg-[#c9a466] hover:border-[#c9a466] text-[#0c0b09] text-[13px] font-bold tracking-[0.06em] transition-all hover:-translate-y-0.5 group"
              >
                <span>Schedule Site Visit</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <a
                href={PROJECT_INFO.media.brochurePdfUrl}
                download={PROJECT_INFO.media.brochureFileName}
                className="inline-flex items-center justify-center gap-2 px-[22px] py-[15px] rounded-full border border-white/10 bg-[#15130f] hover:border-[#e3cf9f] text-[#f4efe6] text-[13px] font-semibold tracking-[0.06em] transition-colors"
              >
                <Download className="w-4 h-4 text-[#d9bf86]" />
                <span>Download PDF Plans</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenBrochure && onOpenBrochure()}
                className="inline-flex items-center justify-center gap-2 px-[20px] py-[15px] rounded-full border border-white/10 bg-[#15130f] hover:border-[#b08d4f] text-[#f4efe6] text-[13px] font-semibold tracking-[0.06em] transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#d9bf86]" />
                <span>Enquire Now</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Blueprint Zoom Modal */}
      {isFullscreen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="modal-backdrop-overlay"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsFullscreen(false);
            }}
            role="dialog"
            aria-modal="true"
            aria-label={`${activePlan.title} Fullscreen Preview`}
          >
            <div
              ref={zoomDialogRef}
              className="relative w-full max-w-6xl rounded-2xl bg-white/[0.05] border border-white/10 shadow-2xl overflow-hidden flex flex-col max-h-[92dvh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-3.5 bg-white/[0.04] border-b border-white/10">
                <div>
                  <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-[#b08d4f] block">
                    ARTEFINO | THALTEJ • OFFICIAL BROCHURE PLAN
                  </span>
                  <h4 className="text-base font-serif font-bold text-[#f4efe6]">{activePlan.title}</h4>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))))}
                    disabled={zoom <= 1}
                    className="w-9 h-9 grid place-items-center rounded-full bg-white/[0.05] border border-white/10 text-[#f4efe6] hover:border-[#b08d4f] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    aria-label="Zoom out"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-semibold px-1 min-w-[3.25rem] text-center tabular-nums" aria-live="polite">{Math.round(zoom * 100)}%</span>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(3, Number((z + 0.35).toFixed(2))))}
                    disabled={zoom >= 3}
                    className="w-9 h-9 grid place-items-center rounded-full bg-white/[0.05] border border-white/10 text-[#f4efe6] hover:border-[#b08d4f] cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                    aria-label="Zoom in"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsFullscreen(false)}
                    className="w-9 h-9 grid place-items-center rounded-full bg-[#e3cf9f] text-[#0c0b09] hover:bg-[#f0dfb4] cursor-pointer ml-1"
                    aria-label="Close fullscreen preview"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="flex-1 overflow-auto overscroll-contain p-4 sm:p-6 bg-white/[0.04] flex">
                {/* Width-based zoom keeps every edge of the drawing reachable by scrolling */}
                <div
                  style={{ width: `${zoom * 100}%`, maxWidth: zoom > 1 ? 'none' : undefined }}
                  className="m-auto shrink-0 max-w-5xl transition-[width] duration-200 bg-white rounded-xl overflow-hidden border border-white/10"
                >
                  <img
                    src={activePlan.image}
                    alt={activePlan.title}
                    decoding="async"
                    className="w-full h-auto block"
                  />
                </div>
              </div>
            </div>
          </div>,
          document.getElementById('modal-root') || document.body
        )}
    </section>
  );
}
