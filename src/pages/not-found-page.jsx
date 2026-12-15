import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Compass, Home, Layers, Play, Calendar } from 'lucide-react';
import BrandLogo from '../components/brand/brand-logo';

const QUICK_ROUTES = [
  { icon: Home, label: 'Home', to: '/', desc: 'Main overview & highlights' },
  { icon: Layers, label: 'Floor Plans & Specs', to: '/floor-plans', desc: '4 BHK Type A, B & C blueprints' },
  { icon: Play, label: 'Sample House', to: '/sample-house', desc: 'Furnished & 4000 Sq. Ft. tours' },
  { icon: Calendar, label: 'Book Site Visit', to: '/book-site-visit', desc: 'Schedule a private walkthrough' },
];

export default function NotFoundPage() {
  return (
    <section className="min-h-[82vh] bg-transparent pt-36 pb-24 flex items-center">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <div className="inline-flex flex-col items-center gap-4">
          <BrandLogo layout="vertical" className="h-24 opacity-90" />
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#15130f] border border-white/10 text-[11px] font-sans font-bold uppercase tracking-[0.22em] text-[#b08d4f]">
            <Compass className="w-3.5 h-3.5" />
            <span>Error 404 · Page Not Found</span>
          </span>
        </div>

        <div className="space-y-3">
          <h1 className="font-serif font-semibold text-4xl sm:text-6xl text-[#f4efe6] tracking-tight">
            This residence wing wasn&apos;t <em className="italic text-[#b08d4f] font-medium">found</em>
          </h1>
          <p className="text-sm sm:text-base text-[#a8a194] max-w-xl mx-auto leading-relaxed">
            The URL you requested may have moved or does not exist. Choose any section below to continue exploring ARTEFINO | THALTEJ.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 text-left pt-2">
          {QUICK_ROUTES.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="group p-5 rounded-[18px] bg-[#15130f] border border-white/10 hover:border-[#b08d4f] transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-full bg-[#b08d4f]/15 text-[#d9bf86] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h2 className="font-serif text-lg font-semibold text-[#f4efe6]">
                    {item.label}
                  </h2>
                  <p className="text-xs text-[#a8a194] leading-relaxed">{item.desc}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#d9bf86] group-hover:text-[#f4efe6]">
                  <span>Open</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            );
          })}
        </div>

        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#e3cf9f] hover:bg-[#f0dfb4] text-[#0c0b09] text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
          >
            <span>Return to Homepage</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
