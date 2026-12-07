import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { SHOWREEL } from "../data/showreel";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];
const FPS = 24;

const { youtubeId, title } = SHOWREEL;
const POSTER = `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`;
const POSTER_FALLBACK = `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`;
// Privacy-enhanced embed: no tracking cookies until the visitor plays.
const EMBED_SRC = `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
const WATCH_URL = `https://www.youtube.com/watch?v=${youtubeId}`;

const pad = (n: number) => String(n).padStart(2, "0");

/** HH:MM:SS:FF — same camera-style timecode used in the contact section. */
const formatTimecode = (frames: number) => {
  const f = frames % FPS;
  const totalSeconds = Math.floor(frames / FPS);
  const s = totalSeconds % 60;
  const m = Math.floor(totalSeconds / 60) % 60;
  const h = Math.floor(totalSeconds / 3600);
  return `${pad(h)}:${pad(m)}:${pad(s)}:${pad(f)}`;
};

// ─── Viewfinder corner brackets ──────────────────────────────────────────────

const CornerBrackets: React.FC<{ hidden: boolean }> = ({ hidden }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute inset-3 sm:inset-5 z-10 transition-opacity duration-500 ${
      hidden ? "opacity-0" : "opacity-90"
    }`}
  >
    {(
      [
        "top-0 left-0",
        "top-0 right-0 rotate-90",
        "bottom-0 right-0 rotate-180",
        "bottom-0 left-0 -rotate-90",
      ] as const
    ).map((pos) => (
      <svg
        key={pos}
        width={22}
        height={22}
        viewBox="0 0 22 22"
        fill="none"
        className={`absolute ${pos}`}
      >
        <path
          d="M 21 1 L 1 1 L 1 21"
          stroke="white"
          strokeOpacity={0.8}
          strokeWidth={1.25}
        />
      </svg>
    ))}
  </div>
);

// ─── Section ─────────────────────────────────────────────────────────────────

const Showreel: React.FC = () => {
  const reduceMotion = useReducedMotion() ?? false;
  const frameRef = useRef<HTMLDivElement>(null);

  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(false);
  const [hoverFine, setHoverFine] = useState(false);
  const [warm, setWarm] = useState(false);
  const [poster, setPoster] = useState(POSTER);
  const [frames, setFrames] = useState(0);

  // Trailing "PLAY" cursor (mouse only)
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const springX = useSpring(cursorX, {
    stiffness: 260,
    damping: 28,
    mass: 0.4,
  });
  const springY = useSpring(cursorY, {
    stiffness: 260,
    damping: 28,
    mass: 0.4,
  });

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Decorative running timecode while the preview is on screen
  useEffect(() => {
    if (!inView || playing || reduceMotion) return;
    const id = window.setInterval(() => setFrames((f) => f + 1), 1000 / FPS);
    return () => window.clearInterval(id);
  }, [inView, playing, reduceMotion]);

  const start = () => {
    setPlaying(true);
    setHoverFine(false);
    // Bring the whole frame on screen, like dimming the lights.
    frameRef.current?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "center",
    });
  };

  const trackPointer = (e: React.PointerEvent, snap: boolean) => {
    if (e.pointerType !== "mouse") return;
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cursorX.set(x);
    cursorY.set(y);
    if (snap) {
      springX.jump(x);
      springY.jump(y);
    }
  };

  return (
    <section
      id="showreel"
      aria-label="Showreel"
      className="w-full bg-[#0A0A0A] text-white py-20 md:py-28 lg:py-[130px]"
    >
      {warm && (
        <link rel="preconnect" href="https://www.youtube-nocookie.com" />
      )}

      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* ── Header row (same pattern as Our Services, on dark) ── */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-12 mb-10 md:mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            className="font-neue font-bold uppercase text-[clamp(34px,4.5vw,58px)] leading-none tracking-[-0.03em]"
          >
            SHOWREEL
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="font-inter text-[11px] sm:text-[12px] font-medium uppercase leading-[1.6] tracking-[0.04em] text-white/60 max-w-[460px]"
          >
            SEE HOW WE WORK, IN MOTION.
          </motion.p>
        </div>

        {/* ── Player frame ── */}
        <motion.div
          initial={{ opacity: 0, y: 28, clipPath: "inset(7% 0% 7% 0%)" }}
          whileInView={{ opacity: 1, y: 0, clipPath: "inset(0% 0% 0% 0%)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.95, ease: EASE_OUT_EXPO }}
        >
          <div
            ref={frameRef}
            onPointerEnter={(e) => {
              setWarm(true);
              if (e.pointerType === "mouse" && !playing) {
                trackPointer(e, true);
                setHoverFine(true);
              }
            }}
            onPointerMove={(e) => trackPointer(e, false)}
            onPointerLeave={() => setHoverFine(false)}
            className="group relative mx-auto aspect-video w-[min(100%,calc((100svh_-_96px)*16/9))] overflow-hidden rounded-md bg-black shadow-[0_30px_80px_rgba(0,0,0,0.6)] ring-1 ring-white/10"
          >
            {/* Poster (YouTube thumbnail) */}
            <img
              src={poster}
              alt=""
              onError={() => setPoster(POSTER_FALLBACK)}
              draggable={false}
              className={`absolute inset-0 h-full w-full select-none object-cover transition-transform duration-[1200ms] ease-out ${
                playing ? "" : "group-hover:scale-[1.03]"
              }`}
            />

            {/* Edge vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.05)_45%,rgba(0,0,0,0.55)_100%)]"
            />

            <CornerBrackets hidden={playing} />

            {/* Camera HUD */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-5 sm:inset-x-8 top-5 sm:top-8 z-10 flex items-start justify-between transition-opacity duration-500 ${
                playing ? "opacity-0" : "opacity-100"
              }`}
            >
              <div className="flex items-center gap-2">
                <motion.span
                  animate={
                    inView && !playing
                      ? { opacity: [1, 0.2, 1] }
                      : { opacity: 0.4 }
                  }
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="inline-block h-2 w-2 rounded-full bg-red-600"
                />
                <span className="font-inter text-[10px] font-semibold uppercase tracking-[0.18em]">
                  REC
                </span>
                <span className="hidden sm:inline font-mono text-[10px] tracking-[0.12em] text-white/60 tabular-nums">
                  {formatTimecode(frames)}
                </span>
              </div>
              <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.14em] text-white/50">
                Prestige Imagery &bull; Showreel
              </span>
            </div>

            {/* ── Preview: click anywhere to play ── */}
            {!playing && (
              <>
                <button
                  type="button"
                  onClick={start}
                  aria-label={`Play showreel: ${title}`}
                  className="absolute inset-0 z-20 flex cursor-pointer items-center justify-center bg-black/10 transition-colors duration-500 hover:bg-black/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white [@media(pointer:fine)]:cursor-none"
                >
                  <motion.span
                    animate={{
                      opacity: hoverFine ? 0 : 1,
                      scale: hoverFine ? 0.85 : 1,
                    }}
                    transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                    className="flex flex-col items-center gap-4"
                  >
                    <span className="relative flex h-[84px] w-[84px] sm:h-[100px] sm:w-[100px] items-center justify-center rounded-full bg-white text-[#0A0A0A] shadow-[0_10px_40px_rgba(0,0,0,0.4)]">
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full border border-white/70 animate-ping motion-reduce:hidden [animation-duration:2.6s]"
                      />
                      <svg
                        width={30}
                        height={30}
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="translate-x-[2px]"
                      >
                        <path d="M7 4.6v14.8a.6.6 0 0 0 .92.5l11.6-7.4a.6.6 0 0 0 0-1L7.92 4.1A.6.6 0 0 0 7 4.6Z" />
                      </svg>
                    </span>
                    <span className="font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
                      Play reel
                    </span>
                  </motion.span>
                </button>

                <motion.div
                  aria-hidden="true"
                  style={{ x: springX, y: springY }}
                  className="pointer-events-none absolute left-0 top-0 z-30"
                >
                  <motion.div
                    animate={{
                      scale: hoverFine ? 1 : 0,
                      opacity: hoverFine ? 1 : 0,
                    }}
                    transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                    className="-ml-[48px] -mt-[48px] flex h-[96px] w-[96px] items-center justify-center rounded-full bg-white font-inter text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0A0A0A] shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
                  >
                    Play
                  </motion.div>
                </motion.div>
              </>
            )}

            {/* ── Playing: the YouTube player takes over the frame ── */}
            {playing && (
              <motion.iframe
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                src={EMBED_SRC}
                title={title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute inset-0 z-30 h-full w-full border-0 bg-black"
              />
            )}
          </div>
        </motion.div>

        {/* ── Caption row ── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          className="mt-5 sm:mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between font-inter text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.06em]"
        >
          <span className="text-white/70">{title}</span>
          <a
            href={WATCH_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/45 no-underline transition-colors duration-200 hover:text-white"
          >
            Watch on YouTube &#8599;
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Showreel;
