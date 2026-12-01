import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import prestigeImg from "../assets/prestigeImg.jpg";
import prestigeImg2 from "../assets/prestigeImg2.jpg";

// ─── Constants ────────────────────────────────────────────────────────────────

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

// ─── Live Timecode Helper ─────────────────────────────────────────────────────

function formatTimecode(totalFrames: number): string {
  const fps = 24;
  const frames = totalFrames % fps;
  const totalSeconds = Math.floor(totalFrames / fps);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60) % 60;
  const hours = Math.floor(totalSeconds / 3600);

  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
}

// ─── Capture Vision Section ───────────────────────────────────────────────────

const CaptureVision: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.35 });
  const [frames, setFrames] = useState(0);

  // Tick 24fps timecode only while user is actively viewing this section
  useEffect(() => {
    if (!isInView) return;
    const interval = window.setInterval(() => {
      setFrames((prev) => prev + 1);
    }, 1000 / 24);
    return () => window.clearInterval(interval);
  }, [isInView]);

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-label="Let's Capture Your Vision"
      className="w-full bg-white py-16 md:py-24 lg:py-[110px] overflow-hidden"
    >
      <div className="relative max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-14 py-12 md:py-16">
        {/* ── Top-Left Viewfinder Corner Bracket + Live REC HUD ── */}
        <motion.div
          animate={
            isInView
              ? { opacity: 1, scale: [1, 1.04, 1] }
              : { opacity: 0.45, scale: 1 }
          }
          transition={{
            opacity: { duration: 0.4 },
            scale: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
          }}
          className="absolute top-0 left-6 sm:left-10 lg:left-14 z-20 flex items-start gap-3.5 pointer-events-none"
        >
          <svg
            width={28}
            height={28}
            viewBox="0 0 28 28"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M 28 1.5 L 1.5 1.5 L 1.5 28"
              stroke="#0A0A0A"
              strokeWidth={2.5}
            />
          </svg>

          <div className="flex items-center gap-2 pt-0.5">
            <motion.span
              animate={isInView ? { opacity: [1, 0.2, 1] } : { opacity: 0.3 }}
              transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
              className="w-2 h-2 rounded-full bg-red-600 inline-block"
            />
            <span className="font-inter text-[10px] font-semibold tracking-[0.18em] uppercase text-[#0A0A0A]">
              REC
            </span>
            <span className="hidden sm:inline font-mono text-[10px] tracking-[0.12em] text-neutral-500 tabular-nums">
              {formatTimecode(frames)}
            </span>
          </div>
        </motion.div>

        {/* ── Top-Right Camera Telemetry ── */}
        <motion.div
          animate={{ opacity: isInView ? 1 : 0.35 }}
          transition={{ duration: 0.4 }}
          aria-hidden="true"
          className="hidden sm:flex absolute top-0.5 right-6 sm:right-10 lg:right-14 z-20 items-center gap-3 pointer-events-none"
        >
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-neutral-400">
            RAW 4K &bull; 24FPS &bull; ISO 400
          </span>
        </motion.div>

        {/* ── Bottom-Left Focus Indicator ── */}
        <motion.div
          animate={{ opacity: isInView ? 1 : 0.35 }}
          transition={{ duration: 0.4 }}
          aria-hidden="true"
          className="hidden sm:flex absolute bottom-0.5 left-6 sm:left-10 lg:left-14 z-20 items-center gap-2 pointer-events-none"
        >
          {/* <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-neutral-400">
            AF-C [+] &bull; f/1.8
          </span> */}
        </motion.div>

        {/* ── Bottom-Right Viewfinder Corner Bracket ── */}
        <motion.div
          animate={
            isInView
              ? { opacity: 1, scale: [1, 1.04, 1] }
              : { opacity: 0.45, scale: 1 }
          }
          transition={{
            opacity: { duration: 0.4 },
            scale: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
          }}
          aria-hidden="true"
          className="absolute bottom-0 right-6 sm:right-10 lg:right-14 z-20 pointer-events-none"
        >
          <svg width={28} height={28} viewBox="0 0 28 28" fill="none">
            <path
              d="M 26.5 0 L 26.5 26.5 L 0 26.5"
              stroke="#0A0A0A"
              strokeWidth={2.5}
            />
          </svg>
        </motion.div>

        {/* ── Left Vertical Label: CAPTURE YOUR DREAMS ── */}
        <div
          aria-hidden="true"
          className="hidden md:flex absolute left-6 sm:left-10 lg:left-14 top-1/2 -translate-y-1/2 z-10 pointer-events-none"
        >
          <span
            style={{ writingMode: "vertical-rl" }}
            className="rotate-180 font-inter text-[11px] font-medium tracking-[0.2em] uppercase text-[#0A0A0A] select-none"
          >
            CAPTURE YOUR DREAMS
          </span>
        </div>

        {/* ── Right Vertical Label: CAPTURE YOUR DREAMS ── */}
        <div
          aria-hidden="true"
          className="hidden md:flex absolute right-6 sm:right-10 lg:right-14 top-1/2 -translate-y-1/2 z-10 pointer-events-none"
        >
          <span
            style={{ writingMode: "vertical-rl" }}
            className="rotate-180 font-inter text-[11px] font-medium tracking-[0.2em] uppercase text-[#0A0A0A] select-none"
          >
            CAPTURE YOUR DREAMS
          </span>
        </div>

        {/* ── Center Viewfinder Content ── */}
        <div className="relative flex flex-col items-center">
          {/* Dual Portrait Frames */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
            className="relative grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 w-full max-w-[660px]"
          >
            {/* Subtle Center Autofocus Reticle between the two frames */}
            <motion.div
              aria-hidden="true"
              animate={
                isInView
                  ? { opacity: [0.35, 0.85, 0.35], scale: [0.96, 1.04, 0.96] }
                  : { opacity: 0.2, scale: 1 }
              }
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="hidden sm:flex pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 items-center justify-center w-9 h-9"
            >
              <span className="absolute w-5 h-[1px] bg-white/80 mix-blend-difference" />
              <span className="absolute h-5 w-[1px] bg-white/80 mix-blend-difference" />
            </motion.div>

            {/* Frame 1 — prestigeImg */}
            <div className="group relative border-2 border-neutral-300 bg-neutral-100 overflow-hidden aspect-[4/4.6]">
              <img
                src={prestigeImg}
                alt="Monochrome editorial portrait"
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Active focus corner ticks */}
              <motion.span
                aria-hidden="true"
                animate={isInView ? { opacity: [0.4, 1, 0.4] } : { opacity: 0 }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-white/80"
              />
              <motion.span
                aria-hidden="true"
                animate={isInView ? { opacity: [0.4, 1, 0.4] } : { opacity: 0 }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-white/80"
              />
            </div>

            {/* Frame 2 — prestigeImg2 */}
            <div className="group relative border-2 border-neutral-300 bg-neutral-100 overflow-hidden aspect-[4/4.6]">
              <img
                src={prestigeImg2}
                alt="Studio editorial portrait"
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
              {/* Active focus corner ticks */}
              <motion.span
                aria-hidden="true"
                animate={isInView ? { opacity: [0.4, 1, 0.4] } : { opacity: 0 }}
                transition={{
                  duration: 1.8,
                  delay: 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute top-2.5 left-2.5 w-3 h-3 border-t border-l border-white/80"
              />
              <motion.span
                aria-hidden="true"
                animate={isInView ? { opacity: [0.4, 1, 0.4] } : { opacity: 0 }}
                transition={{
                  duration: 1.8,
                  delay: 0.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="pointer-events-none absolute bottom-2.5 right-2.5 w-3 h-3 border-b border-r border-white/80"
              />
            </div>
          </motion.div>

          {/* ── Headline ── */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="
              mt-10 md:mt-12 text-center
              font-neue font-medium uppercase
              text-[clamp(28px,5vw,66px)] leading-[1.06] tracking-[-0.025em]
              text-[#0A0A0A]
            "
          >
            LET&rsquo;S CAPTURE YOUR VISION
          </motion.h2>

          {/* ── Book Now CTA ── */}
          <motion.a
            href="https://wa.me/2349167769692"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.6, delay: 0.18, ease: EASE_OUT_EXPO }}
            className="
              mt-6 md:mt-8 inline-flex items-center justify-center
              h-[48px] px-10
              bg-[#060E14] text-white
              font-inter text-[12px] font-semibold tracking-[0.04em]
              rounded-md no-underline whitespace-nowrap
              transition-colors duration-200 hover:bg-neutral-800
            "
          >
            Book Now
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default CaptureVision;
