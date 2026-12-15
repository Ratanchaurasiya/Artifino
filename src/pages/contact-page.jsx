import React from 'react';
import { Phone, Mail, MessageCircle, MapPin, ShieldCheck, ArrowUpRight, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/ui/page-header';
import GoogleMapCard from '../components/media/google-map-card';
import SiteVisitSection from '../components/sections/site-visit-section';
import { PROJECT_INFO } from '../data/artefino.data';

export default function ContactPage({ onOpenBrochure, onShowToast }) {
  return (
    <div>
      <PageHeader
        eyebrow="DIRECT HOSPITALITY & SALES DESK · THALTEJ"
        title="Contact"
        accent="ARTEFINO"
        subtitle="Reach our advisory team by phone, email, or WhatsApp for unit availability, 4 BHK floor plans, and private site visit coordination."
        breadcrumbs={[{ label: 'Contact Us' }]}
        actions={[
          { label: 'Book Site Visit', to: '/book-site-visit' },
          { label: 'Request E-Brochure', onClick: () => onOpenBrochure?.(), variant: 'secondary' },
        ]}
      />

      {/* Direct Contact Cards & Interactive Map Overview */}
      <section className="py-16 sm:py-20 bg-transparent border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href={PROJECT_INFO.contact.phoneHref}
              className="p-6 rounded-[18px] bg-[#15130f] border border-white/10 hover:border-[#b08d4f] transition-all space-y-3"
            >
              <div className="w-11 h-11 rounded-full bg-[#b08d4f]/15 text-[#d9bf86] flex items-center justify-center">
                <Phone className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-[#b08d4f] block">
                Direct Telephone
              </span>
              <strong className="font-serif text-xl text-[#f4efe6] block">
                {PROJECT_INFO.contact.phoneDisplay}
              </strong>
              <span className="text-xs text-[#a8a194] block">Call for immediate assistance</span>
            </a>

            <a
              href={PROJECT_INFO.contact.emailHref}
              className="p-6 rounded-[18px] bg-[#15130f] border border-white/10 hover:border-[#b08d4f] transition-all space-y-3"
            >
              <div className="w-11 h-11 rounded-full bg-[#b08d4f]/15 text-[#d9bf86] flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-[#b08d4f] block">
                Official Email
              </span>
              <strong className="font-serif text-xl text-[#f4efe6] block break-all">
                {PROJECT_INFO.contact.email}
              </strong>
              <span className="text-xs text-[#a8a194] block">Brochures, plans &amp; enquiries</span>
            </a>

            <a
              href={PROJECT_INFO.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-[18px] bg-[#15130f] border border-white/10 hover:border-[#b08d4f] transition-all space-y-3"
            >
              <div className="w-11 h-11 rounded-full bg-[#b08d4f]/15 text-[#d9bf86] flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-[#b08d4f] block">
                WhatsApp Desk
              </span>
              <strong className="font-serif text-xl text-[#f4efe6] block">
                Instant Chat ↗
              </strong>
              <span className="text-xs text-[#a8a194] block">Share preferences &amp; directions</span>
            </a>

            <a
              href={PROJECT_INFO.media.brochurePdfUrl}
              download={PROJECT_INFO.media.brochureFileName}
              className="p-6 rounded-[18px] bg-[#15130f] border border-white/10 hover:border-[#b08d4f] transition-all space-y-3"
            >
              <div className="w-11 h-11 rounded-full bg-[#b08d4f]/15 text-[#d9bf86] flex items-center justify-center">
                <FileText className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-[#b08d4f] block">
                Official Dossier
              </span>
              <strong className="font-serif text-xl text-[#f4efe6] block">
                Download 28-Page PDF
              </strong>
              <span className="text-xs text-[#a8a194] block">Plans, podium &amp; specifications</span>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7">
              <GoogleMapCard />
            </div>
            <div className="lg:col-span-5 p-6 sm:p-8 rounded-[18px] bg-[#15130f] border border-white/10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#b08d4f]">
                  <MapPin className="w-4 h-4" />
                  <span>Site Office Address</span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#f4efe6]">
                  ARTEFINO | THALTEJ
                </h2>
                <p className="text-sm text-[#d6cfc1] leading-relaxed">
                  {PROJECT_INFO.address}
                </p>

                <div className="p-4 rounded-xl bg-[#0c0b09] border border-white/10 flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-[#d9bf86] shrink-0 mt-0.5" />
                  <div className="text-xs text-[#a8a194] break-all">
                    <strong className="text-[#f4efe6] block">Gujarat RERA Registration</strong>
                    <span className="font-mono">{PROJECT_INFO.reraNumber}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={PROJECT_INFO.media.googleMapsShortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#e3cf9f] hover:bg-[#f0dfb4] text-[#0c0b09] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  <span>Open Google Maps</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <Link
                  to="/location"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/10 bg-[#0c0b09] hover:border-[#b08d4f] text-[#f4efe6] text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  <span>Connectivity Guide</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteVisitSection onShowToast={onShowToast} />
    </div>
  );
}
