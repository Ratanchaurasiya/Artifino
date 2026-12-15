import React, { useEffect, useRef } from 'react';
import { useInViewVideo } from '../../hooks/use-in-view-video';

let hlsModulePromise = null;

/**
 * Loads hls.js on demand so the ~180 KB (gzip) library never ships with the initial page bundle.
 */
function loadHls() {
  if (!hlsModulePromise) {
    hlsModulePromise = import('hls.js').then((mod) => mod.default);
  }
  return hlsModulePromise;
}

function canPlayNativeHls(video) {
  return Boolean(video?.canPlayType?.('application/vnd.apple.mpegurl'));
}

/**
 * Plays HLS (.m3u8) streams natively on Safari/iOS, through a lazily-loaded hls.js elsewhere,
 * falls back to MP4 when HLS is unavailable or fails, and pauses when scrolled out of view.
 */
export default function HlsVideoPlayer({
  hlsSrc,
  mp4Src,
  poster,
  title,
  autoPlay = false,
  autoPlayOnView = false,
  pauseWhenHidden = true,
  muted = false,
  loop = false,
  controls = true,
  playsInline = true,
  preload = 'metadata',
  className = 'w-full h-full object-contain bg-black',
}) {
  const videoRef = useRef(null);

  useInViewVideo(videoRef, {
    autoPlayOnView: autoPlayOnView || autoPlay,
    pauseWhenHidden,
  });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    let hls = null;
    let cancelled = false;
    let fallbackApplied = false;

    const tryAutoPlay = () => {
      if (autoPlay || autoPlayOnView) {
        video.play().catch(() => {});
      }
    };

    const setSource = (src) => {
      video.src = src;
      tryAutoPlay();
    };

    const applyFallback = () => {
      if (fallbackApplied || !mp4Src) return;
      fallbackApplied = true;
      setSource(mp4Src);
    };

    if (hlsSrc && canPlayNativeHls(video)) {
      setSource(hlsSrc);
    } else if (hlsSrc) {
      loadHls()
        .then((Hls) => {
          if (cancelled) return;
          if (!Hls.isSupported()) {
            applyFallback();
            return;
          }
          hls = new Hls({ enableWorker: true, lowLatencyMode: false });
          hls.loadSource(hlsSrc);
          hls.attachMedia(video);
          hls.on(Hls.Events.MANIFEST_PARSED, tryAutoPlay);
          hls.on(Hls.Events.ERROR, (_event, data) => {
            if (data?.fatal) {
              hls?.destroy();
              hls = null;
              applyFallback();
            }
          });
        })
        .catch(() => {
          if (!cancelled) applyFallback();
        });
    } else if (mp4Src) {
      setSource(mp4Src);
    }

    return () => {
      cancelled = true;
      if (hls) hls.destroy();
    };
  }, [hlsSrc, mp4Src, autoPlay, autoPlayOnView]);

  return (
    <video
      ref={videoRef}
      poster={poster}
      controls={controls}
      autoPlay={autoPlay}
      muted={muted || autoPlayOnView}
      loop={loop}
      preload={preload}
      playsInline={playsInline}
      aria-label={title}
      className={className}
    />
  );
}
