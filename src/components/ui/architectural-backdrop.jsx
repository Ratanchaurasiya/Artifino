import React from 'react';

/**
 * Immersive ambient backdrop: obsidian canvas with slowly drifting warm light orbs,
 * fine architectural hairlines and film grain. Pure CSS (no JS cost), fixed behind all content.
 */
export default function ArchitecturalBackdrop() {
  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#0c0b09]">
      <div className="af-orb w-[46vw] h-[46vw] -top-[12vw] -left-[10vw] bg-[#b08d4f]/[0.16]" />
      <div
        className="af-orb w-[38vw] h-[38vw] top-[40%] -right-[12vw] bg-[#8f5f2c]/[0.14]"
        style={{ animationDelay: '-8s', animationDuration: '28s' }}
      />
      <div
        className="af-orb w-[30vw] h-[30vw] bottom-[-10vw] left-[30%] bg-[#e3cf9f]/[0.07]"
        style={{ animationDelay: '-14s', animationDuration: '34s' }}
      />
      <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 hidden lg:grid grid-cols-4">
        <div className="border-r border-white/[0.035] h-full" />
        <div className="border-r border-white/[0.035] h-full" />
        <div className="border-r border-white/[0.035] h-full" />
        <div className="h-full" />
      </div>
      <div className="af-grain" />
    </div>
  );
}
