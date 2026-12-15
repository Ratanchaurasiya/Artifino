import React, { useState } from 'react';
import { Phone, MapPin, Mail, Send, CheckCircle2, MessageCircle, AlertCircle, Calendar, Loader2, ChevronDown, Clock } from 'lucide-react';
import TypewriterTitle from '../ui/typewriter-title';
import { MotionCard, MotionItem } from '../ui/motion-primitives';
import { PROJECT_INFO } from '../../data/artefino.data';
import {
  isDuplicateSiteVisit,
  saveSiteVisitRecord,
} from '../../services/enquiry.service';
import { submitLead } from '../../services/lead-delivery.service';
import {
  isValidEmail,
  isValidIndianMobile,
  normalizeIndianMobile,
} from '../../utils/validation';

function getTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function SiteVisitSection({ onShowToast }) {
  const todayIso = getTodayIso();

  const [formData, setFormData] = useState({
    fullName: '',
    mobile: '',
    email: '',
    visitDate: todayIso,
    bhk: '4 BHK Residence',
    budget: 'Site Visit & Sample House Tour',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [showMoreOptions, setShowMoreOptions] = useState(false);

  const validate = () => {
    const nextErrors = {};
    const nameTrimmed = formData.fullName.trim();
    if (nameTrimmed.length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }

    const mobileNormalized = normalizeIndianMobile(formData.mobile);
    if (!isValidIndianMobile(mobileNormalized)) {
      nextErrors.mobile = 'Enter a valid 10-digit Indian mobile number (e.g. 6358226905).';
    }

    if (formData.email.trim() && !isValidEmail(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.visitDate) {
      nextErrors.visitDate = 'Please select your preferred site visit date.';
    } else if (formData.visitDate < todayIso) {
      nextErrors.visitDate = 'Site visit date cannot be in the past.';
    }

    if (!String(formData.bhk || '').trim()) {
      nextErrors.bhk = 'Please select your unit preference.';
    }

    if (!String(formData.budget || '').trim()) {
      nextErrors.budget = 'Please select your enquiry focus.';
    }

    setErrors(nextErrors);
    const hasExpandedError = Boolean(
      nextErrors.email || nextErrors.visitDate || nextErrors.bhk || nextErrors.budget,
    );
    if (hasExpandedError) {
      setShowMoreOptions(true);
    }
    return { valid: Object.keys(nextErrors).length === 0, mobileNormalized };
  };

  const buildWhatsAppUrl = (record = submittedRecord) => {
    const source = record || formData;
    const text = [
      'Hello ARTEFINO | THALTEJ Team,',
      'I would like to schedule a site visit and get more details.',
      source.fullName ? `Name: ${String(source.fullName).trim()}` : null,
      source.mobile ? `Mobile: ${String(source.mobile).trim()}` : null,
      source.visitDate ? `Preferred Date: ${source.visitDate}` : null,
      source.bhk ? `Configuration: ${source.bhk}` : null,
      source.budget ? `Purpose: ${source.budget}` : null,
      source.message ? `Message: ${String(source.message).trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/${PROJECT_INFO.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmitError('');

    const { valid, mobileNormalized } = validate();
    if (!valid) {
      if (onShowToast) onShowToast('Please review the highlighted fields in the form.', 'error');
      return;
    }

    if (isDuplicateSiteVisit(mobileNormalized, formData.visitDate, formData.bhk)) {
      const dupMsg =
        `A site visit request with this mobile number and date/preference was already submitted. Call ${PROJECT_INFO.contact.phoneShortDisplay} to modify your appointment.`;
      setSubmitError(dupMsg);
      if (onShowToast) onShowToast(dupMsg, 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const savedRecord = saveSiteVisitRecord({
        project: PROJECT_INFO.fullTitle,
        fullName: formData.fullName.trim(),
        mobile: `+91${mobileNormalized}`,
        email: formData.email.trim(),
        visitDate: formData.visitDate,
        bhk: formData.bhk,
        budget: formData.budget,
        message: formData.message.trim(),
      });

      submitLead('site-visit', savedRecord);
      setSubmittedRecord(savedRecord);
      onShowToast?.(
        `Request received (Ref ${savedRecord.referenceId}). Tap “Confirm on WhatsApp” to lock in your slot.`,
        'success'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="site-visit" className="py-20 sm:py-28 relative bg-gradient-to-b from-transparent via-[#18140d]/80 to-transparent text-[#f3efe6] border-t border-[#26231f]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column */}
          <MotionItem className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <span className="editorial-eyebrow text-[12px] font-sans font-bold uppercase tracking-[0.24em] text-[#b08d4f]">
                BOOK YOUR VISIT · ARTEFINO THALTEJ
              </span>
              <TypewriterTitle
                as="h2"
                className="text-4xl sm:text-5xl font-serif font-semibold text-white tracking-tight block leading-[1.06]"
              >
                See ARTEFINO <em className="italic text-[#e3cf9f] font-medium">in person.</em>
              </TypewriterTitle>
              <p className="text-[#a9a49a] text-sm sm:text-base leading-relaxed max-w-md">
                Schedule a private walkthrough of both our Furnished and 4000 Sq. Ft. Naked 4 BHK Sample Houses at Thaltej — only 1 km from Palladium Mall, with possession shortly.
              </p>
            </div>

            <div className="space-y-3.5 pt-2">
              <a
                href={PROJECT_INFO.media.googleMapsShortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 text-sm text-[#e8e2d4] hover:text-[#e3cf9f] transition-colors group"
              >
                <div className="w-12 h-12 rounded-full border border-[#34302a] bg-transparent group-hover:border-[#b08d4f] flex items-center justify-center shrink-0 text-[#e3cf9f] transition-colors">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="pt-0.5">
                  <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#b08d4f] block font-semibold">
                    Site Location (Open Google Map ↗)
                  </span>
                  <p className="text-xs sm:text-sm text-[#d7d1c4] leading-relaxed mt-0.5">
                    {PROJECT_INFO.address}
                  </p>
                </div>
              </a>

              <a
                href={PROJECT_INFO.contact.phoneHref}
                className="flex items-center gap-4 text-sm text-[#e8e2d4] hover:text-[#e3cf9f] transition-colors group"
              >
                <div className="w-12 h-12 rounded-full border border-[#34302a] bg-transparent group-hover:border-[#b08d4f] flex items-center justify-center shrink-0 text-[#e3cf9f] transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#b08d4f] block font-semibold">
                    Call / Site Visit Line
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-white group-hover:text-[#e3cf9f]">
                    {PROJECT_INFO.contact.phoneDisplay} ({PROJECT_INFO.contact.phoneShortDisplay})
                  </span>
                </div>
              </a>

              <a
                href={PROJECT_INFO.contact.emailHref}
                className="flex items-center gap-4 text-sm text-[#e8e2d4] hover:text-[#e3cf9f] transition-colors group"
              >
                <div className="w-12 h-12 rounded-full border border-[#34302a] bg-transparent group-hover:border-[#b08d4f] flex items-center justify-center shrink-0 text-[#e3cf9f] transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#b08d4f] block font-semibold">
                    Official Email
                  </span>
                  <span className="text-sm font-medium text-white group-hover:text-[#e3cf9f]">
                    {PROJECT_INFO.contact.email}
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4 text-sm text-[#e8e2d4]">
                <div className="w-12 h-12 rounded-full border border-[#34302a] bg-transparent flex items-center justify-center shrink-0 text-[#e3cf9f]">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#b08d4f] block font-semibold">
                    Site Visit Availability
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-[#d7d1c4]">
                    {PROJECT_INFO.contact.hours}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={PROJECT_INFO.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex px-6 py-3.5 rounded-full bg-[#1c1a17] border border-[#34302a] hover:border-[#b08d4f] text-white text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] items-center justify-center gap-2.5 transition-colors text-center"
              >
                <MessageCircle className="w-4 h-4 text-[#e3cf9f] shrink-0" />
                <span>Enquire on WhatsApp ({PROJECT_INFO.contact.phoneShortDisplay})</span>
              </a>
            </div>
          </MotionItem>

          {/* Right Column: Warm Paper Enquiry Card */}
          <MotionCard delay={0.08} hoverY={0} className="lg:col-span-7">
            <div className="bg-[#15130f] text-[#f4efe6] rounded-[22px] border border-[#34302a] p-6 sm:p-10 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.65)]">
              <div className="mb-7 border-b border-white/10 pb-4 flex items-center justify-between gap-4">
                <div>
                  <span className="editorial-eyebrow text-[12px] font-sans font-bold uppercase tracking-[0.22em] text-[#b08d4f]">
                    ENQUIRY FORM
                  </span>
                  <h3 className="text-3xl font-serif font-semibold text-[#f4efe6] mt-1.5">
                    Book a site visit
                  </h3>
                </div>
                <Calendar className="w-6 h-6 text-[#b08d4f] shrink-0 hidden sm:block" />
              </div>

              {submitError && (
                <div role="alert" className="mb-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              {!submittedRecord ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="sv-name" className="text-xs font-semibold uppercase tracking-wider text-[#b3ac9e] block">
                        Full Name *
                      </label>
                      <input
                        id="sv-name"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'sv-name-error' : undefined}
                        autoComplete="name"
                        type="text"
                        required
                        placeholder="Your full name"
                        value={formData.fullName}
                        onChange={(e) => {
                          setFormData({ ...formData, fullName: e.target.value });
                          if (errors.fullName) setErrors({ ...errors, fullName: '' });
                        }}
                        className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm text-[#f4efe6] focus:outline-none focus:border-[#b08d4f] focus:bg-white/[0.08] transition-colors"
                      />
                      {errors.fullName && <p id="sv-name-error" role="alert" className="text-[11px] text-red-700">{errors.fullName}</p>}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="sv-mobile" className="text-xs font-semibold uppercase tracking-wider text-[#b3ac9e] block">
                        Mobile Number *
                      </label>
                      <input
                        id="sv-mobile"
                        aria-invalid={Boolean(errors.mobile)}
                        aria-describedby={errors.mobile ? 'sv-mobile-error' : undefined}
                        autoComplete="tel-national"
                        inputMode="tel"
                        maxLength={16}
                        type="tel"
                        required
                        placeholder="e.g. 6358226905"
                        value={formData.mobile}
                        onChange={(e) => {
                          setFormData({ ...formData, mobile: e.target.value });
                          if (errors.mobile) setErrors({ ...errors, mobile: '' });
                        }}
                        className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm text-[#f4efe6] focus:outline-none focus:border-[#b08d4f] focus:bg-white/[0.08] transition-colors"
                      />
                      {errors.mobile && <p id="sv-mobile-error" role="alert" className="text-[11px] text-red-700">{errors.mobile}</p>}
                    </div>
                  </div>

                  {/* Expandable Toggle */}
                  <button
                    type="button"
                    onClick={() => setShowMoreOptions((prev) => !prev)}
                    aria-expanded={showMoreOptions}
                    aria-controls="sv-more-options"
                    className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white/[0.04] border border-dashed border-white/15 hover:border-[#b08d4f] text-xs sm:text-[13px] font-semibold text-[#f4efe6] transition-colors cursor-pointer"
                  >
                    <span>
                      {showMoreOptions
                        ? 'Hide additional preferences'
                        : 'Select Visit Date & Residence Preferences (Optional)'}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#b3ac9e] shrink-0 transition-transform duration-200 ${
                        showMoreOptions ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {showMoreOptions && (
                    <div id="sv-more-options" className="space-y-4 sm:space-y-5 pt-1 border-t border-white/10">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                        <div className="space-y-1.5">
                          <label htmlFor="sv-email" className="text-xs font-semibold uppercase tracking-wider text-[#b3ac9e] block">
                            Email Address
                          </label>
                          <input
                            id="sv-email"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'sv-email-error' : undefined}
                        autoComplete="email"
                            type="email"
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={(e) => {
                              setFormData({ ...formData, email: e.target.value });
                              if (errors.email) setErrors({ ...errors, email: '' });
                            }}
                            className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm text-[#f4efe6] focus:outline-none focus:border-[#b08d4f] focus:bg-white/[0.08] transition-colors"
                          />
                          {errors.email && <p id="sv-email-error" role="alert" className="text-[11px] text-red-700">{errors.email}</p>}
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="sv-focus" className="text-xs font-semibold uppercase tracking-wider text-[#b3ac9e] block">
                            Enquiry Focus *
                          </label>
                          <select
                            id="sv-focus"
                        aria-invalid={Boolean(errors.budget)}
                        aria-describedby={errors.budget ? 'sv-focus-error' : undefined}
                            value={formData.budget}
                            onChange={(e) => {
                              setFormData({ ...formData, budget: e.target.value });
                              if (errors.budget) setErrors({ ...errors, budget: '' });
                            }}
                            className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm text-[#f4efe6] focus:outline-none focus:border-[#b08d4f] focus:bg-white/[0.08] cursor-pointer transition-colors"
                          >
                            <option value="Site Visit & Sample House Tour">Site Visit &amp; Sample House Tour</option>
                            <option value="4 BHK Floor Plans & Pricing">4 BHK Floor Plans &amp; Pricing</option>
                            <option value="Possession & Availability">Possession &amp; Availability</option>
                          </select>
                          {errors.budget && <p id="sv-focus-error" role="alert" className="text-[11px] text-red-700">{errors.budget}</p>}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label htmlFor="sv-date" className="text-xs font-semibold uppercase tracking-wider text-[#b3ac9e] block">
                            Preferred Site Visit Date *
                          </label>
                          <input
                            id="sv-date"
                        aria-invalid={Boolean(errors.visitDate)}
                        aria-describedby={errors.visitDate ? 'sv-date-error' : undefined}
                            type="date"
                            min={todayIso}
                            required
                            value={formData.visitDate}
                            onChange={(e) => {
                              setFormData({ ...formData, visitDate: e.target.value });
                              if (errors.visitDate) setErrors({ ...errors, visitDate: '' });
                            }}
                            className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm text-[#f4efe6] focus:outline-none focus:border-[#b08d4f] focus:bg-white/[0.08] transition-colors"
                          />
                          {errors.visitDate && <p id="sv-date-error" role="alert" className="text-[11px] text-red-700">{errors.visitDate}</p>}
                        </div>

                        <div className="space-y-1.5">
                          <label htmlFor="sv-bhk" className="text-xs font-semibold uppercase tracking-wider text-[#b3ac9e] block">
                            Residence Preference *
                          </label>
                          <select
                            id="sv-bhk"
                        aria-invalid={Boolean(errors.bhk)}
                        aria-describedby={errors.bhk ? 'sv-bhk-error' : undefined}
                            value={formData.bhk}
                            onChange={(e) => {
                              setFormData({ ...formData, bhk: e.target.value });
                              if (errors.bhk) setErrors({ ...errors, bhk: '' });
                            }}
                            className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm text-[#f4efe6] focus:outline-none focus:border-[#b08d4f] focus:bg-white/[0.08] cursor-pointer transition-colors"
                          >
                            <option value="4 BHK Residence">4 BHK Residence</option>
                            <option value={'4 BHK + 21\'7" × 5\' Large Balcony'}>
                              4 BHK + 21&apos;7&quot; × 5&apos; Large Balcony Option
                            </option>
                          </select>
                          {errors.bhk && <p id="sv-bhk-error" role="alert" className="text-[11px] text-red-700">{errors.bhk}</p>}
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="sv-message" className="text-xs font-semibold uppercase tracking-wider text-[#b3ac9e] block">
                          Message / Questions
                        </label>
                        <textarea
                          id="sv-message"
                          rows={3}
                          placeholder="Preferred tour (Furnished or Naked Sample House), floor preference, or questions..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          className="w-full rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3 text-sm text-[#f4efe6] focus:outline-none focus:border-[#b08d4f] focus:bg-white/[0.08] resize-none transition-colors"
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 py-4 px-6 rounded-full bg-[#b08d4f] text-[#0c0b09] text-xs font-bold uppercase tracking-[0.16em] hover:bg-[#c9a466] disabled:opacity-60 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                      <span>{isSubmitting ? 'Submitting…' : 'Request Site Visit'}</span>
                    </button>

                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-4 px-6 rounded-full border border-white/10 bg-white/[0.04] text-[#f4efe6] hover:border-[#b08d4f] hover:text-[#d9bf86] text-xs font-semibold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#b08d4f] shrink-0" />
                      <span>Send via WhatsApp</span>
                    </a>
                  </div>
                </form>
              ) : (
                <div role="status" aria-live="polite" className="p-6 sm:p-8 rounded-2xl bg-white/[0.04] border border-white/10 text-center space-y-5">
                  <div className="w-14 h-14 rounded-full bg-white/[0.05] text-[#b08d4f] border border-white/10 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b08d4f] block">
                      REFERENCE: {submittedRecord.referenceId}
                    </span>
                    <h4 className="text-2xl font-serif font-bold text-[#f4efe6]">
                      Site Visit Request Received
                    </h4>
                    <p className="text-xs sm:text-sm text-[#b3ac9e] max-w-md mx-auto leading-relaxed">
                      Thank you, <strong className="text-[#f4efe6]">{submittedRecord.fullName}</strong>. Your visit to <strong className="text-[#f4efe6]">ARTEFINO | THALTEJ</strong> on{' '}
                      <strong className="text-[#b08d4f]">{submittedRecord.visitDate}</strong> ({submittedRecord.bhk}) has been noted. Send it to our sales desk on WhatsApp or call us to confirm your slot.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#e3cf9f] text-[#0c0b09] text-xs font-semibold uppercase tracking-wider hover:bg-[#f0dfb4] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#e3cf9f]" />
                      <span>Confirm on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="px-6 py-3 rounded-full border border-white/10 bg-white/[0.05] text-xs font-semibold uppercase tracking-wider text-[#b3ac9e] hover:text-[#f4efe6] cursor-pointer"
                    >
                      Book Another Slot
                    </button>
                  </div>
                </div>
              )}
            </div>
          </MotionCard>
        </div>
      </div>
    </section>
  );
}
