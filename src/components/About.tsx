import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import slide1 from "../assets/slide1.jpg";
import slide2 from "../assets/slide2.png";
import slide3 from "../assets/slide3.png";
import slide4 from "../assets/slide4.jpg";
import slide6 from "../assets/slide6.jpg";
import slide7 from "../assets/slide7.jpg";

// ─── Constants ────────────────────────────────────────────────────────────────

const HEADLINE_TEXT =
  "A COLLECTIVE OF EXPERTS COMMITTED TO DELIVERING EXCELLENCE";

const SLIDE_IMAGES = [
  { src: slide1, alt: "Prestige Imagery portfolio 1" },
  { src: slide2, alt: "Prestige Imagery portfolio 2" },
  { src: slide3, alt: "Prestige Imagery portfolio 3" },
  { src: slide4, alt: "Prestige Imagery portfolio 4" },
  { src: slide6, alt: "Prestige Imagery portfolio 5" },
  { src: slide7, alt: "Prestige Imagery portfolio 6" },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

// ─── Scroll-Linked Character Reveal ───────────────────────────────────────────

interface ScrollCharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

const ScrollChar: React.FC<ScrollCharProps> = ({ char, progress, range }) => {
  const color = useTransform(progress, range, ["#C0C0C0", "#0A0A0A"]);

  return (
    <motion.span style={{ color }} className="inline-block">
      {char}
    </motion.span>
  );
};

interface ScrollFillHeadlineProps {
  text: string;
  progress: MotionValue<number>;
}

const ScrollFillHeadline: React.FC<ScrollFillHeadlineProps> = ({
  text,
  progress,
}) => {
  const words = text.split(" ");
  const totalChars = text.replace(/\s+/g, "").length;
  let charIndex = 0;

  return (
    <h2
      aria-label={text}
      className="
        font-neue font-medium uppercase
        leading-[1.12] tracking-[-0.025em]
        text-[clamp(28px,5vw,68px)]
        mb-12 md:mb-16 lg:mb-20
      "
    >
      <span aria-hidden="true" className="inline">
        {words.map((word, wIdx) => {
          const chars = word.split("");
          return (
            <React.Fragment key={wIdx}>
              <span className="inline-block whitespace-nowrap">
                {chars.map((char, cIdx) => {
                  const start = charIndex / totalChars;
                  const end = Math.min(1, (charIndex + 1) / totalChars);
                  charIndex += 1;
                  return (
                    <ScrollChar
                      key={cIdx}
                      char={char}
                      progress={progress}
                      range={[start, end]}
                    />
                  );
                })}
              </span>
              {wIdx < words.length - 1 ? " " : null}
            </React.Fragment>
          );
        })}
      </span>
    </h2>
  );
};

// ─── Marquee Image Card ───────────────────────────────────────────────────────

interface MarqueeCardProps {
  src: string;
  alt: string;
}

const MarqueeCard: React.FC<MarqueeCardProps> = ({ src, alt }) => (
  <div className="flex-shrink-0 w-[220px] h-[270px] sm:w-[260px] sm:h-[320px] lg:w-[280px] lg:h-[340px] rounded-xl overflow-hidden select-none bg-neutral-100">
    <img
      src={src}
      alt={alt}
      draggable={false}
      className="w-full h-full object-cover object-top"
    />
  </div>
);

// ─── About Section ────────────────────────────────────────────────────────────

const About: React.FC = () => {
  const headlineRef = useRef<HTMLDivElement>(null);

  // Drives the progressive black ink fill across the headline as the user scrolls
  const { scrollYProgress } = useScroll({
    target: headlineRef,
    offset: ["start 0.85", "end 0.35"],
  });

  // Duplicate cards so the marquee loops seamlessly
  const cards = [...SLIDE_IMAGES, ...SLIDE_IMAGES];

  return (
    <section
      id="about"
      aria-label="About Us"
      className="bg-white w-full overflow-hidden py-14 sm:py-20 md:py-28 lg:py-[140px]"
    >
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* ── Section label ── */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="text-center font-neue text-[12px] sm:text-[15px] md:text-[18px] font-medium leading-[120%] tracking-[0.32em] uppercase text-black mb-5 md:mb-8"
        >
          ABOUT US
        </motion.p>

        {/* ── Scroll-filled Headline ── */}
        <motion.div
          ref={headlineRef}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
        >
          <ScrollFillHeadline text={HEADLINE_TEXT} progress={scrollYProgress} />
        </motion.div>

        {/* ── Two-column content row ── */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          {/* ── Left column — editorial copy + CTAs ── */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="w-full lg:w-[360px] flex-shrink-0 flex flex-col gap-7 lg:pt-2"
          >
            <p className="font-inter text-[14px] leading-[1.8] text-neutral-600">
              Prestige Imagery is a premium creative production company
              specializing in photography, cinematography, and visual
              storytelling for fashion brands, luxury brands, corporate
              organizations, personalities, documentaries, commercial projects
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              {/* Book Now — filled */}
              <motion.a
                href="https://wa.me/2349167769692"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="
                  inline-flex items-center justify-center
                  h-[48px] px-7
                  bg-[#0A0A0A] text-white
                  font-inter text-[12px] font-semibold tracking-[0.06em]
                  rounded-md no-underline whitespace-nowrap
                  transition-colors duration-200 hover:bg-neutral-800
                "
              >
                Book Now
              </motion.a>

              {/* See Work — outline */}
              <motion.a
                href="#projects"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="
                  inline-flex items-center justify-center
                  h-[48px] px-7
                  bg-white text-[#0A0A0A]
                  font-inter text-[12px] font-semibold tracking-[0.06em]
                  border border-[#0A0A0A] rounded-md no-underline whitespace-nowrap
                  transition-colors duration-200 hover:bg-[#0A0A0A] hover:text-white
                "
              >
                See Work
              </motion.a>
            </div>
          </motion.div>

          {/* ── Right column — infinite scrolling marquee with soft left fade ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.2, ease: EASE_OUT_EXPO }}
            className="relative w-full flex-1 min-w-0 overflow-hidden"
          >
            {/* Soft left-edge white dissolve matching the editorial layout */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 sm:w-24 bg-gradient-to-r from-white via-white/75 to-transparent"
            />

            <div className="marquee-track flex gap-4 sm:gap-5">
              {cards.map((card, i) => (
                <MarqueeCard key={i} src={card.src} alt={card.alt} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
