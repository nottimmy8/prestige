import { useEffect, useState, type RefObject } from "react";

interface UseAutoPlayVideoOptions {
  /** Additional gate (e.g., slide is active/visible in a stacked stage). */
  enabled?: boolean;
  /** Minimum fraction visible in viewport before playing. */
  threshold?: number;
}

/**
 * Automatically plays a muted video whenever it enters the viewport (and `enabled` is true),
 * retrying on buffer readiness (`canplay`) and pausing cleanly when scrolled out of view.
 */
export function useAutoPlayVideo(
  videoRef: RefObject<HTMLVideoElement | null>,
  { enabled = true, threshold = 0.15 }: UseAutoPlayVideoOptions = {},
): void {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [videoRef, threshold]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const shouldPlay = inView && enabled;

    const tryPlay = () => {
      el.defaultMuted = true;
      el.muted = true;
      el.playsInline = true;
      if (el.paused) {
        el.play().catch(() => {});
      }
    };

    if (!shouldPlay) {
      if (!el.paused) el.pause();
      return;
    }

    tryPlay();

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        tryPlay();
      }
    };

    el.addEventListener("loadeddata", tryPlay);
    el.addEventListener("canplay", tryPlay);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      el.removeEventListener("loadeddata", tryPlay);
      el.removeEventListener("canplay", tryPlay);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [videoRef, inView, enabled]);
}
