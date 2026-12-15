import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Phone, Mail } from 'lucide-react';
import Breadcrumbs from '../components/ui/breadcrumbs';
import TypewriterTitle from '../components/ui/typewriter-title';
import { PROJECT_INFO } from '../data/artefino.data';

const TERMS_SECTIONS = [
  { id: 'general-use', title: '1. General Terms of Use' },
  { id: 'visuals-disclaimer', title: '2. Visuals & Specifications Disclaimer' },
  { id: 'due-diligence', title: '3. Site Inspection & Verification' },
  { id: 'intellectual-property', title: '4. Project Assets & Media' },
  { id: 'jurisdiction', title: '5. Governing Law & Jurisdiction' },
];

export default function TermsPage() {
  const [activeSection, setActiveSection] = useState('general-use');

  return (
    <div className="pt-28 sm:pt-32 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <Breadcrumbs items={[{ label: 'Terms & Conditions' }]} />

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-sans font-semibold uppercase tracking-[0.18em] text-[#d9bf86] hover:text-[#f4efe6] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return Home</span>
        </Link>
      </div>

      <div className="bg-[#15130f] border border-white/10 rounded-[18px] p-8 sm:p-12 shadow-sm">
        <div className="max-w-3xl space-y-3">
          <TypewriterTitle
            as="h1"
            className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#f4efe6] tracking-tight block"
          >
            Terms &amp; Conditions
          </TypewriterTitle>
          <p className="text-sm sm:text-base text-[#d6cfc1] font-light leading-relaxed">
            Please review these terms before using the ARTEFINO | THALTEJ project website, watching sample house walkthroughs, or scheduling a site visit.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-6">
          <div className="bg-[#15130f] border border-white/10 rounded-[18px] p-6 space-y-4 shadow-sm">
            <span className="text-[10px] font-sans font-bold uppercase tracking-[0.22em] text-[#d9bf86] block border-b border-white/10 pb-2">
              TERMS SECTIONS
            </span>
            <nav className="space-y-1.5">
              {TERMS_SECTIONS.map((sec) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  onClick={() => setActiveSection(sec.id)}
                  className={`block px-3 py-2 rounded-lg text-xs font-sans transition-colors cursor-pointer ${
                    activeSection === sec.id
                      ? 'bg-[#0c0b09] border-l-2 border-[#b08d4f] text-[#f4efe6] font-semibold'
                      : 'text-[#d6cfc1] hover:text-[#f4efe6] hover:bg-white/[0.07]'
                  }`}
                >
                  {sec.title}
                </a>
              ))}
            </nav>
          </div>

          <div className="bg-[#15130f] border border-white/10 rounded-[18px] p-6 space-y-3 shadow-sm">
            <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#a8a194] block">
              ARTEFINO Project Desk
            </span>
            <div className="space-y-2 pt-1 text-xs">
              <a href={PROJECT_INFO.contact.phoneHref} className="flex items-center gap-2 text-[#f4efe6] hover:text-[#b08d4f] transition-colors">
                <Phone className="w-3.5 h-3.5 text-[#d9bf86]" />
                <span>{PROJECT_INFO.contact.phoneDisplay}</span>
              </a>
              <a href={PROJECT_INFO.contact.emailHref} className="flex items-center gap-2 text-[#f4efe6] hover:text-[#b08d4f] transition-colors">
                <Mail className="w-3.5 h-3.5 text-[#d9bf86]" />
                <span>{PROJECT_INFO.contact.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 bg-[#15130f] border border-white/10 rounded-[18px] p-8 sm:p-12 shadow-sm space-y-10 text-xs sm:text-sm text-[#d6cfc1] leading-relaxed font-light">
          <div className="p-4 bg-[#0c0b09] border border-white/10 rounded-xl text-xs text-[#d6cfc1] font-sans space-y-1">
            <p>
              By accessing this website, you agree to comply with these Terms &amp; Conditions governing the digital presentation of ARTEFINO | THALTEJ by <strong className="text-[#f4efe6]">{PROJECT_INFO.developerFull}</strong>.
            </p>
            <p className="font-mono text-[11px] text-[#a8a194]">
              Gujarat RERA: {PROJECT_INFO.reraNumber}
            </p>
          </div>

          <section id="general-use" className="space-y-3 pt-2">
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#f4efe6]">
              1. General Terms of Use &amp; Statutory Charges
            </h2>
            <p>
              The information provided on this website is intended for 4 BHK residential project orientation, sample house tour scheduling, and enquiry assistance for ARTEFINO | THALTEJ. Stamp duty, registration charges, legal documentation charges, GST, maintenance deposit, Torrent Power charges, and any additional charges levied by the government or local authority during or after completion shall be borne separately by the buyer.
            </p>
          </section>

          <section id="visuals-disclaimer" className="space-y-3 pt-6 border-t border-white/10">
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#f4efe6]">
              2. Visuals &amp; Specifications Disclaimer
            </h2>
            <p>
              The brochure and model are not part of any legal documents. All dimensions and measurements indicated are unfinished and approximate. Photographs, 3D renders, and artistic impressions are for reference only; the actual building may vary from representations in the brochure. Internal changes, if requested, shall require prior permission and are chargeable in advance; changes in external elevation are not permitted. The developer reserves all rights for alteration, modification, or improvement in specifications, dimensions, and planning, which shall be binding on all parties.
            </p>
          </section>

          <section id="due-diligence" className="space-y-3 pt-6 border-t border-white/10">
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#f4efe6]">
              3. Site Inspection &amp; Verification
            </h2>
            <p>
              This presentation does not constitute an advertisement, offer, invitation, or commitment of any nature under RERA. Recipients are advised to appraise themselves of all necessary information and visit Artefino Road, Next to Prime Street Bungalows, Near Zydus Cancer Hospital, Thaltej, Ahmedabad - 380059 prior to making any purchase decision. Irregular payments may attract interest or lead to cancellation of booking.
            </p>
          </section>

          <section id="intellectual-property" className="space-y-3 pt-6 border-t border-white/10">
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#f4efe6]">
              4. Project Assets &amp; Premises Conduct
            </h2>
            <p>
              Business practices leading to pollution or causing material damage to the building or members are not allowed on the premises. All architectural plans, renders, and walkthroughs published on this site belong to {PROJECT_INFO.developerFull} (ARTEFINO | THALTEJ) and may not be reproduced commercially without authorization.
            </p>
          </section>

          <section id="jurisdiction" className="space-y-3 pt-6 border-t border-white/10">
            <h2 className="text-lg sm:text-xl font-serif font-bold text-[#f4efe6]">
              5. Governing Law &amp; Jurisdiction
            </h2>
            <p>
              All specifications shall be governed solely by the final agreement executed between the parties. Subject to Ahmedabad Jurisdiction — T&amp;C Apply.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
