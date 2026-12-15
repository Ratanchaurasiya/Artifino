import { useEffect, useState } from 'react';

/**
 * Observes a video element's viewport visibility and automatically pauses when scrolled away,
 * optionally resuming playback when entering the viewport.
 */
export function useInViewVideo(videoRef, { autoPlayOnView = false, pauseWhenHidden = true, threshold = 0.35 } = {}) {
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const el = videoRef?.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const visible = entry.isIntersecting && entry.intersectionRatio >= threshold;
        setIsInView(visible);

        if (visible && autoPlayOnView) {
          el.play().catch(() => {});
        } else if (!visible && pauseWhenHidden && !el.paused) {
          el.pause();
        }
      },
      { threshold: [0, threshold, 0.7] },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [videoRef, autoPlayOnView, pauseWhenHidden, threshold]);

  return isInView;
}
