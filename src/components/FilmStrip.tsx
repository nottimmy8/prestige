import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import fashionImg from "../assets/fashion.png";
import videographyImg from "../assets/videography.png";
import documentaryImg from "../assets/documentary.png";
import weddingShootImg from "../assets/weddingshoot.jpg";
import luxuryBrandImg from "../assets/luxuryBrand.png";

// ─── Data ─────────────────────────────────────────────────────────────────────

interface FilmCardItem {
  code: string;
  label: string;
  description: string;
  image: string;
  alt: string;
}

const FILM_CARDS: FilmCardItem[] = [
  {
    code: "01A",
    label: "FASHION",
    description: "Bold editorial & fashion-forward studio direction.",
    image: fashionImg,
    alt: "Fashion photography",
  },
  {
    code: "02A",
    label: "VIDEOGRAPHY",
    description: "Cinematic motion & commercial storytelling.",
    image: videographyImg,
    alt: "Videography session",
  },
  {
    code: "03A",
    label: "DOCUMENTARY",
    description: "Authentic behind-the-scenes & real-life narratives.",
    image: documentaryImg,
    alt: "Documentary filming",
  },
  {
    code: "04A",
    label: "WEDDING SHOOT",
    description: "Timeless editorial coverage of your special day.",
    image: weddingShootImg,
    alt: "Wedding shoot photography",
  },
  {
    code: "05A",
    label: "LUXURY BRAND",
    description: "Elevated campaign visuals for luxury houses.",
    image: luxuryBrandImg,
    alt: "Luxury brand content",
  },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

// ─── Sprocket Rail ────────────────────────────────────────────────────────────

const SprocketRail: React.FC = () => (
  <div
    aria-hidden="true"
    className="w-full py-2 sm:py-2.5 flex items-center overflow-hidden select-none pointer-events-none"
  >
    <div
      className="w-full h-2.5 sm:h-3"
      style={{
        backgroundImage:
          "repeating-linear-gradient(to right, #ffffff 0px, #ffffff 16px, transparent 16px, transparent 28px)",
      }}
    />
  </div>
);

// ─── FilmStrip Section ────────────────────────────────────────────────────────

const FilmStrip: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  // Scroll-driven horizontal reel advance
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const rawX = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const reelX = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.5 });

  // Keyboard navigation when lightbox is open
  useEffect(() => {
    if (selectedIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIdx(null);
      if (e.key === "ArrowRight")
        setSelectedIdx((prev) =>
          prev === null ? null : (prev + 1) % FILM_CARDS.length
        );
      if (e.key === "ArrowLeft")
        setSelectedIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + FILM_CARDS.length) % FILM_CARDS.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIdx]);

  const activeCard = selectedIdx !== null ? FILM_CARDS[selectedIdx] : null;

  return (
    <section
      ref={sectionRef}
      aria-label="Our Specialities"
      className="relative w-full bg-white overflow-x-clip py-16 sm:py-24 md:py-28"
    >
      {/* ── Tilted 35mm Film Strip with scroll-linked reel glide ── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8, ease: EASE_OUT_EXPO }}
        style={{ x: reelX, rotate: -5 }}
        className="w-[112%] -ml-[6%] bg-black shadow-xl will-change-transform"
      >
        {/* ── Top 35mm Sprocket Rail ── */}
        <SprocketRail />

        {/* ── Inner White Bordered Frame Track ── */}
        <div className="border-y border-white/80 px-2 sm:px-3 py-1.5 sm:py-2 bg-black">
          <div className="grid grid-cols-5 gap-2 sm:gap-3">
            {FILM_CARDS.map((card, idx) => {
              const isHovered = hoveredIdx === idx;
              const isDimmed = hoveredIdx !== null && !isHovered;

              return (
                <motion.button
                  key={card.label}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onFocus={() => setHoveredIdx(idx)}
                  onBlur={() => setHoveredIdx(null)}
                  animate={{
                    opacity: isDimmed ? 0.45 : 1,
                    scale: isHovered ? 1.03 : 1,
                  }}
                  transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                  aria-label={`Inspect ${card.label} frame`}
                  className="
                    group relative overflow-hidden cursor-pointer text-left
                    border-[1.5px] sm:border-2 border-white
                    bg-neutral-900 aspect-[5/4] focus:outline-none
                  "
                >
                  <img
                    src={card.image}
                    alt={card.alt}
                    draggable={false}
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 select-none"
                  />

                  {/* Bottom gradient for label contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent pointer-events-none" />

                  {/* Top-left film frame code on hover */}
                  <span
                    className={`
                      hidden sm:inline-block absolute top-2 left-2.5
                      font-mono text-[9px] tracking-[0.14em] uppercase text-white/90
                      transition-opacity duration-200
                      ${isHovered ? "opacity-100" : "opacity-0"}
                    `}
                  >
                    FRAME {card.code}
                  </span>

                  {/* Centered Bottom Category Label */}
                  <span
                    className="
                      absolute bottom-1.5 sm:bottom-2.5 inset-x-1 text-center
                      font-neue font-medium uppercase text-white
                      text-[7px] sm:text-[10px] md:text-[12px] lg:text-[13px]
                      tracking-[0.05em] leading-none
                    "
                  >
                    {card.label}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* ── Bottom 35mm Sprocket Rail ── */}
        <SprocketRail />
      </motion.div>

      {/* ── Film Frame Lightbox Modal ── */}
      <AnimatePresence>
        {activeCard && selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeCard.label}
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
              {/* Header bar */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-white/50">
                    FRAME {activeCard.code}
                  </span>
                  <span className="font-neue font-medium uppercase text-[14px] tracking-[0.06em] text-white">
                    {activeCard.label}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedIdx(null)}
                  aria-label="Close preview"
                  className="w-8 h-8 rounded-md border border-white/20 text-white/80 hover:text-white hover:bg-white/10 flex items-center justify-center cursor-pointer transition-colors"
                >
                  &times;
                </button>
              </div>

              {/* Image */}
              <div className="relative aspect-[16/11] bg-black overflow-hidden">
                <img
                  src={activeCard.image}
                  alt={activeCard.alt}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Footer controls */}
              <div className="flex items-center justify-between gap-4 px-5 py-4 border-t border-white/10">
                <p className="font-inter text-[12px] text-white/70">
                  {activeCard.description}
                </p>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIdx(
                        (selectedIdx - 1 + FILM_CARDS.length) %
                          FILM_CARDS.length
                      )
                    }
                    className="px-3 py-1.5 rounded border border-white/20 font-inter text-[11px] uppercase tracking-[0.1em] text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIdx((selectedIdx + 1) % FILM_CARDS.length)
                    }
                    className="px-3 py-1.5 rounded border border-white/20 font-inter text-[11px] uppercase tracking-[0.1em] text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default FilmStrip;
