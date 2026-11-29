import React from "react";
import heroImage from "../assets/banner.png";
import frame4 from "../assets/Frame 4.png";
import Navbar from "./Navbar";

// ─── Types ───────────────────────────────────────────────────────────────────

type CornerPosition = "top-left" | "top-right" | "bottom-left" | "bottom-right";

// ─── Corner Bracket ───────────────────────────────────────────────────────────

const CORNER_PATHS: Record<CornerPosition, string> = {
  "top-left": "M 28 0 L 0 0 L 0 28",
  "top-right": "M 0 0 L 28 0 L 28 28",
  "bottom-left": "M 0 0 L 0 28 L 28 28",
  "bottom-right": "M 28 0 L 28 28 L 0 28",
};

const CORNER_POSITIONS: Record<CornerPosition, string> = {
  "top-left": "top-3.5 left-4 sm:top-5 sm:left-8 lg:left-[60px]",
  "top-right": "top-3.5 right-4 sm:top-5 sm:right-8 lg:right-[60px]",
  "bottom-left": "bottom-8 left-4 sm:bottom-12 sm:left-8 lg:bottom-14 lg:left-[60px]",
  "bottom-right": "bottom-8 right-4 sm:bottom-12 sm:right-8 lg:bottom-14 lg:right-[60px]",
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

// ─── Hero Section ─────────────────────────────────────────────────────────────

const Hero: React.FC = () => (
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
    {/* ── Background image ── */}
    <div className="absolute inset-0 z-0" aria-hidden="true">
      <img
        src={heroImage}
        alt=""
        className="w-full h-full object-cover object-[42%_top] sm:object-top"
      />
      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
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
        <h1
          className="
            font-neue font-medium uppercase leading-none tracking-[-0.03em]
            text-white
            text-[clamp(26px,8.5vw,138px)]
            [text-shadow:0_2px_40px_rgba(0,0,0,0.5)]
            whitespace-nowrap
          "
        >
          PRESTIGE IMAGERY
        </h1>
      </div>
    </div>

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

export default Hero;
