import React, { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Loader2,
  Mail,
  MessageCircle,
  Play,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import { PROJECT_INFO } from '../../data/artefino.data';
import { saveBrochureEnquiryRecord } from '../../services/enquiry.service';
import { isValidEmail, isValidIndianMobile } from '../../utils/validation';
import { useModalBehavior } from '../../hooks/use-modal-behavior';
import { submitLead } from '../../services/lead-delivery.service';

const INITIAL_FORM = {
  fullName: '',
  mobile: '',
  email: '',
  interestedIn: '',
  budget: '4 BHK Residence',
  message: '',
};

export default function BrochureModal({
  isOpen,
  onClose,
  brochureAccess,
  onUnlock,
  onResetAccess,
  onShowToast,
}) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const dialogRef = useRef(null);
  useModalBehavior(isOpen, onClose, { containerRef: dialogRef });

  // Clear stale validation messages each time the dialog is reopened (render-phase reset)
  const [wasOpen, setWasOpen] = useState(isOpen);
  if (wasOpen !== isOpen) {
    setWasOpen(isOpen);
    if (isOpen) {
      setServerError('');
      setFieldErrors({});
    }
  }

  if (!isOpen || typeof document === 'undefined') return null;

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: '' }));
    }
    if (serverError) {
      setServerError('');
    }
  };

  const validateForm = () => {
    const errors = {};
    const trimmedName = formData.fullName.trim();
    const trimmedInterest = formData.interestedIn.trim();

    if (trimmedName.length < 2) {
      errors.fullName = 'Please enter your full name (minimum 2 characters).';
    }
    if (!isValidIndianMobile(formData.mobile)) {
      errors.mobile = 'Please enter a valid 10-digit Indian mobile number.';
    }
    if (!isValidEmail(formData.email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!trimmedInterest) {
      errors.interestedIn = 'Please select what you would like to request.';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitting) return;
    setServerError('');

    if (!validateForm()) return;

    setSubmitting(true);
    try {
      const saved = saveBrochureEnquiryRecord({
        fullName: formData.fullName.trim(),
        mobile: formData.mobile.trim(),
        email: formData.email.trim(),
        interestedIn: formData.interestedIn.trim(),
        budget: formData.budget.trim(),
        message: formData.message.trim(),
        projectName: PROJECT_INFO.fullTitle,
        brochureName: PROJECT_INFO.media.brochureName,
      });
      submitLead('brochure-enquiry', saved);

      onUnlock?.({
        referenceId: saved.referenceId,
        projectName: saved.projectName,
        brochureName: saved.brochureName,
        fullName: saved.fullName,
        email: saved.email,
        interestedIn: saved.interestedIn,
        budget: saved.budget,
        message: saved.message,
        submittedAt: saved.submittedAt,
      });
      setFormData(INITIAL_FORM);
      onShowToast?.(
        `Enquiry recorded (Ref ${saved.referenceId}). Connect via WhatsApp or Email for instant floor plans.`,
        'success'
      );
    } catch {
      setServerError('Unable to save your enquiry details. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleNewEnquiry = () => {
    setServerError('');
    setFieldErrors({});
    onResetAccess?.();
  };

  const isSubmitted = Boolean(brochureAccess?.referenceId);

  const buildWhatsAppLink = () => {
    if (!brochureAccess) return PROJECT_INFO.contact.whatsappHref;
    const text = [
      'Hello ARTEFINO | THALTEJ Team,',
      `Reference: ${brochureAccess.referenceId}`,
      `Name: ${brochureAccess.fullName}`,
      `Request: ${brochureAccess.interestedIn}`,
      brochureAccess.budget ? `Preference: ${brochureAccess.budget}` : null,
      brochureAccess.message ? `Notes: ${brochureAccess.message}` : null,
      'Please share the floor plans and complete project details.',
    ]
      .filter(Boolean)
      .join('\n');
    return `https://wa.me/${PROJECT_INFO.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  const buildMailtoLink = () => {
    if (!brochureAccess) return PROJECT_INFO.contact.emailHref;
    const subject = `ARTEFINO | THALTEJ Enquiry (${brochureAccess.referenceId})`;
    const body = [
      `Reference: ${brochureAccess.referenceId}`,
      `Name: ${brochureAccess.fullName}`,
      `Interest: ${brochureAccess.interestedIn}`,
      brochureAccess.budget ? `Residence Preference: ${brochureAccess.budget}` : null,
      brochureAccess.message ? `Message: ${brochureAccess.message}` : null,
    ]
      .filter(Boolean)
      .join('\n');
    return `mailto:${PROJECT_INFO.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[300] bg-[#050504]/75 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brochure-modal-title"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-2xl m-auto max-h-[94vh] rounded-[18px] bg-[#15130f] border border-white/10 shadow-2xl flex flex-col overflow-hidden transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Warm Paper Header */}
        <div className="flex items-center justify-between gap-3 px-5 sm:px-6 py-4 bg-[#0c0b09] border-b border-white/10 text-[#f4efe6] shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-[#b08d4f]/15 flex items-center justify-center text-[#d9bf86] shrink-0">
              {isSubmitted ? <CheckCircle2 className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#b08d4f] font-bold">
                {isSubmitted ? 'Enquiry Confirmed' : 'Official 4 BHK Project Dossier'}
              </p>
              <h3 id="brochure-modal-title" className="text-base sm:text-lg font-serif text-[#f4efe6] truncate font-semibold">
                {PROJECT_INFO.media.brochureName}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close brochure dialog"
            className="p-2 rounded-full bg-[#15130f] border border-white/10 text-[#a8a194] hover:bg-[#b08d4f] hover:text-white hover:border-[#b08d4f] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body Content */}
        {!isSubmitted ? (
          <div className="p-5 sm:p-7 overflow-y-auto space-y-5 bg-[#15130f]">
            <div className="p-4 rounded-xl bg-white/[0.05] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-[#b08d4f] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-serif text-[#f4efe6] font-medium">
                    Request Floor Plans, Pricing &amp; Availability for ARTEFINO | THALTEJ
                  </p>
                  <p className="text-xs text-[#6f6a60] mt-1 leading-relaxed">
                    Includes details on our 165 exclusive 4 BHK residences, 21&apos;7&quot; × 5&apos; balcony option, 43,200 sq. ft. podium, and possession timeline.
                  </p>
                </div>
              </div>
              <a
                href={PROJECT_INFO.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/10 bg-white/[0.04] hover:border-[#b08d4f] text-[11px] font-semibold text-[#f4efe6] shrink-0 self-start sm:self-center"
              >
                <span>WhatsApp</span>
                <ExternalLink className="w-3 h-3 text-[#b08d4f]" />
              </a>
            </div>

            {serverError && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                <span>{serverError}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="brochure-fullName"
                    className="block text-[11px] font-sans uppercase tracking-[0.16em] text-[#c2bbad] mb-1.5 font-medium"
                  >
                    Full Name <span className="text-[#b84c2b]">*</span>
                  </label>
                  <input
                    id="brochure-fullName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your full name"
                    value={formData.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    aria-invalid={Boolean(fieldErrors.fullName)}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border text-sm text-[#f4efe6] placeholder:text-[#7d776b] focus:outline-none transition-colors ${
                      fieldErrors.fullName
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-white/10 focus:border-[#b08d4f]'
                    }`}
                  />
                  {fieldErrors.fullName && (
                    <p className="text-xs text-red-600 mt-1">{fieldErrors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="brochure-mobile"
                    className="block text-[11px] font-sans uppercase tracking-[0.16em] text-[#c2bbad] mb-1.5 font-medium"
                  >
                    Mobile Number <span className="text-[#b84c2b]">*</span>
                  </label>
                  <input
                    id="brochure-mobile"
                    type="tel"
                    required
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="e.g. 6358226905"
                    value={formData.mobile}
                    onChange={(e) => handleFieldChange('mobile', e.target.value)}
                    aria-invalid={Boolean(fieldErrors.mobile)}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border text-sm text-[#f4efe6] placeholder:text-[#7d776b] focus:outline-none transition-colors ${
                      fieldErrors.mobile
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-white/10 focus:border-[#b08d4f]'
                    }`}
                  />
                  {fieldErrors.mobile && (
                    <p className="text-xs text-red-600 mt-1">{fieldErrors.mobile}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="brochure-email"
                    className="block text-[11px] font-sans uppercase tracking-[0.16em] text-[#c2bbad] mb-1.5 font-medium"
                  >
                    Email Address <span className="text-[#b84c2b]">*</span>
                  </label>
                  <input
                    id="brochure-email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(fieldErrors.email)}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border text-sm text-[#f4efe6] placeholder:text-[#7d776b] focus:outline-none transition-colors ${
                      fieldErrors.email
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-white/10 focus:border-[#b08d4f]'
                    }`}
                  />
                  {fieldErrors.email && (
                    <p className="text-xs text-red-600 mt-1">{fieldErrors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="brochure-interestedIn"
                    className="block text-[11px] font-sans uppercase tracking-[0.16em] text-[#c2bbad] mb-1.5 font-medium"
                  >
                    Interested In <span className="text-[#b84c2b]">*</span>
                  </label>
                  <select
                    id="brochure-interestedIn"
                    required
                    value={formData.interestedIn}
                    onChange={(e) => handleFieldChange('interestedIn', e.target.value)}
                    aria-invalid={Boolean(fieldErrors.interestedIn)}
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border text-sm text-[#f4efe6] focus:outline-none transition-colors cursor-pointer ${
                      fieldErrors.interestedIn
                        ? 'border-red-400 focus:border-red-500'
                        : 'border-white/10 focus:border-[#b08d4f]'
                    }`}
                  >
                    <option value="">Select your requirement</option>
                    {PROJECT_INFO.media.brochureInterests.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.interestedIn && (
                    <p className="text-xs text-red-600 mt-1">{fieldErrors.interestedIn}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="brochure-preference"
                  className="block text-[11px] font-sans uppercase tracking-[0.16em] text-[#c2bbad] mb-1.5 font-medium"
                >
                  Residence Option
                </label>
                <select
                  id="brochure-preference"
                  value={formData.budget}
                  onChange={(e) => handleFieldChange('budget', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 focus:border-[#b08d4f] text-sm text-[#f4efe6] focus:outline-none transition-colors cursor-pointer"
                >
                  <option value="4 BHK Residence">4 BHK Residence (2 Living Areas + 4 Master Bedrooms)</option>
                  <option value={'4 BHK + 21\'7" × 5\' Large Balcony Option'}>
                    4 BHK + 21&apos;7&quot; × 5&apos; Large Balcony Option
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="brochure-message"
                  className="block text-[11px] font-sans uppercase tracking-[0.16em] text-[#c2bbad] mb-1.5 font-medium"
                >
                  Message <span className="text-[#9d978b] font-normal">(Optional)</span>
                </label>
                <textarea
                  id="brochure-message"
                  rows={2}
                  placeholder="Floor preference, sample house tour date, or specific questions..."
                  value={formData.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 focus:border-[#b08d4f] text-sm text-[#f4efe6] placeholder:text-[#7d776b] focus:outline-none transition-colors resize-none"
                />
              </div>

              <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] text-[#6f6a60]">
                  <ShieldCheck className="w-4 h-4 text-[#b08d4f] shrink-0" />
                  Direct contact: {PROJECT_INFO.contact.phoneShortDisplay} · {PROJECT_INFO.contact.email}
                </span>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#b08d4f] hover:bg-[#c9a466] disabled:opacity-60 text-[#0c0b09] text-xs font-sans uppercase tracking-[0.16em] font-bold transition-colors cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Submit Request</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="p-5 sm:p-7 overflow-y-auto space-y-5">
            <div
              role="status"
              className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3"
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-emerald-950">
                  Thank you{brochureAccess.fullName ? `, ${brochureAccess.fullName}` : ''}! Your request has been saved.
                </p>
                <p className="text-xs text-emerald-800 mt-1">
                  Reference ID: <span className="font-mono font-semibold">{brochureAccess.referenceId}</span> •{' '}
                  <span className="font-medium">{brochureAccess.projectName}</span>
                </p>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.05] border border-white/10 space-y-3">
              <span className="inline-block text-[10px] font-sans uppercase tracking-[0.2em] text-[#b08d4f] font-semibold">
                {PROJECT_INFO.fullTitle} • {PROJECT_INFO.locationShort}
              </span>
              <h4 className="font-serif text-lg sm:text-xl text-[#f4efe6]">
                Your Official E-Brochure &amp; Walkthroughs Are Ready
              </h4>
              <p className="text-xs text-[#6f6a60] leading-relaxed">
                Download the complete 28-page ARTEFINO PDF brochure immediately, or send your enquiry reference via WhatsApp or Email for current unit availability and site visit slots.
              </p>
              <a
                href={PROJECT_INFO.media.brochurePdfUrl}
                download={PROJECT_INFO.media.brochureFileName}
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-sans uppercase tracking-[0.18em] font-semibold transition-all shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>Download Artefino Brochure (PDF)</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#121110] hover:bg-black text-white text-xs font-sans uppercase tracking-[0.16em] font-semibold transition-all"
              >
                <MessageCircle className="w-4 h-4 text-[#e3cf9f]" />
                <span>Send on WhatsApp</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#a9a49a]" />
              </a>

              <a
                href={buildMailtoLink()}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-[#b08d4f] hover:bg-[#c9a466] text-[#0c0b09] text-xs font-sans uppercase tracking-[0.16em] font-bold transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>Email info@artefino.xyz</span>
              </a>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 text-xs text-[#6f6a60]">
              <a
                href={PROJECT_INFO.media.videos[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#f4efe6] hover:text-[#b08d4f] font-medium transition-colors underline underline-offset-4"
              >
                <Play className="w-3.5 h-3.5 fill-current text-[#b08d4f]" />
                <span>Watch Furnished Sample House</span>
              </a>

              <button
                type="button"
                onClick={handleNewEnquiry}
                className="text-[#6f6a60] hover:text-[#f4efe6] transition-colors cursor-pointer"
              >
                Submit another enquiry
              </button>
            </div>
          </div>
        )}
      </div>
    </div>,
    document.getElementById('modal-root') || document.body,
  );
}
