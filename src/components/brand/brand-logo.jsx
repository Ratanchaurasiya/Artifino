import React from 'react';

/**
 * ARTEFINO | THALTEJ architectural brand mark.
 * - layout="horizontal": crisp lockup for compact headers (Navbar)
 * - layout="stacked": vertical emblem lockup for Footer & PageLoader
 * - variant="light": white + gold for dark backgrounds; "default": deep navy + gold for light backgrounds
 */
export default function BrandLogo({
  variant = 'default',
  layout = 'stacked',
  className = 'h-12',
}) {
  const textFill = variant === 'light' ? '#ffffff' : '#14130f';
  const accentFill = variant === 'light' ? '#e3cf9f' : '#b08d4f';

  if (layout === 'horizontal') {
    return (
      <svg
        viewBox="4 4 218 54"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="ARTEFINO — Thaltej, Ahmedabad"
        className={`w-auto shrink-0 ${className}`}
      >
        {/* Architectural Twin-Tower & Podium Emblem */}
        <g stroke={textFill} strokeWidth="1.7" strokeLinejoin="miter">
          <path d="M8 52V18L17 11V52" />
          <path d="M29 52V11L38 18V52" />
          <line x1="6" y1="52" x2="40" y2="52" />
        </g>
        <rect x="17" y="42" width="12" height="10" fill={accentFill} fillOpacity="0.25" stroke={accentFill} strokeWidth="1.3" />
        <path d="M11 22H14M11 28H14M11 34H14M32 22H35M32 28H35M32 34H35" stroke={accentFill} strokeWidth="1.5" />

        {/* ARTEFINO Wordmark */}
        <text
          x="50"
          y="33"
          fill={textFill}
          fontSize="26"
          fontWeight="700"
          fontFamily="Cinzel, Cormorant Garamond, Georgia, serif"
          letterSpacing="2.2"
        >
          ARTEFINO
        </text>

        {/* THALTEJ Sub-label */}
        <text
          x="52"
          y="49"
          fill={accentFill}
          fontSize="10.5"
          fontWeight="700"
          fontFamily="Manrope, system-ui, sans-serif"
          letterSpacing="4.2"
        >
          THALTEJ · 4 BHK
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="10 6 200 156"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="ARTEFINO — Thaltej, Ahmedabad"
      className={`w-auto shrink-0 ${className}`}
    >
      {/* Twin Architectural Towers with 350 Ft. Open Podium Span */}
      <g stroke={textFill} strokeWidth="2" strokeLinejoin="miter">
        <path d="M72 96V30L90 16V96" />
        <path d="M130 96V16L148 30V96" />
        <line x1="64" y1="96" x2="156" y2="96" />
      </g>
      <rect x="90" y="78" width="40" height="18" fill={accentFill} fillOpacity="0.24" stroke={accentFill} strokeWidth="1.6" />
      <path d="M79 38H84M79 48H84M79 58H84M79 68H84M136 38H141M136 48H141M136 58H141M136 68H141" stroke={accentFill} strokeWidth="1.8" />

      {/* ARTEFINO Wordmark */}
      <text
        x="110"
        y="129"
        textAnchor="middle"
        fill={textFill}
        fontSize="32"
        fontWeight="700"
        fontFamily="Cinzel, Cormorant Garamond, Georgia, serif"
        letterSpacing="2.4"
      >
        ARTEFINO
      </text>

      {/* THALTEJ Sub-label */}
      <text
        x="110"
        y="151"
        textAnchor="middle"
        fill={accentFill}
        fontSize="12"
        fontWeight="700"
        fontFamily="Manrope, system-ui, sans-serif"
        letterSpacing="4.6"
      >
        THALTEJ · AHMEDABAD
      </text>
    </svg>
  );
}
