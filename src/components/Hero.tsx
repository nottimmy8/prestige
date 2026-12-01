import React, { useState, useEffect, useCallback, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import frame4 from "../assets/Frame 4.png";
import Navbar from "./Navbar";

// ─── Media assets ────────────────────────────────────────────────────────────

// import heroBanner from "../assets/heroBanner.gif";
import hero1 from "../assets/hero1.mp4"; // NOTE: original VP9 encoded; re‑encode to H.264 offline for full compatibility
import cut1 from "../assets/cut1.jpg";
import cut2 from "../assets/cut2.jpg";
import cut3 from "../assets/cut3.jpg";
import cut4 from "../assets/cut4.jpg";
// import slide3 from "../assets/slide3.png";
import videography from "../assets/videography.png";
import heroVideo from "../assets/theluxurynetworkng_2026-05-29_01-07-56_3907597995238425258_5567737914.mp4";

// ─── Types ───────────────────────────────────────────────────────────────────

type CornerPosition = "top-left" | "top-right" | "bottom-left" | "bottom-right";

type MediaSlide =
  | {
      type: "image" | "video";
      src: string;
      /** Duration in ms this slide stays visible (0 = wait for video onEnded) */
      duration: number;
      objectPosition?: string;
    }
  | {
      type: "split";
      left: string;
      right: string;
      duration: number;
      objectPosition?: string;
    };

// ─── Slide data ──────────────────────────────────────────────────────────────

const GIF_DURATION_MS = 6000;

const SLIDES: MediaSlide[] = [
  {
    type: "split",
    left: cut1,
    right: cut2,
    duration: GIF_DURATION_MS,
    objectPosition: "object-[center_20%]",
  },
  { type: "video", src: heroVideo, duration: 9000 },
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
  { type: "video", src: hero1, duration: GIF_DURATION_MS },
];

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
  initial: { opacity: 0, scale: 1.03 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 1.01 },
  transition: { duration: 1.0, ease: [0.22, 1, 0.36, 1] as const },
};

const ImageSlide: React.FC<{ src: string; objectPosition?: string }> = ({
  src,
  objectPosition = "object-center",
}) => (
  <motion.img
    key={src}
    src={src}
    alt=""
    {...slideTransition}
    className={`absolute inset-0 w-full h-full object-cover ${objectPosition}`}
  />
);

const SplitImageSlide: React.FC<{
  left: string;
  right: string;
  objectPosition?: string;
}> = ({ left, right, objectPosition = "object-[center_20%]" }) => (
  <motion.div
    {...slideTransition}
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
  src: string;
  onEnded: () => void;
}> = ({ src, onEnded }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = true;
    el.play().catch(() => {});
  }, [src]);

  return (
    <motion.div
      {...slideTransition}
      className="
        absolute inset-0 w-full h-full
        bg-[radial-gradient(circle_at_center,#181818_0%,#080808_75%)]
      "
    >
      <video
        ref={videoRef}
        key={src}
        src={src}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={onEnded}
        onError={onEnded}
        className="w-full h-full object-cover object-[center_20%] sm:object-contain"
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
  <div className="absolute bottom-10 sm:bottom-14 lg:bottom-[72px] left-1/2 -translate-x-1/2 z-30 flex items-center gap-2.5">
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
  const currentDuration = SLIDES[current].duration;

  const advance = useCallback(() => {
    setCurrent((prev) => (prev + 1) % SLIDES.length);
  }, []);

  // Auto-advance after slide duration (videos with duration > 0 cap at that duration; 0 waits for onEnded)
  useEffect(() => {
    if (currentDuration <= 0) return;

    const id = setTimeout(advance, currentDuration);
    return () => clearTimeout(id);
  }, [current, currentDuration, advance]);

  const activeSlide = SLIDES[current];

  return (
    <section
      id="home"
      aria-label="Hero"
      className="
        relative w-full overflow-hidden bg-[#090909]
        min-h-[500px]
        h-[72svh] sm:h-[clamp(560px,62vw,900px)]
        flex flex-col
      "
    >
      {/* ── Background media slideshow ── */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <AnimatePresence mode="sync">
          {activeSlide.type === "video" ? (
            <VideoSlide
              key={`video-${current}`}
              src={activeSlide.src}
              onEnded={advance}
            />
          ) : activeSlide.type === "split" ? (
            <SplitImageSlide
              key={`split-${current}`}
              left={activeSlide.left}
              right={activeSlide.right}
              objectPosition={activeSlide.objectPosition}
            />
          ) : (
            <ImageSlide
              key={`img-${current}`}
              src={activeSlide.src}
              objectPosition={activeSlide.objectPosition}
            />
          )}
        </AnimatePresence>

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
        <div className="text-center px-5 pb-12 sm:px-8 sm:pb-14 lg:pb-16 pointer-events-none">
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
