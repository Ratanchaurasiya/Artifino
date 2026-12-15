import React, { useEffect, useRef, useState } from 'react';

const NUMBER_PATTERN = /^([^\d]*)(\d+)([^\d]*)$/;

/**
 * AnimatedCounter - counts up to its target value once it scrolls into view.
 * Keeps any prefix/suffix (e.g. "+", "%", "BHK") and renders the final value on the server,
 * so pre-rendered HTML and no-JS visitors always see the real number.
 */
export default function AnimatedCounter({ value, duration = 1500, className = '' }) {
  const [displayValue, setDisplayValue] = useState(value);
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    const match = String(value).match(NUMBER_PATTERN);
    if (!el || !match || typeof IntersectionObserver === 'undefined') return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

    const [, prefix = '', digits, suffix = ''] = match;
    const target = parseInt(digits, 10);
    let frameId = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const startTime = performance.now();
        const step = (now) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - (1 - progress) ** 3;
          setDisplayValue(progress < 1 ? `${prefix}${Math.floor(eased * target)}${suffix}` : value);
          if (progress < 1) frameId = requestAnimationFrame(step);
        };
        frameId = requestAnimationFrame(step);
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [value, duration]);

  return (
    <span ref={containerRef} className={`lining-nums tabular-nums ${className}`}>
      {displayValue}
    </span>
  );
}
