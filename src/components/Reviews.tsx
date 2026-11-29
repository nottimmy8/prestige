import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import img01 from "../assets/img01.jpg";
import img03 from "../assets/img03.jpg";
import img04 from "../assets/img04.jpg";
import sliderImg from "../assets/sliderImg.png";

// ─── Types & Data ─────────────────────────────────────────────────────────────

interface ReviewItem {
  id: string;
  rating: string;
  stars: number;
  quote: string;
  author: string;
  role: string;
  image: string;
}

const REVIEWS: ReviewItem[] = [
  {
    id: "review-1",
    rating: "5/5",
    stars: 5,
    quote:
      '"From Concept To Final Edit, The Entire Process Was Smooth, Creative, And Highly Professional."',
    author: "Amara Okafor",
    role: "Creative Director, Studio K",
    image: img01,
  },
  {
    id: "review-2",
    rating: "5/5",
    stars: 5,
    quote:
      '"Every Frame Captured The Exact Emotion Of Our Day. The Lighting, Direction, And Turnaround Were Unmatched."',
    author: "Tunde & Morire Adeyemi",
    role: "Wedding Clients",
    image: img03,
  },
  {
    id: "review-3",
    rating: "5/5",
    stars: 5,
    quote:
      '"Prestige Imagery Elevated Our Entire Brand Campaign. Their Eye For Detail Turned A Simple Brief Into Art."',
    author: "Zainab Mensah",
    role: "Brand Lead, Kadi.Clo",
    image: img04,
  },
];

const AVATARS = [img01, sliderImg, img03];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

// ─── Reviews Section ──────────────────────────────────────────────────────────

const Reviews: React.FC = () => {
  const [[activeIndex, direction], setSlide] = useState<[number, number]>([
    0, 1,
  ]);

  const paginate = (newDirection: number) => {
    setSlide(([prev]) => {
      const next = (prev + newDirection + REVIEWS.length) % REVIEWS.length;
      return [next, newDirection];
    });
  };

  const goTo = (index: number) => {
    setSlide(([prev]) => [index, index >= prev ? 1 : -1]);
  };

  const current = REVIEWS[activeIndex];

  return (
    <section
      id="reviews"
      aria-label="Client Reviews"
      className="w-full bg-[#F3F3F3] py-20 md:py-28 lg:py-[120px]"
    >
      <div className="max-w-[1500px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* ── Heading ── */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="
            text-center font-neue font-bold uppercase
            text-[clamp(28px,4vw,52px)] leading-none tracking-[-0.03em]
            text-[#0A0A0A] mb-10 md:mb-14
          "
        >
          REVIEWS
        </motion.h2>

        {/* ── Carousel Row: [PREVIOUS] [MAIN CARD] [NEXT] ── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
          className="flex items-stretch gap-3 sm:gap-4"
        >
          {/* ── Left Vertical Pill: PREVIOUS ── */}
          <button
            type="button"
            onClick={() => paginate(-1)}
            aria-label="Previous review"
            className="
              hidden sm:flex flex-col items-center justify-center
              w-11 lg:w-12 flex-shrink-0
              bg-white rounded-2xl cursor-pointer
              text-[#0A0A0A] transition-colors duration-200
              hover:bg-neutral-50 active:scale-[0.98]
            "
          >
            <span
              style={{ writingMode: "vertical-rl" }}
              className="font-inter text-[10px] font-medium tracking-[0.18em] uppercase select-none flex items-center gap-2"
            >
              PREVIOUS
              <span aria-hidden="true" className="text-[11px] leading-none">
                &rsaquo;
              </span>
            </span>
          </button>

          {/* ── Center White Review Card ── */}
          <div className="flex-1 min-w-0 bg-white rounded-2xl p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-8 lg:gap-10 items-stretch">
              {/* ── Left Content Column ── */}
              <div className="flex flex-col justify-between min-h-[280px] lg:min-h-[380px]">
                {/* Top: Rating + Animated Quote */}
                <div>
                  <div className="flex items-center gap-3 mb-7">
                    <span className="font-inter text-[12px] font-semibold text-[#0A0A0A]">
                      {current.rating}
                    </span>
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${current.stars} out of 5 stars`}
                    >
                      {Array.from({ length: current.stars }).map((_, sIdx) => (
                        <svg
                          key={sIdx}
                          width={13}
                          height={13}
                          viewBox="0 0 24 24"
                          fill="#0A0A0A"
                          aria-hidden="true"
                        >
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      ))}
                    </div>
                  </div>

                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, x: direction * 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: direction * -24 }}
                      transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                    >
                      <blockquote className="font-neue font-medium text-[clamp(20px,2.1vw,29px)] leading-[1.32] tracking-[-0.015em] text-[#0A0A0A]">
                        {current.quote}
                      </blockquote>
                      <p className="mt-4 font-inter text-[12px] text-neutral-500">
                        <span className="font-semibold text-[#0A0A0A]">
                          {current.author}
                        </span>{" "}
                        — {current.role}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Bottom: Divider + Overlapping Avatar Stack */}
                <div className="pt-8">
                  <div className="w-full h-px bg-neutral-200 mb-6" />

                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex items-center -space-x-2.5">
                        {AVATARS.map((avatar, aIdx) => (
                          <button
                            key={aIdx}
                            type="button"
                            onClick={() => goTo(aIdx)}
                            aria-label={`View review ${aIdx + 1}`}
                            className={`
                              relative w-10 h-10 rounded-full overflow-hidden
                              ring-2 cursor-pointer transition-transform duration-200 hover:scale-105 hover:z-10
                              ${
                                aIdx === activeIndex
                                  ? "ring-[#0A0A0A] z-10"
                                  : "ring-white"
                              }
                            `}
                          >
                            <img
                              src={avatar}
                              alt=""
                              className="w-full h-full object-cover object-top"
                            />
                          </button>
                        ))}
                      </div>
                      <span className="font-inter text-[12px] font-medium text-[#0A0A0A]">
                        + 3 More
                      </span>
                    </div>

                    <span className="font-inter text-[11px] font-medium text-neutral-400 tabular-nums">
                      0{activeIndex + 1} / 0{REVIEWS.length}
                    </span>
                  </div>
                </div>
              </div>

              {/* ── Right Image Column ── */}
              <div className="relative overflow-hidden rounded-xl bg-neutral-100 h-[280px] sm:h-[340px] lg:h-[400px]">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.img
                    key={current.id}
                    src={current.image}
                    alt={current.author}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                    className="w-full h-full object-cover object-top"
                  />
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* ── Right Vertical Pill: NEXT ── */}
          <button
            type="button"
            onClick={() => paginate(1)}
            aria-label="Next review"
            className="
              hidden sm:flex flex-col items-center justify-center
              w-11 lg:w-12 flex-shrink-0
              bg-white rounded-2xl cursor-pointer
              text-[#0A0A0A] transition-colors duration-200
              hover:bg-neutral-50 active:scale-[0.98]
            "
          >
            <span
              style={{ writingMode: "vertical-rl" }}
              className="font-inter text-[10px] font-medium tracking-[0.18em] uppercase select-none flex items-center gap-2"
            >
              NEXT
              <span aria-hidden="true" className="text-[11px] leading-none">
                &rsaquo;
              </span>
            </span>
          </button>
        </motion.div>

        {/* ── Mobile Navigation Pills (< sm) ── */}
        <div className="flex sm:hidden items-center justify-between gap-3 mt-4">
          <button
            type="button"
            onClick={() => paginate(-1)}
            className="flex-1 h-11 bg-white rounded-xl font-inter text-[11px] font-medium tracking-[0.14em] uppercase text-[#0A0A0A] cursor-pointer"
          >
            &lsaquo; Previous
          </button>
          <button
            type="button"
            onClick={() => paginate(1)}
            className="flex-1 h-11 bg-white rounded-xl font-inter text-[11px] font-medium tracking-[0.14em] uppercase text-[#0A0A0A] cursor-pointer"
          >
            Next &rsaquo;
          </button>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
