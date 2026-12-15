import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs({ items = [], dark = false }) {
  if (!items.length) return null;

  return (
    <nav aria-label="Breadcrumb" className="inline-flex flex-wrap items-center gap-1.5 text-xs font-sans">
      <Link
        to="/"
        className={`inline-flex items-center gap-1.5 transition-colors ${
          dark ? 'text-[#cfc8b8] hover:text-[#e3cf9f]' : 'text-[#a8a194] hover:text-[#b08d4f]'
        }`}
      >
        <Home className="w-3.5 h-3.5" />
        <span>Home</span>
      </Link>

      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={item.label}>
            <ChevronRight className={`w-3.5 h-3.5 ${dark ? 'text-white/30' : 'text-[#b08d4f]/60'}`} />
            {isLast || !item.to ? (
              <span
                aria-current="page"
                className={`font-semibold ${dark ? 'text-[#e3cf9f]' : 'text-[#f4efe6]'}`}
              >
                {item.label}
              </span>
            ) : (
              <Link
                to={item.to}
                className={`transition-colors ${
                  dark ? 'text-[#cfc8b8] hover:text-[#e3cf9f]' : 'text-[#a8a194] hover:text-[#b08d4f]'
                }`}
              >
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
