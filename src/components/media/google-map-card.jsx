import React, { Suspense, lazy, useState } from 'react';
import { MapPin, Navigation, ArrowUpRight, ShieldCheck, Map, Loader2 } from 'lucide-react';
import { PROJECT_INFO } from '../../data/artefino.data';

const EarthGlobe3D = lazy(() => import('./earth-globe-3d'));

const GoogleMapCard = () => {
  const [mapView, setMapView] = useState('google'); // 'google' | 'epic' | 'video' | 'globe'
  const locationVideo = PROJECT_INFO.media.videos[2];

  return (
    <div className="h-full bg-[#15130f] border border-white/10 rounded-[18px] p-5 sm:p-6 flex flex-col justify-between gap-4">
      {/* Header Bar */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#b08d4f]/15 text-[#d9bf86] flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h4 className="text-base font-bold text-[#f4efe6] font-serif tracking-tight">
              ARTEFINO | Thaltej Site Location
            </h4>
            <p className="text-xs text-[#a8a194] mt-0.5">
              Artefino Road, Near Zydus Cancer Hospital · Only 1 Km from Palladium Mall
            </p>
          </div>
        </div>

        {/* Toggle Tabs */}
        <div
          role="group"
          aria-label="Map view options"
          className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex items-center bg-[#0c0b09] border border-white/10 rounded-full p-1 gap-0.5 self-start xl:self-auto shrink-0"
        >
          {[
            { id: 'google', label: 'Google Map' },
            { id: 'epic', label: 'Brochure Map' },
            { id: 'video', label: 'Video' },
            { id: 'globe', label: '3D Globe' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={mapView === tab.id}
              onClick={() => setMapView(tab.id)}
              className={`px-3 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-wider cursor-pointer transition-colors whitespace-nowrap text-center shrink-0 ${
                mapView === tab.id ? 'bg-[#e3cf9f] text-[#0c0b09]' : 'text-[#a8a194] hover:text-[#f4efe6]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Map Viewing Area */}
      <div className="relative overflow-hidden rounded-[14px] flex-1 min-h-[380px] sm:min-h-[440px] lg:min-h-[460px] border border-white/10 bg-white/[0.05]">
        {mapView === 'google' ? (
          <iframe
            title="ARTEFINO Thaltej Google Map"
            src={PROJECT_INFO.media.googleMapsEmbedUrl}
            className="w-full h-full min-h-[380px] sm:min-h-[440px] lg:min-h-[460px] border-0 touch-pan-x touch-pan-y"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : mapView === 'epic' ? (
          <img
            src={PROJECT_INFO.media.epicMapUrl}
            alt="ARTEFINO Epic Centre — Near By 1 to 10 Minutes Location Map"
            loading="lazy"
            decoding="async"
            className="w-full h-full min-h-[380px] sm:min-h-[440px] lg:min-h-[460px] object-contain bg-white"
          />
        ) : mapView === 'video' ? (
          <iframe
            title="ARTEFINO Thaltej Location Video"
            src={locationVideo.embedUrl}
            className="w-full h-full min-h-[380px] sm:min-h-[440px] lg:min-h-[460px] border-0 bg-black"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <Suspense
            fallback={
              <div className="w-full h-full min-h-[380px] sm:min-h-[440px] lg:min-h-[460px] flex items-center justify-center bg-[#0c0b09] text-[#f4efe6] gap-2 text-xs uppercase tracking-widest">
                <Loader2 className="w-4 h-4 animate-spin text-[#b08d4f]" />
                <span>Loading 3D Globe...</span>
              </div>
            }
          >
            <EarthGlobe3D />
          </Suspense>
        )}
      </div>

      {/* Directions Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 p-3.5 bg-[#0c0b09] border border-white/10 rounded-xl text-xs">
        <div className="flex items-center gap-2 text-[#d6cfc1]">
          <Navigation className="w-3.5 h-3.5 text-[#d9bf86] shrink-0" />
          <span className="text-[11px] font-sans font-medium">
            Artefino Road, Near Zydus Cancer Hospital, Thaltej - 380059
          </span>
        </div>

        <a
          href={PROJECT_INFO.media.googleMapsShortUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#b08d4f] text-[#0c0b09] text-[11px] font-bold uppercase tracking-wider hover:bg-[#c9a466] transition-colors whitespace-nowrap"
        >
          <Map className="w-3.5 h-3.5" />
          <span>Get Directions</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Quick Location Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div className="p-3 bg-[#0c0b09] border border-white/10 rounded-xl">
          <span className="text-[10px] font-sans font-bold text-[#a8a194] uppercase block">
            Landmark Proximity
          </span>
          <span className="text-xs font-semibold text-[#f4efe6] mt-0.5 block">
            Only 1 Km from Palladium Mall · Thaltej
          </span>
        </div>
        <div className="p-3 bg-[#0c0b09] border border-white/10 rounded-xl flex items-center justify-between gap-2">
          <div>
            <span className="text-[10px] font-sans font-bold text-[#a8a194] uppercase block">
              Community Status
            </span>
            <span className="text-xs font-semibold text-[#f4efe6] mt-0.5 block">
              Possession Shortly · Site Visits Open
            </span>
          </div>
          <ShieldCheck className="w-4 h-4 text-[#d9bf86] shrink-0" />
        </div>
      </div>
    </div>
  );
};

export default GoogleMapCard;
