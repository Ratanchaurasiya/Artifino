import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Phone } from 'lucide-react';
import BrandLogo from '../brand/brand-logo';
import { PROJECT_INFO } from '../../data/artefino.data';
import { normalizePath } from '../../config/routes.config';
import { useModalBehavior } from '../../hooks/use-modal-behavior';

const PROJECT_LINKS = [
  { name: 'Project Overview', to: '/project-overview', hint: '11 storeys · 165 residences' },
  { name: 'Highlights', to: '/highlights', hint: '12 signature features' },
  { name: 'Floor Plans', to: '/floor-plans', hint: 'Type A, B & C unit plans' },
  { name: 'Sample House', to: '/sample-house', hint: 'Furnished & naked tours' },
];

const NAV_ITEMS = [
  { name: 'Home', to: '/' },
  { name: 'About', to: '/about' },
  { name: 'Project', children: PROJECT_LINKS },
  { name: 'Amenities', to: '/amenities' },
  { name: 'Gallery', to: '/gallery' },
  { name: 'Videos', to: '/videos' },
  { name: 'Location', to: '/location' },
  { name: 'Contact', to: '/contact' },
];

const MOBILE_LINKS = [
  { name: 'Home', to: '/' },
  { name: 'About', to: '/about' },
  ...PROJECT_LINKS,
  { name: 'Amenities', to: '/amenities' },
  { name: 'Gallery', to: '/gallery' },
  { name: 'Videos', to: '/videos' },
  { name: 'Location', to: '/location' },
  { name: 'Contact', to: '/contact' },
];

function ProjectMenu({ items, currentPath }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const closeTimer = useRef(null);
  const isActive = items.some((item) => item.to === currentPath);

  const [lastPath, setLastPath] = useState(currentPath);
  if (lastPath !== currentPath) {
    setLastPath(currentPath);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (!wrapperRef.current?.contains(event.target)) setOpen(false);
    };
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        wrapperRef.current?.querySelector('button')?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const openNow = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const closeSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 140);
  };

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
      onBlur={(event) => {
        if (!wrapperRef.current?.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="nav-project-menu"
        onClick={() => setOpen((value) => !value)}
        className={`relative inline-flex items-center gap-1 py-1.5 bg-transparent border-0 cursor-pointer whitespace-nowrap text-inherit font-inherit transition-opacity ${
          isActive ? 'opacity-100 font-semibold' : 'opacity-85 hover:opacity-100'
        }`}
      >
        <span>Project</span>
        <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        <span
          className={`absolute left-0 bottom-0 h-[1.5px] w-full bg-[#b08d4f] transition-transform duration-300 ${
            isActive ? 'scale-x-100 origin-left' : 'scale-x-0 origin-right'
          }`}
        />
      </button>

      <div
        id="nav-project-menu"
        className={`absolute left-1/2 top-full -translate-x-1/2 pt-3 transition-all duration-200 ${
          open ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1 pointer-events-none'
        }`}
      >
        <ul className="w-[260px] list-none m-0 p-2 rounded-2xl bg-[#15130f] text-[#f4efe6] border border-white/10 shadow-[0_24px_50px_-20px_rgba(20,19,15,0.35)]">
          {items.map((item) => {
            const active = item.to === currentPath;
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`block rounded-xl px-3.5 py-2.5 no-underline transition-colors ${
                    active ? 'bg-[#b08d4f]/15' : 'hover:bg-white/[0.06]'
                  }`}
                >
                  <span className={`block text-[13px] ${active ? 'font-semibold text-[#d9bf86]' : 'font-semibold'}`}>
                    {item.name}
                  </span>
                  <span className="block text-[11px] text-[#a8a194] mt-0.5 font-normal">{item.hint}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default function Navbar() {
  const { pathname } = useLocation();
  const currentPath = normalizePath(pathname);
  const isHomeRoute = currentPath === '/';

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const headerRef = useRef(null);
  const drawerRef = useRef(null);
  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);
  // Trap focus within the header while the drawer is open so the close button stays reachable
  useModalBehavior(mobileMenuOpen, closeMobileMenu, { containerRef: headerRef });

  // Close the drawer whenever the route changes (back/forward buttons included)
  const [menuPath, setMenuPath] = useState(currentPath);
  if (menuPath !== currentPath) {
    setMenuPath(currentPath);
    setMobileMenuOpen(false);
  }

  // Close the drawer if the viewport grows into the desktop layout
  useEffect(() => {
    if (!mobileMenuOpen || typeof window === 'undefined') return undefined;
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (event) => {
      if (event.matches) setMobileMenuOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [mobileMenuOpen]);

  // Transparent white-text header ONLY over the Home dark video hero before scrolling
  const isLightHeader = !mobileMenuOpen && (scrolled || !isHomeRoute);

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-[100] text-white pt-2.5 sm:pt-3.5 transition-all duration-300"
    >
      <div
        className={`w-[min(1320px,calc(100%-20px))] sm:w-[min(1320px,calc(100%-40px))] mx-auto flex items-center justify-between gap-3 xl:gap-5 rounded-full pl-4 sm:pl-6 pr-2 sm:pr-2.5 transition-all duration-500 ${
          isLightHeader ? 'af-glass bg-[#0c0b09]/55 h-[62px] sm:h-[66px]' : 'border border-transparent h-[70px] sm:h-[76px]'
        }`}
      >
        {/* Official ARTEFINO + Advaitya Projects Lockup */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2 sm:gap-2.5 shrink-0 text-left relative z-20 p-0 m-0 leading-none no-underline"
          aria-label="ARTEFINO | THALTEJ & Advaitya Projects home"
        >
          <BrandLogo
            layout="horizontal"
            variant="light"
            className="block h-[22px] sm:h-[26px] xl:h-[28px] w-auto shrink-0"
          />
          <span
            aria-hidden="true"
            className={`h-5 sm:h-6 w-px shrink-0 bg-white/25`}
          />
          <img
            src={PROJECT_INFO.media.partnerLogoUrl}
            alt="Advaitya Projects"
            className={`block h-[13px] sm:h-[16px] xl:h-[18px] w-auto object-contain shrink-0 transition-[filter] duration-300 ${
              'brightness-0 invert opacity-90'
            }`}
          />
        </Link>

        {/* Center Flat Direct Desktop Navigation */}
        <nav
          className="hidden lg:flex flex-1 justify-center items-center gap-2.5 xl:gap-3.5 text-[11px] xl:text-[12px] font-medium tracking-[0.02em]"
          aria-label="Primary Navigation"
        >
          {NAV_ITEMS.map((item) =>
            item.children ? (
              <ProjectMenu key={item.name} items={item.children} currentPath={currentPath} />
            ) : (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1.5 no-underline transition-opacity whitespace-nowrap shrink-0 ${
                  isActive ? 'opacity-100 font-semibold' : 'opacity-85 hover:opacity-100'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.name}</span>
                  <span
                    className={`absolute left-0 bottom-0 h-[1.5px] w-full bg-[#b08d4f] transition-transform duration-300 ${
                      isActive ? 'scale-x-100 origin-left' : 'scale-x-0 origin-right'
                    }`}
                  />
                </>
              )}
            </NavLink>
            ),
          )}
        </nav>

        {/* Right Actions: Phone + Book Site Visit Pill + Mobile Hamburger */}
        <div className="flex items-center gap-2.5 xl:gap-3 shrink-0">
          <a
            href={PROJECT_INFO.contact.phoneHref}
            className="hidden xl:flex items-center gap-1.5 text-[12px] font-semibold whitespace-nowrap no-underline hover:text-[#b08d4f] transition-colors"
            aria-label={`Call ${PROJECT_INFO.contact.phoneShortDisplay}`}
          >
            <Phone className="w-3.5 h-3.5 stroke-[1.7] shrink-0" />
            <span>{PROJECT_INFO.contact.phoneShortDisplay}</span>
          </a>

          <Link
            to="/book-site-visit"
            onClick={() => setMobileMenuOpen(false)}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full border border-[#b08d4f] bg-[#b08d4f] hover:bg-[#c9a466] hover:border-[#c9a466] text-[#0c0b09] text-[11.5px] font-bold tracking-[0.05em] no-underline transition-all hover:-translate-y-0.5 whitespace-nowrap"
          >
            Book Site Visit
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            className="lg:hidden w-11 h-11 grid place-items-center bg-transparent border-0 cursor-pointer relative z-20"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <div className="space-y-[5px]">
              <span
                className={`block w-[22px] h-[1.5px] bg-current transition-transform duration-300 ${
                  mobileMenuOpen ? 'translate-y-[6.5px] rotate-45' : ''
                }`}
              />
              <span
                className={`block w-[22px] h-[1.5px] bg-current transition-opacity duration-300 ${
                  mobileMenuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`block w-[22px] h-[1.5px] bg-current transition-transform duration-300 ${
                  mobileMenuOpen ? '-translate-y-[6.5px] -rotate-45' : ''
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Fullscreen Dark Obsidian Mobile Drawer */}
      <div
        id="mobile-menu"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!mobileMenuOpen}
        inert={!mobileMenuOpen}
        className={`lg:hidden fixed inset-0 h-[100dvh] bg-[#0c0b09]/97 backdrop-blur-2xl text-white flex flex-col justify-center items-center px-6 pt-24 pb-10 overflow-y-auto overscroll-contain transition-all duration-300 z-[-1] ${
          mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-x-6 gap-y-1 max-w-md w-full text-center">
          {MOBILE_LINKS.map((item, idx) => {
            const isActive = currentPath === item.to;
            return (
              <Link
                key={item.to}
                data-autofocus={idx === 0 ? true : undefined}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-serif text-[21px] sm:text-[25px] font-medium py-2 leading-tight no-underline transition-colors ${
                  isActive ? 'text-[#e3cf9f]' : 'text-white hover:text-[#e3cf9f]'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="pt-7 flex flex-col items-center gap-3">
          <a
            href={PROJECT_INFO.contact.phoneHref}
            className="text-sm font-semibold text-[#e3cf9f] tracking-wider"
          >
            {PROJECT_INFO.contact.phoneDisplay}
          </a>
          <Link
            to="/book-site-visit"
            onClick={() => setMobileMenuOpen(false)}
            className="px-7 py-3 rounded-full bg-[#b08d4f] hover:bg-[#c9a466] text-[#0c0b09] text-xs font-bold uppercase tracking-wider transition-colors"
          >
            Book Site Visit
          </Link>
        </div>
      </div>
    </header>
  );
}
