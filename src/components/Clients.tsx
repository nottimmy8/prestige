import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { CLIENTS, type ClientItem } from "../data/clients";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];
const STRIP_SIZE = 5;

const frameCode = (index: number) => `C${String(index + 1).padStart(2, "0")}`;

// ─── Wordmark (used when a client has no logo file) ──────────────────────────

const WORDMARK_STYLES: Record<NonNullable<ClientItem["wordmark"]>, string> = {
  bold: "font-bold tracking-[-0.03em]",
  light: "font-normal tracking-[-0.02em]",
  italic: "font-medium italic tracking-[-0.02em]",
  spaced: "font-medium uppercase tracking-[0.18em] text-[0.72em]",
  caps: "font-bold uppercase tracking-[0.05em] text-[0.88em]",
};

const ClientMark: React.FC<{ client: ClientItem; className?: string }> = ({
  client,
  className = "",
}) =>
  client.logo ? (
    <img
      src={client.logo}
      alt={client.name}
      draggable={false}
      className={`object-contain brightness-0 invert ${className}`}
    />
  ) : (
    <span
      className={`font-neue whitespace-nowrap leading-none ${
        WORDMARK_STYLES[client.wordmark ?? "bold"]
      } ${className}`}
    >
      {client.name}
    </span>
  );

// ─── 35mm strip (mirrors the FilmStrip section, but runs on its own) ─────────

/**
 * Perforations are sized to the frame cell (--cell / --holes) so that one copy
 * of the strip is a whole number of holes wide. That is what makes the loop
 * seamless: when the track wraps, the pattern lines up exactly.
 */
const SprocketRail: React.FC = () => (
  <div
    aria-hidden="true"
    className="w-full py-2 sm:py-2.5 flex items-center overflow-hidden select-none pointer-events-none"
  >
    <div
      className="w-full h-2.5 sm:h-3"
      style={{
        backgroundImage:
          "linear-gradient(to right, #ffffff 57%, transparent 57%)",
        backgroundSize: "calc((var(--frame) + var(--gap)) / var(--holes)) 100%",
      }}
    />
  </div>
);

const COPIES = 3; // enough to cover ultra-wide screens while one copy wraps

/** Wraps v into (-w, 0] so the track can loop forever. */
const wrapTrack = (v: number, w: number) => ((v % w) - w) % w;

interface StripProps {
  clients: ClientItem[];
  startIndex: number;
  /** 1 = reel travels left, -1 = travels right. */
  direction: 1 | -1;
  /** Cruising speed in px per second. */
  speed: number;
  /** 0–1 starting offset so the two strips never line up. */
  phase: number;
  /** In view and nothing else is holding it still. */
  running: boolean;
  reduceMotion: boolean;
  hoveredIdx: number | null;
  setHoveredIdx: (idx: number | null) => void;
  onSelect: (idx: number) => void;
}

const Strip: React.FC<StripProps> = ({
  clients,
  startIndex,
  direction,
  speed,
  phase,
  running,
  reduceMotion,
  hoveredIdx,
  setHoveredIdx,
  onSelect,
}) => {
  const groupRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const groupWidth = useRef(0);
  const currentSpeed = useRef(0);
  const pointerInside = useRef(false);

  // Measure one copy of the strip; keep the loop correct on resize.
  useEffect(() => {
    const el = groupRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.offsetWidth;
      if (!w) return;
      const firstMeasure = groupWidth.current === 0;
      groupWidth.current = w;
      x.set(wrapTrack(firstMeasure ? -w * phase : x.get(), w));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [x, phase]);

  // One animation loop; speed eases toward its target, so starting, pausing
  // and resuming all glide instead of snapping.
  useAnimationFrame((_, deltaMs) => {
    const w = groupWidth.current;
    if (reduceMotion || !w) return;

    const dt = Math.min(deltaMs, 50) / 1000; // ignore long gaps (tab switches)
    const target = running && !pointerInside.current ? speed : 0;
    const ease = 1 - Math.exp(-dt * 4.5);
    currentSpeed.current += (target - currentSpeed.current) * ease;

    if (Math.abs(currentSpeed.current) < 0.05 && target === 0) return;
    x.set(wrapTrack(x.get() - direction * currentSpeed.current * dt, w));
  });

  const copies = reduceMotion ? 1 : COPIES;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
      className="md:-rotate-[4deg]"
    >
      <div
        onPointerEnter={() => {
          pointerInside.current = true;
        }}
        onPointerLeave={() => {
          pointerInside.current = false;
          setHoveredIdx(null);
        }}
        className={`md:w-[104%] md:-ml-[2%] bg-black shadow-xl ${
          reduceMotion ? "overflow-x-auto" : "overflow-hidden"
        }`}
      >
        <motion.div
          style={{ x: reduceMotion ? 0 : x }}
          className="flex w-max will-change-transform"
        >
          {Array.from({ length: copies }).map((_, copy) => (
            <div
              key={copy}
              ref={copy === 0 ? groupRef : undefined}
              aria-hidden={copy > 0 ? true : undefined}
              className="
                shrink-0
                [--frame:210px] [--gap:8px] [--holes:8]
                sm:[--frame:260px] sm:[--gap:12px] sm:[--holes:10]
                lg:[--frame:300px] lg:[--holes:11]
              "
            >
              <SprocketRail />

              <div className="flex border-y border-white/80 bg-black py-1.5 sm:py-2">
                {clients.map((client, i) => {
                  const idx = startIndex + i;
                  const isHovered = hoveredIdx === idx;
                  const isDimmed = hoveredIdx !== null && !isHovered;

                  return (
                    <motion.button
                      key={client.id}
                      type="button"
                      tabIndex={copy > 0 ? -1 : undefined}
                      onClick={() => onSelect(idx)}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      onFocus={() => setHoveredIdx(idx)}
                      onBlur={() => setHoveredIdx(null)}
                      animate={{
                        opacity: isDimmed ? 0.45 : 1,
                        scale: isHovered ? 1.03 : 1,
                      }}
                      transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                      aria-label={`${client.name} — ${client.category}. Open frame`}
                      className="
                        group relative shrink-0 overflow-hidden cursor-pointer text-left
                        w-[var(--frame)] mr-[var(--gap)]
                        border-[1.5px] sm:border-2 border-white
                        bg-neutral-900 aspect-[5/4]
                        focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black
                      "
                    >
                      <img
                        src={client.image}
                        alt=""
                        loading="lazy"
                        draggable={false}
                        className="h-full w-full select-none object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      {/* Even scrim so every wordmark stays legible on any photograph */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/50"
                      />

                      {/* Frame code, revealed on hover — same as FilmStrip */}
                      <span
                        aria-hidden="true"
                        className={`hidden sm:inline-block absolute top-2 left-2.5 font-mono text-[9px] tracking-[0.14em] uppercase text-white/90 transition-opacity duration-200 ${
                          isHovered ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        FRAME {frameCode(idx)}
                      </span>

                      {/* Client mark */}
                      <div className="absolute inset-x-2 top-1/2 flex -translate-y-[58%] justify-center text-white">
                        <ClientMark
                          client={client}
                          className="max-h-7 sm:max-h-9 max-w-[75%] text-[clamp(15px,1.7vw,26px)] drop-shadow-[0_1px_10px_rgba(0,0,0,0.55)]"
                        />
                      </div>

                      {/* Category label */}
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1.5 sm:bottom-2.5 inset-x-1 text-center font-neue font-medium uppercase text-white text-[9px] sm:text-[10px] md:text-[11px] lg:text-[12px] tracking-[0.05em] leading-none"
                      >
                        {client.category}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              <SprocketRail />
            </div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};

// ─── Lightbox (same dark treatment as FilmStrip's) ───────────────────────────

const Lightbox: React.FC<{
  index: number;
  onClose: () => void;
  onStep: (dir: 1 | -1) => void;
}> = ({ index, onClose, onStep }) => {
  const client = CLIENTS[index];
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, onStep]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${client.name} — ${client.category}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-8"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[720px] bg-[#0B0B0B] border border-white/20 rounded-xl overflow-hidden shadow-2xl"
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.16em] text-white/50">
              FRAME {frameCode(index)}
            </span>
            <span className="font-neue font-medium uppercase text-[14px] tracking-[0.06em] text-white">
              {client.name}
            </span>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="w-8 h-8 rounded-md border border-white/20 text-white/80 hover:text-white hover:bg-white/10 flex items-center justify-center cursor-pointer transition-colors"
          >
            &times;
          </button>
        </div>

        <div className="relative aspect-[16/11] bg-black overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={client.id}
              src={client.image}
              alt={`${client.name} — ${client.category}`}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </AnimatePresence>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20"
          />
          <div className="absolute bottom-4 left-5 text-white">
            <ClientMark
              client={client}
              className="max-h-9 text-[26px] sm:text-[32px]"
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 px-5 py-4 border-t border-white/10">
          <div className="min-w-0">
            <p className="font-inter text-[10px] font-medium uppercase tracking-[0.12em] text-white/45">
              {client.category}
            </p>
            <p className="mt-1 font-inter text-[12px] text-white/70">
              {client.description}
            </p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={() => onStep(-1)}
              className="px-3 py-1.5 rounded border border-white/20 font-inter text-[11px] uppercase tracking-[0.1em] text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
            >
              Prev
            </button>
            <button
              type="button"
              onClick={() => onStep(1)}
              className="px-3 py-1.5 rounded border border-white/20 font-inter text-[11px] uppercase tracking-[0.1em] text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
            >
              Next
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// ─── Section ─────────────────────────────────────────────────────────────────

const Clients: React.FC = () => {
  const stripsRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const reduceMotion = useReducedMotion() ?? false;
  // Strips only travel while they are on screen (with a little lead-in margin).
  const stripsInView = useInView(stripsRef, { margin: "120px 0px 120px 0px" });

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const openFrame = (idx: number) => {
    triggerRef.current = document.activeElement as HTMLElement | null;
    setSelectedIdx(idx);
  };

  const closeFrame = () => {
    setSelectedIdx(null);
    triggerRef.current?.focus();
  };

  const stepFrame = React.useCallback((dir: 1 | -1) => {
    setSelectedIdx((prev) =>
      prev === null ? null : (prev + dir + CLIENTS.length) % CLIENTS.length,
    );
  }, []);

  // Hold still while a frame is open in the lightbox.
  const stripsRunning = stripsInView && selectedIdx === null;

  return (
    <section
      id="clients"
      aria-label="Our Clients"
      className="w-full overflow-x-clip bg-white py-20 md:py-28 lg:py-[130px]"
    >
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* ── Header row (same pattern as Our Services) ── */}
        {/* <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-12 mb-10 md:mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            className="font-neue font-bold uppercase text-[clamp(34px,4.5vw,58px)] leading-none tracking-[-0.03em] text-[#0A0A0A]"
          >
            OUR CLIENTS
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="font-inter text-[11px] sm:text-[12px] font-medium uppercase leading-[1.6] tracking-[0.04em] text-neutral-600 max-w-[460px]"
          >
            THE BRANDS, LABELS AND ORGANISATIONS THAT TRUST PRESTIGE IMAGERY
            WITH THEIR STORY.
          </motion.p>
        </div> */}

        {/* ── Label bar (same pattern as the Services tab bar) ── */}
        {/* <div className="flex items-center justify-between border-b border-[#0A0A0A]/15">
          <span className="relative pb-3.5 font-inter text-[13px] sm:text-[14px] font-medium text-[#0A0A0A]">
            Selected clients
            <span className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#0A0A0A]" />
          </span>
          <span className="pb-3.5 font-inter text-[12px] text-[#0A0A0A]/45">
            <span className="hidden md:inline">
              Hover to pause &middot; click a frame to inspect
            </span>
            <span className="md:hidden">Tap a frame to inspect</span>
          </span>
        </div> */}
      </div>

      {/* ── Two parallel 35mm strips, travelling in opposite directions ── */}
      <div
        ref={stripsRef}
        role="group"
        aria-label="Clients we have worked with"
        className="mt-10 md:mt-20 flex flex-col gap-4 md:gap-8 md:px-0"
      >
        <Strip
          clients={CLIENTS.slice(0, STRIP_SIZE)}
          startIndex={0}
          direction={1}
          speed={42}
          phase={0}
          running={stripsRunning}
          reduceMotion={reduceMotion}
          hoveredIdx={hoveredIdx}
          setHoveredIdx={setHoveredIdx}
          onSelect={openFrame}
        />
        <Strip
          clients={CLIENTS.slice(STRIP_SIZE, STRIP_SIZE * 2)}
          startIndex={STRIP_SIZE}
          direction={-1}
          speed={34}
          phase={0.4}
          running={stripsRunning}
          reduceMotion={reduceMotion}
          hoveredIdx={hoveredIdx}
          setHoveredIdx={setHoveredIdx}
          onSelect={openFrame}
        />
      </div>

      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* ── Hand-off to the contact section ── */}
        {/* <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          className="mt-16 md:mt-24 pt-8 border-t border-[#0A0A0A]/15 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="font-neue text-[20px] sm:text-[26px] font-medium leading-tight tracking-[-0.02em] text-[#0A0A0A]">
            Your brand could be next.
          </p>
          <a
            href="#contact"
            className="
              inline-flex h-[48px] items-center justify-center gap-2.5 px-7
              bg-[#0A0A0A] text-white rounded-md no-underline whitespace-nowrap
              font-inter text-[12px] font-semibold tracking-[0.06em]
              transition-colors duration-200 hover:bg-neutral-800
            "
          >
            Start a project
            <span aria-hidden="true">&rarr;</span>
          </a>
        </motion.div> */}
      </div>

      <AnimatePresence>
        {selectedIdx !== null && (
          <Lightbox
            index={selectedIdx}
            onClose={closeFrame}
            onStep={stepFrame}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Clients;
