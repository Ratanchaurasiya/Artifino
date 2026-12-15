import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowUp, MessageCircle, FileText, Play, Mail, MapPin } from 'lucide-react';
import BrandLogo from '../brand/brand-logo';
import { PROJECT_INFO } from '../../data/artefino.data';

const COPYRIGHT_YEAR = new Date().getFullYear();

export default function Footer({ onOpenBrochure }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const sampleHouseVideo = PROJECT_INFO.media.videos[0];

  return (
    <footer className="relative bg-[#0b0b0a] text-[#d7d1c4] pt-[90px] pb-[110px] lg:pb-[30px] overflow-hidden border-t border-[#26231f]">
      <div className="w-[min(1200px,calc(100%-32px))] sm:w-[min(1200px,calc(100%-48px))] mx-auto relative z-10">
        {/* Footer CTA Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-[30px] pb-[60px] border-b border-[#26231f]">
          <h2 className="font-serif font-semibold text-white text-[clamp(40px,6vw,78px)] leading-[1.04] m-0">
            <span>ARTEFINO</span>
            <br />
            <em className="italic font-medium text-[#e3cf9f]">Thaltej, Ahmedabad.</em>
          </h2>
          <Link
            to="/book-site-visit"
            className="inline-flex items-center justify-center gap-2.5 px-[26px] py-[15px] rounded-full border border-[#b08d4f] bg-[#b08d4f] hover:bg-[#c9a466] hover:border-[#c9a466] text-[#0c0b09] text-[13px] font-bold tracking-[0.06em] transition-all hover:-translate-y-0.5 self-start md:self-auto group"
          >
            <span>Book Site Visit</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* 4-Column Multi-Page Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_0.9fr_1.15fr] gap-10 lg:gap-10 pt-14">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-5">
            <Link
              to="/"
              onClick={scrollToTop}
              className="inline-flex items-center gap-3.5 text-left"
              aria-label="ARTEFINO | THALTEJ home"
            >
              <BrandLogo variant="light" className="h-14 sm:h-16" />
              <span aria-hidden="true" className="h-8 w-px bg-white/25" />
              <img
                src={PROJECT_INFO.media.partnerLogoUrl}
                alt="Advaitya Projects"
                className="h-5 sm:h-6 w-auto object-contain brightness-0 invert"
              />
            </Link>

            <p className="text-[14px] text-[#9d978b] max-w-[360px] leading-relaxed">
              {PROJECT_INFO.sellingProposition}
            </p>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1c1a17] border border-[#2e2b26] text-[#e3cf9f] text-[11px] font-sans uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5 text-[#b08d4f] shrink-0" />
              <span>By {PROJECT_INFO.developer} · {PROJECT_INFO.storeys} · {PROJECT_INFO.possessionStatus}</span>
            </div>
            <p className="text-[11px] text-[#a39d90] font-mono break-all leading-relaxed">
              RERA: {PROJECT_INFO.reraNumber}
            </p>
          </div>

          {/* Column 1: Explore Pages */}
          <div>
            <h4 className="font-sans text-[12px] font-semibold tracking-[0.2em] uppercase text-[#e3cf9f] mb-[18px]">
              Project &amp; Vision
            </h4>
            <div className="grid gap-2.5 text-[14px] text-[#9d978b]">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Project Overview', to: '/project-overview' },
                { label: 'Project Highlights', to: '/highlights' },
                { label: '43,200 Sq. Ft. Amenities', to: '/amenities' },
                { label: 'Location & Connectivity', to: '/location' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-left hover:text-[#e3cf9f] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 2: Residences & Media */}
          <div>
            <h4 className="font-sans text-[12px] font-semibold tracking-[0.2em] uppercase text-[#e3cf9f] mb-[18px]">
              Homes &amp; Media
            </h4>
            <div className="grid gap-2.5 text-[14px] text-[#9d978b]">
              {[
                { label: 'Sample House Tours', to: '/sample-house' },
                { label: 'Floor Plans & Specs', to: '/floor-plans' },
                { label: 'Architectural Gallery', to: '/gallery' },
                { label: 'Walkthrough Videos', to: '/videos' },
                { label: 'Contact Us', to: '/contact' },
                { label: 'Book Site Visit', to: '/book-site-visit' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-left hover:text-[#e3cf9f] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Address & Contact Column */}
          <div className="space-y-4">
            <h4 className="font-sans text-[12px] font-semibold tracking-[0.2em] uppercase text-[#e3cf9f] mb-[18px]">
              Site Address &amp; Contact
            </h4>
            <div className="grid gap-2 text-[14px] text-[#9d978b]">
              <p className="m-0 leading-relaxed">{PROJECT_INFO.address}</p>
              <a href={PROJECT_INFO.contact.phoneHref} className="hover:text-[#e3cf9f] transition-colors font-semibold text-white">
                Call: {PROJECT_INFO.contact.phoneDisplay}
              </a>
              <a href={PROJECT_INFO.contact.emailHref} className="inline-flex items-center gap-2 hover:text-[#e3cf9f] transition-colors">
                <Mail className="w-3.5 h-3.5 text-[#b08d4f]" />
                <span>{PROJECT_INFO.contact.email}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={PROJECT_INFO.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1c1a17] border border-[#2e2b26] hover:border-[#b08d4f] text-xs font-sans uppercase tracking-[0.14em] text-white hover:text-[#e3cf9f] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#b08d4f]" />
                <span>WhatsApp ↗</span>
              </a>

              <Link
                to="/videos"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1c1a17] border border-[#2e2b26] hover:border-[#b08d4f] text-xs font-sans uppercase tracking-[0.14em] text-white hover:text-[#e3cf9f] transition-colors"
              >
                <Play className="w-3.5 h-3.5 text-[#b08d4f]" />
                <span>Sample Video</span>
              </Link>

              <a
                href={sampleHouseVideo.url}
                download
                className="hidden"
                aria-hidden="true"
              >
                Video
              </a>

              <a
                href={PROJECT_INFO.media.brochurePdfUrl}
                download={PROJECT_INFO.media.brochureFileName}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1c1a17] border border-[#2e2b26] hover:border-[#b08d4f] text-xs font-sans uppercase tracking-[0.14em] text-white hover:text-[#e3cf9f] transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-[#b08d4f]" />
                <span>Download PDF</span>
              </a>

              <button
                type="button"
                onClick={() => onOpenBrochure && onOpenBrochure()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1c1a17] border border-[#2e2b26] hover:border-[#b08d4f] text-xs font-sans uppercase tracking-[0.14em] text-white hover:text-[#e3cf9f] transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-[#b08d4f]" />
                <span>Request Plans</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="border-t border-[#26231f] mt-14 pt-6 text-[12px] text-[#a39d90] flex flex-wrap justify-between items-center gap-4">
          <span>
            © {COPYRIGHT_YEAR} ARTEFINO | THALTEJ · A Project by {PROJECT_INFO.developerFull} — {PROJECT_INFO.jurisdiction}.
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/privacy-policy" className="hover:text-[#bbb] transition-colors">
              Privacy Policy
            </Link>
            <span>·</span>
            <Link to="/terms-and-conditions" className="hover:text-[#bbb] transition-colors">
              Terms &amp; Conditions
            </Link>
            <span>·</span>
            <Link to="/logs" className="hover:text-[#bbb] transition-colors">
              Enquiry Logs
            </Link>
            <span>·</span>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 hover:text-[#e3cf9f] transition-colors cursor-pointer"
              aria-label="Scroll back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
