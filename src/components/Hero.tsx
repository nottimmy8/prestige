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
    }
  | {
      type: "split";
      left: string;
      right: string;
      duration: number;
    };

// ─── Slide data ──────────────────────────────────────────────────────────────

const GIF_DURATION_MS = 6000;

const SLIDES: MediaSlide[] = [
  // { type: "image", src: heroBanner, duration: GIF_DURATION_MS },
  { type: "video", src: hero1, duration: GIF_DURATION_MS },
  { type: "video", src: heroVideo, duration: 9000 },
  { type: "split", left: cut1, right: cut2, duration: GIF_DURATION_MS },
  { type: "split", left: cut3, right: cut4, duration: GIF_DURATION_MS },
  { type: "image", src: videography, duration: 4000 },
  // { type: "image", src: slide3, duration: 4000 },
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
  initial: { opacity: 0, scale: 1.08 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 1.03 },
  transition: { duration: 1.2, ease: [0.22, 1, 0.36, 1] as const },
};

const ImageSlide: React.FC<{ src: string }> = ({ src }) => (
  <motion.img
    key={src}
    src={src}
    alt=""
    {...slideTransition}
    className="absolute inset-0 w-full h-full object-cover object-[42%_top] sm:object-top"
  />
);

const SplitImageSlide: React.FC<{ left: string; right: string }> = ({
  left,
  right,
}) => (
  <motion.div
    {...slideTransition}
    className="absolute inset-0 grid grid-cols-2 w-full h-full"
  >
    <img src={left} alt="" className="w-full h-full object-cover object-top" />
    <img src={right} alt="" className="w-full h-full object-cover object-top" />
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
    <motion.video
      ref={videoRef}
      key={src}
      src={src}
      autoPlay
      muted
      playsInline
      preload="auto"
      onEnded={onEnded}
      {...slideTransition}
      className="absolute inset-0 w-full h-full object-cover"
    />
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

  return (
    <section
      id="home"
      aria-label="Hero"
      className="
        relative w-full overflow-hidden
        min-h-[500px]
        h-[78svh] sm:h-[clamp(520px,57vw,860px)]
        flex flex-col
      "
    >
      {/* ── Background media slideshow ── */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <AnimatePresence mode="sync">
          {SLIDES[current].type === "video" ? (
            <VideoSlide
              key={`video-${current}`}
              src={SLIDES[current].src}
              onEnded={advance}
            />
          ) : SLIDES[current].type === "split" ? (
            <SplitImageSlide
              key={`split-${current}`}
              left={SLIDES[current].left}
              right={SLIDES[current].right}
            />
          ) : (
            <ImageSlide key={`img-${current}`} src={SLIDES[current].src} />
          )}
        </AnimatePresence>

        {/* Gradient overlay — always on top of media */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.22) 0%, transparent 25%, transparent 45%, rgba(0,0,0,0.72) 100%)",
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
        <div className="text-center px-5 pb-10 sm:px-8 sm:pb-14 lg:pb-20">
          <motion.h1
            key={current}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="
              font-neue font-medium uppercase leading-none tracking-[-0.03em]
              text-white
              text-[clamp(26px,8.5vw,138px)]
              [text-shadow:0_2px_40px_rgba(0,0,0,0.5)]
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
