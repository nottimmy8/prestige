import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import frame4 from "../assets/Frame 4.png";
import Navbar from "./Navbar";
import { useAutoPlayVideo } from "../hooks/useAutoPlayVideo";

// ─── Media assets ────────────────────────────────────────────────────────────

// import heroBanner from "../assets/heroBanner.gif";
// First 20 s of each clip as web-optimised H.264 (~1.5–1.9 MB each).
// Two crops per clip: desktop (5:3) and phone (3:4); only one is downloaded.
import editorialDesktop from "../assets/hero-media/hero-editorial-desktop.mp4";
import editorialMobile from "../assets/hero-media/hero-editorial-mobile.mp4";
import editorialPoster from "../assets/hero-media/hero-editorial-poster.jpg";
import networkDesktop from "../assets/hero-media/hero-network-desktop.mp4";
import networkMobile from "../assets/hero-media/hero-network-mobile.mp4";
import networkPoster from "../assets/hero-media/hero-network-poster.jpg";
// Web-sized copies (≈0.15–0.35 MB) of cut1, cut2 and videography; the originals are 2–2.8 MB each.
import cut1 from "../assets/hero-media/cut1-web.jpg";
import cut2 from "../assets/hero-media/cut2-web.jpg";
import cut3 from "../assets/cut3.jpg";
import cut4 from "../assets/cut4.jpg";
// import slide3 from "../assets/slide3.png";
import videography from "../assets/hero-media/videography-web.jpg";

// ─── Types ───────────────────────────────────────────────────────────────────

type CornerPosition = "top-left" | "top-right" | "bottom-left" | "bottom-right";

type MediaSlide =
  | {
      type: "image";
      src: string;
      /** Duration in ms this slide stays visible */
      duration: number;
      objectPosition?: string;
    }
  | {
      type: "video";
      desktop: string;
      mobile: string;
      /** Tiny blurred first frame (<1 KB, inlined), shown under the video so nothing flashes black */
      poster: string;
      /** Duration in ms the slide stays visible (clock starts once playback begins) */
      duration: number;
    }
  | {
      type: "split";
      left: string;
      right: string;
      duration: number;
      objectPosition?: string;
    };

// ─── Slide data ──────────────────────────────────────────────────────────────

const GIF_DURATION_MS = 7000; // split-image slides
const VIDEO_DISPLAY_MS = 20000; // each video slide plays for its full 20 seconds
/** If a video still hasn't started when its turn comes, wait this long, then move on (it keeps loading for the next rotation). */
const MEDIA_STALL_MS = 5000;
/** Viewport width below which the phone crop is used (must match <source media>). */
const MOBILE_QUERY = "(max-width: 639px)";

const SLIDES: MediaSlide[] = [
  {
    type: "split",
    left: cut1,
    right: cut2,
    duration: GIF_DURATION_MS,
    objectPosition: "object-[center_20%]",
  },
  {
    type: "video",
    desktop: networkDesktop,
    mobile: networkMobile,
    poster: networkPoster,
    duration: VIDEO_DISPLAY_MS,
  },
  {
    type: "split",
    left: cut3,
    right: cut4,
    duration: GIF_DURATION_MS,
    objectPosition: "object-[center_18%]",
  },
  {
    type: "image",
    src: videography,
    duration: 4500,
    objectPosition: "object-center",
  },
  {
    type: "video",
    desktop: editorialDesktop,
    mobile: editorialMobile,
    poster: editorialPoster,
    duration: VIDEO_DISPLAY_MS,
  },
];

/** Phone crop on small screens, wide crop otherwise (chosen once, on mount). */
const pickVideoSrc = (slide: Extract<MediaSlide, { type: "video" }>) =>
  window.matchMedia(MOBILE_QUERY).matches ? slide.mobile : slide.desktop;

/** Visitors on Data Saver or a 2G connection skip the video slides entirely. */
const shouldSkipHeavyMedia = () => {
  const connection = (
    navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }
  ).connection;
  return (
    !!connection?.saveData ||
    connection?.effectiveType === "slow-2g" ||
    connection?.effectiveType === "2g"
  );
};

// ─── Corner Bracket ──────────────────────────────────────────────────────────

const CORNER_PATHS: Record<CornerPosition, string> = {
  "top-left": "M 28 0 L 0 0 L 0 28",
  "top-right": "M 0 0 L 28 0 L 28 28",
  "bottom-left": "M 0 0 L 0 28 L 28 28",
  "bottom-right": "M 28 0 L 28 28 L 0 28",
};

const CORNER_POSITIONS: Record<CornerPosition, string> = {
  "top-left": "top-3.5 left-4 sm:top-5 sm:left-8 lg:left-[60px]",
  "top-right": "top-3.5 right-4 sm:top-5 sm:right-8 lg:right-[60px]",
  "bottom-left":
    "bottom-8 left-4 sm:bottom-12 sm:left-8 lg:bottom-14 lg:left-[60px]",
  "bottom-right":
    "bottom-8 right-4 sm:bottom-12 sm:right-8 lg:bottom-14 lg:right-[60px]",
};

const CornerBracket: React.FC<{ position: CornerPosition }> = ({
  position,
}) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    aria-hidden="true"
    className={`absolute ${CORNER_POSITIONS[position]} w-5 h-5 sm:w-7 sm:h-7 z-20 pointer-events-none`}
  >
    <path
      d={CORNER_PATHS[position]}
      stroke="rgba(255,255,255,0.65)"
      strokeWidth={2}
      strokeLinecap="square"
    />
  </svg>
);

// ─── Slide renderers ─────────────────────────────────────────────────────────

const slideTransition = {
  duration: 0.9,
  ease: [0.22, 1, 0.36, 1] as const,
};

const ImageSlide: React.FC<{
  src: string;
  objectPosition?: string;
  isActive: boolean;
}> = ({ src, objectPosition = "object-center", isActive }) => (
  <motion.img
    src={src}
    alt=""
    initial={false}
    animate={{
      opacity: isActive ? 1 : 0,
      scale: isActive ? 1 : 1.02,
    }}
    transition={slideTransition}
    style={{ zIndex: isActive ? 2 : 0 }}
    className={`absolute inset-0 w-full h-full object-cover ${objectPosition}`}
  />
);

const SplitImageSlide: React.FC<{
  left: string;
  right: string;
  objectPosition?: string;
  isActive: boolean;
  isFallback?: boolean;
}> = ({
  left,
  right,
  objectPosition = "object-[center_20%]",
  isActive,
  isFallback = false,
}) => (
  <motion.div
    initial={false}
    animate={{
      opacity: isActive ? 1 : isFallback ? 1 : 0,
      scale: isActive ? 1 : 1.02,
    }}
    transition={slideTransition}
    style={{ zIndex: isActive ? 2 : isFallback ? 1 : 0 }}
    className="absolute inset-0 grid grid-cols-2 w-full h-full bg-[#090909]"
  >
    <img
      src={left}
      alt=""
      className={`w-full h-full object-cover ${objectPosition}`}
    />
    <img
      src={right}
      alt=""
      className={`w-full h-full object-cover ${objectPosition}`}
    />
  </motion.div>
);

const VideoSlide: React.FC<{
  slide: Extract<MediaSlide, { type: "video" }>;
  isActive: boolean;
  /** Allowed to start downloading (current, next, or queued behind earlier videos) */
  mayLoad: boolean;
  isReady: boolean;
  onReady: () => void;
  onError: () => void;
}> = ({ slide, isActive, mayLoad, isReady, onReady, onError }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [src] = useState(() => pickVideoSrc(slide));

  // No request is made until the slide is allowed to load; once it has been
  // armed it stays armed so the file is never dropped from the cache.
  const [armed, setArmed] = useState(false);
  if (mayLoad && !armed) setArmed(true);

  useAutoPlayVideo(videoRef, { enabled: isActive });

  // Every time the slide comes round, play from the first frame.
  useEffect(() => {
    const el = videoRef.current;
    if (!el || !isActive) return;
    if (el.currentTime > 0.25) el.currentTime = 0;
  }, [isActive]);

  const markReadyIfDecoded = () => {
    const el = videoRef.current;
    if (el && el.videoWidth > 0) onReady();
  };

  const visible = isActive && isReady;

  return (
    <motion.div
      initial={false}
      animate={{ opacity: visible ? 1 : 0, scale: visible ? 1 : 1.02 }}
      transition={slideTransition}
      style={{ zIndex: visible ? 2 : 0 }}
      className="absolute inset-0 w-full h-full bg-[#090909]"
    >
      {/* Blurred first frame: instant, <1 KB, and means no black flash */}
      <div
        aria-hidden="true"
        style={{ backgroundImage: `url(${slide.poster})` }}
        className="absolute inset-0 scale-110 bg-cover bg-center blur-2xl"
      />
      <video
        ref={videoRef}
        src={armed ? src : undefined}
        autoPlay={isActive}
        loop
        muted
        playsInline
        preload="auto"
        onLoadedData={markReadyIfDecoded}
        onCanPlay={markReadyIfDecoded}
        onPlaying={markReadyIfDecoded}
        onError={onError}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
    </motion.div>
  );
};

// ─── Progress dots ───────────────────────────────────────────────────────────

const ProgressDots: React.FC<{
  total: number;
  current: number;
  onSelect: (i: number) => void;
}> = ({ total, current, onSelect }) => (
  <div className="absolute bottom-7 sm:bottom-10 lg:bottom-12 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5">
    {Array.from({ length: total }).map((_, i) => (
      <button
        key={i}
        type="button"
        aria-label={`Go to slide ${i + 1}`}
        onClick={() => onSelect(i)}
        className={`
          rounded-full transition-all duration-500 cursor-pointer
          ${
            i === current
              ? "w-7 h-2 bg-white"
              : "w-2 h-2 bg-white/40 hover:bg-white/70"
          }
        `}
      />
    ))}
  </div>
);

// ─── Hero Section ────────────────────────────────────────────────────────────

const Hero: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [readyMedia, setReadyMedia] = useState<Record<number, boolean>>({});
  const [failedMedia, setFailedMedia] = useState<Record<number, boolean>>(() => {
    if (!shouldSkipHeavyMedia()) return {};
    const skipped: Record<number, boolean> = {};
    SLIDES.forEach((slide, idx) => {
      if (slide.type === "video") skipped[idx] = true;
    });
    return skipped;
  });
  const currentDuration = SLIDES[current].duration;

  const advance = useCallback(() => {
    setCurrent((prev) => {
      for (let step = 1; step <= SLIDES.length; step++) {
        const candidate = (prev + step) % SLIDES.length;
        if (!failedMedia[candidate]) return candidate;
      }
      return 0;
    });
  }, [failedMedia]);

  const activeSlide = SLIDES[current];
  const isWaitingForActiveMedia =
    activeSlide.type === "video" && !readyMedia[current];

  // Auto-advance after the slide's duration. A video slide only starts its clock
  // once playback can begin (so slow connections still get the full 20 s), with
  // a stall fallback so one slow download can't freeze the hero.
  useEffect(() => {
    if (failedMedia[current]) {
      advance();
      return;
    }

    if (isWaitingForActiveMedia) {
      const stallId = setTimeout(advance, MEDIA_STALL_MS);
      return () => clearTimeout(stallId);
    }

    if (currentDuration <= 0) return;

    const id = setTimeout(advance, currentDuration);
    return () => clearTimeout(id);
  }, [current, currentDuration, isWaitingForActiveMedia, failedMedia, advance]);

  const markMediaReady = useCallback((idx: number) => {
    setReadyMedia((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
  }, []);

  const markMediaFailed = useCallback((idx: number) => {
    setFailedMedia((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
  }, []);

  // Video slides download one at a time, in order, and only once everything
  // before them is ready (or the slide is current / next up). That keeps the
  // hero's first images unthrottled and avoids two videos fighting for bandwidth.
  const mayLoadSlide = (idx: number) => {
    if (idx === current || idx === (current + 1) % SLIDES.length) return true;
    return SLIDES.slice(0, idx).every(
      (slide, i) => slide.type !== "video" || readyMedia[i] || failedMedia[i],
    );
  };

  return (
    <section
      id="home"
      aria-label="Hero"
      className="
        relative w-full overflow-hidden bg-[#090909]
        h-[68svh] min-h-[380px] sm:h-[min(60vw,100svh)] max-h-screen
        flex flex-col
      "
    >
      {/* ── Background media slideshow (all slides mounted; videos are fetched lazily, see mayLoadSlide) ── */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        {SLIDES.map((slide, idx) => {
          const isActive = idx === current;
          if (slide.type === "video") {
            return (
              <VideoSlide
                key={`video-${idx}`}
                slide={slide}
                isActive={isActive}
                mayLoad={mayLoadSlide(idx)}
                isReady={!!readyMedia[idx]}
                onReady={() => markMediaReady(idx)}
                onError={() => markMediaFailed(idx)}
              />
            );
          }
          if (slide.type === "split") {
            return (
              <SplitImageSlide
                key={`split-${idx}`}
                left={slide.left}
                right={slide.right}
                objectPosition={slide.objectPosition}
                isActive={isActive}
                isFallback={idx === 0 && isWaitingForActiveMedia}
              />
            );
          }
          return (
            <ImageSlide
              key={`img-${idx}`}
              src={slide.src}
              objectPosition={slide.objectPosition}
              isActive={isActive}
            />
          );
        })}

        {/* Gradient overlay — subtle edge scrim so media leads */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.28) 0%, transparent 22%, transparent 62%, rgba(0,0,0,0.55) 100%)",
          }}
        />
      </div>

      {/* ── Corner brackets ── */}
      <CornerBracket position="top-left" />
      <CornerBracket position="top-right" />
      <CornerBracket position="bottom-left" />
      <CornerBracket position="bottom-right" />

      {/* ── Content column ── */}
      <div className="relative z-10 flex flex-col h-full w-full mx-auto">
        {/* ── Navbar ── */}
        <Navbar />

        {/* ── Spacer — pushes headline to the bottom ── */}
        <div className="flex-1" />

        {/* ── Headline ── */}
        <div className="text-center px-5 pb-14 sm:px-8 sm:pb-16 lg:pb-20 pointer-events-none">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="
              font-neue font-medium uppercase leading-none tracking-[-0.03em]
              text-white
              text-[clamp(24px,6.5vw,104px)]
              [text-shadow:0_2px_32px_rgba(0,0,0,0.55)]
              whitespace-nowrap
            "
          >
            PRESTIGE IMAGERY
          </motion.h1>
        </div>
      </div>

      {/* ── Progress dots ── */}
      <ProgressDots
        total={SLIDES.length}
        current={current}
        onSelect={setCurrent}
      />

      {/* ── Frame 4 — ruler / tick-mark strip pinned to the very bottom ── */}
      <div className="absolute bottom-0 left-0 right-0 z-30 pointer-events-none">
        <img
          src={frame4}
          alt=""
          aria-hidden="true"
          className="w-full h-auto object-cover object-top select-none"
        />
      </div>
    </section>
  );
};

export default Hero;
