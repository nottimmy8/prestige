import React from "react";
import { motion } from "framer-motion";
import movierail from "../assets/movierail.png";
import movierail2 from "../assets/movierail2.png";
import img01 from "../assets/img01.jpg";
import img02 from "../assets/img02.jpg";
import img03 from "../assets/img03.jpg";
import img04 from "../assets/img04.jpg";
import sliderImg from "../assets/sliderImg.png";

// ─── Data ─────────────────────────────────────────────────────────────────────

const FILM_CARDS = [
  { label: "VIDEOGRAPHY", image: img01, alt: "Videography session" },
  { label: "WEDDING SHOOT", image: img03, alt: "Wedding photography" },
  { label: "PHOTOGRAPHY", image: sliderImg, alt: "Fashion photography" },
  { label: "DOCUMENTARY", image: img04, alt: "Documentary filming" },
  { label: "PRODUCT SHOOT", image: img02, alt: "Product photography" },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

// ─── FilmStrip Section ────────────────────────────────────────────────────────

const FilmStrip: React.FC = () => (
  /*
   * Section: white bg, overflow-hidden, no extra padding.
   * We give it a fixed height so the rotated inner strip peeks out
   * correctly at top and bottom.
   */
  <section
    aria-label="Our Specialities"
    className="w-full bg-white overflow-hidden"
    style={{ height: "clamp(280px, 36vw, 480px)" }}
  >
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
      /*
       * Inner strip:
       *  - 150% wide so it bleeds past both viewport edges when rotated.
       *  - centered with negative left margin.
       *  - rotated -8° around its own center.
       *  - top/bottom positioned so the strip lands in mid-section.
       */
      style={{
        position: "relative",
        width: "160%",
        left: "-30%",
        top: "50%",
        transform: "translateY(-50%) rotate(-8deg)",
        transformOrigin: "center center",
      }}
    >
      {/* ── Top perforated white rail ── */}
      <img
        src={movierail}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="w-full block select-none pointer-events-none"
        style={{ height: "clamp(18px, 2.4vw, 36px)" }}
      />

      {/* ── Black film body with photo cards ── */}
      <div
        className="bg-black flex items-stretch"
        style={{
          gap: "clamp(6px, 0.6vw, 12px)",
          padding: "clamp(8px,1vw,16px) clamp(8px,1vw,16px)",
        }}
      >
        {FILM_CARDS.map((card, idx) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.5,
              delay: idx * 0.08,
              ease: EASE_OUT_EXPO,
            }}
            className="relative flex-1 min-w-0 overflow-hidden group cursor-pointer bg-neutral-800"
            style={{ aspectRatio: "4/5" }}
          >
            <img
              src={card.image}
              alt={card.alt}
              draggable={false}
              className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105 select-none"
            />
            {/* Gradient scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

            {/* Category label */}
            <span
              className="absolute bottom-2.5 left-3 font-neue font-medium uppercase text-white leading-none tracking-[0.04em]"
              style={{ fontSize: "clamp(9px, 1.1vw, 14px)" }}
            >
              {card.label}
            </span>
          </motion.div>
        ))}
      </div>

      {/* ── Bottom perforated white rail ── */}
      <img
        src={movierail2}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="w-full block select-none pointer-events-none"
        style={{ height: "clamp(18px, 2.4vw, 36px)" }}
      />
    </motion.div>
  </section>
);

export default FilmStrip;
