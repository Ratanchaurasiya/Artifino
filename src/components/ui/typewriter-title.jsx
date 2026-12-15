import React from 'react';
import { motion } from 'framer-motion';

const LUXURY_EASE = [0.22, 1, 0.36, 1];

/**
 * TypewriterTitle - editorial heading reveal.
 *
 * Previously split every heading into one <span> per character, which dropped <br /> line
 * breaks, hid the real text from screen readers and search engines until it was "typed", and
 * re-rendered dozens of times per heading. It now keeps the original markup intact (italics,
 * colours, line breaks) and plays a single soft rise-and-fade when the heading scrolls into view.
 * The public API is unchanged so every existing call site keeps working.
 */
export default function TypewriterTitle({
  as = 'h2',
  children,
  className = '',
  delay = 100,
  once = true,
}) {
  const Component = motion[as] || motion.h2;
  const displayClass = /\b(block|flex|grid|inline-block)\b/.test(className) ? '' : 'block';

  return (
    <Component
      className={`${displayClass} ${className}`.trim()}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.4 }}
      transition={{ duration: 0.7, delay: delay / 1000, ease: LUXURY_EASE }}
    >
      {children}
    </Component>
  );
}
