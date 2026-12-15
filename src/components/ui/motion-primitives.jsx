import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';

const LUXURY_EASE = [0.22, 1, 0.36, 1];

/**
 * Scroll-linked vertical parallax container for images and visual showcases.
 * Smoothly glides elements along with the user's scroll position.
 */
export function ParallaxFrame({ children, className = '', offset = 28 }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [offset, -offset]);
  const y = useSpring(rawY, { stiffness: 110, damping: 24, mass: 0.35 });

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="w-full h-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Scroll-linked scale & elevation container for major showcase blocks (videos, floor plans, 360 tour).
 */
export function ScrollScaleFrame({ children, className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });

  const rawScale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const rawY = useTransform(scrollYProgress, [0, 1], [28, 0]);
  const scale = useSpring(rawScale, { stiffness: 120, damping: 24, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.35 });

  return (
    <motion.div
      ref={ref}
      style={{ scale, y }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.6, ease: LUXURY_EASE }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * Animated luxury card: depth entrance on scroll, pointer-driven 3D tilt and a soft specular
 * glare on hover (mouse/trackpad only — touch devices get a static card).
 */
export function MotionCard({
  children,
  className = '',
  delay = 0,
  hoverY = -5,
  as = 'div',
  tilt: tiltProp,
}) {
  const tilt = tiltProp ?? (hoverY ? 5 : 0);
  const Component = motion[as] || motion.div;
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const springCfg = { stiffness: 170, damping: 20, mass: 0.4 };
  const rotateX = useSpring(useTransform(py, [0, 1], [tilt, -tilt]), springCfg);
  const rotateY = useSpring(useTransform(px, [0, 1], [-tilt, tilt]), springCfg);
  const gx = useTransform(px, (v) => `${v * 100}%`);
  const gy = useTransform(py, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(380px circle at ${gx} ${gy}, rgba(243,226,182,0.11), transparent 60%)`;

  const onPointerMove = (event) => {
    if (!tilt || event.pointerType !== 'mouse') return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width);
    py.set((event.clientY - rect.top) / rect.height);
  };
  const onPointerLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <Component
      initial={{ opacity: 0, y: 36, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.08 }}
      whileHover={hoverY ? { y: hoverY, transition: { duration: 0.25, ease: LUXURY_EASE } } : undefined}
      transition={{ duration: 0.7, delay, ease: LUXURY_EASE }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={tilt ? { rotateX, rotateY, transformPerspective: 1100 } : undefined}
      className={`relative ${className}`}
    >
      {children}
      {tilt ? (
        <motion.span
          aria-hidden="true"
          className="hover-parent-glare pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300"
          style={{ background: glare }}
        />
      ) : null}
    </Component>
  );
}

/**
 * Subtle staggered reveal item for rows, badges, and text blocks.
 */
export function MotionItem({ children, className = '', delay = 0, y = 18 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: y * 1.6, rotateX: 10 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.75, delay, ease: LUXURY_EASE }}
      style={{ transformPerspective: 1200, transformOrigin: '50% 100%' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
