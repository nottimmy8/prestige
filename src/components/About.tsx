import React, { useCallback, useEffect, useRef, useState } from "react";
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
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const posRef = useRef(0);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startScroll: number;
  }>({ active: false, pointerId: null, startX: 0, startScroll: 0 });
  const stepAnimRef = useRef<number | null>(null);
  const pauseTimeoutRef = useRef<number | null>(null);

  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  // Drives the progressive black ink fill across the headline as the user scrolls
  const { scrollYProgress } = useScroll({
    target: headlineRef,
    offset: ["start 0.85", "end 0.35"],
  });

  // Duplicate cards so the marquee loops seamlessly
  const cards = [...SLIDE_IMAGES, ...SLIDE_IMAGES];

  // Measure half-track width (1 full set of slides) & single-card step width
  const getMetrics = useCallback(() => {
    const track = trackRef.current;
    if (!track || track.children.length < 2) {
      return { halfWidth: 0, stepWidth: 300 };
    }
    const first = track.children[0] as HTMLElement;
    const second = track.children[1] as HTMLElement;
    const secondSetFirst = track.children[SLIDE_IMAGES.length] as HTMLElement;
    const stepWidth = second.offsetLeft - first.offsetLeft;
    const halfWidth = secondSetFirst
      ? secondSetFirst.offsetLeft - first.offsetLeft
      : track.scrollWidth / 2;
    return { halfWidth, stepWidth };
  }, []);

  const syncActiveIndex = useCallback(
    (pos: number) => {
      const { halfWidth, stepWidth } = getMetrics();
      if (!halfWidth || !stepWidth) return;
      const wrapped = ((pos % halfWidth) + halfWidth) % halfWidth;
      const idx = Math.round(wrapped / stepWidth) % SLIDE_IMAGES.length;
      setActiveIndex((prev) => (prev === idx ? prev : idx));
    },
    [getMetrics]
  );

  const scheduleAutoResume = useCallback(() => {
    if (pauseTimeoutRef.current) {
      window.clearTimeout(pauseTimeoutRef.current);
    }
    setIsInteracting(true);
    pauseTimeoutRef.current = window.setTimeout(() => {
      setIsInteracting(false);
    }, 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (pauseTimeoutRef.current) window.clearTimeout(pauseTimeoutRef.current);
      if (stepAnimRef.current) cancelAnimationFrame(stepAnimRef.current);
    };
  }, []);

  // Smooth continuous auto-scroll loop (pauses on hover, drag, or manual step)
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    const SPEED_PX_PER_SEC = 48;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const scroller = scrollerRef.current;
      if (scroller && !isHoverPaused && !isInteracting && !stepAnimRef.current) {
        const { halfWidth } = getMetrics();
        if (halfWidth > 0) {
          posRef.current += SPEED_PX_PER_SEC * dt;
          if (posRef.current >= halfWidth) {
            posRef.current -= halfWidth;
          }
          scroller.scrollLeft = posRef.current;
          syncActiveIndex(posRef.current);
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [getMetrics, isHoverPaused, isInteracting, syncActiveIndex]);

  const animateTo = useCallback(
    (targetPos: number) => {
      const scroller = scrollerRef.current;
      if (!scroller) return;

      if (stepAnimRef.current) {
        cancelAnimationFrame(stepAnimRef.current);
        stepAnimRef.current = null;
      }

      const { halfWidth } = getMetrics();
      const startPos = scroller.scrollLeft;
      const distance = targetPos - startPos;
      const durationMs = 420;
      const startTime = performance.now();

      const step = (now: number) => {
        const t = Math.min(1, (now - startTime) / durationMs);
        const eased = 1 - Math.pow(1 - t, 3);
        let next = startPos + distance * eased;

        if (t >= 1 && halfWidth > 0) {
          next = ((next % halfWidth) + halfWidth) % halfWidth;
          posRef.current = next;
          scroller.scrollLeft = next;
          syncActiveIndex(next);
          stepAnimRef.current = null;
          return;
        }

        posRef.current = next;
        scroller.scrollLeft = next;
        syncActiveIndex(next);
        stepAnimRef.current = requestAnimationFrame(step);
      };

      stepAnimRef.current = requestAnimationFrame(step);
    },
    [getMetrics, syncActiveIndex]
  );

  const handleStep = (direction: -1 | 1) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    scheduleAutoResume();
    const { halfWidth, stepWidth } = getMetrics();
    if (!halfWidth || !stepWidth) return;

    let current = scroller.scrollLeft;
    if (direction < 0 && current < stepWidth) {
      current += halfWidth;
      scroller.scrollLeft = current;
      posRef.current = current;
    } else if (direction > 0 && current >= halfWidth) {
      current -= halfWidth;
      scroller.scrollLeft = current;
      posRef.current = current;
    }

    animateTo(current + direction * stepWidth);
  };

  const handleGoToSlide = (idx: number) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    scheduleAutoResume();
    const { halfWidth, stepWidth } = getMetrics();
    if (!halfWidth || !stepWidth) return;

    const current = scroller.scrollLeft % halfWidth;
    scroller.scrollLeft = current;
    posRef.current = current;

    let target = idx * stepWidth;
    // Choose shortest path across the seamless loop
    if (target - current > halfWidth / 2) target -= halfWidth;
    if (current - target > halfWidth / 2) target += halfWidth;
    if (target < 0) {
      scroller.scrollLeft = current + halfWidth;
      posRef.current = current + halfWidth;
      target += halfWidth;
    }

    animateTo(target);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return; // let native touch scroll handle mobile swipes smoothly
    const scroller = scrollerRef.current;
    if (!scroller) return;

    if (stepAnimRef.current) {
      cancelAnimationFrame(stepAnimRef.current);
      stepAnimRef.current = null;
    }

    setIsInteracting(true);
    scroller.setPointerCapture(e.pointerId);
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startScroll: scroller.scrollLeft,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const scroller = scrollerRef.current;
    const drag = dragStateRef.current;
    if (!scroller || !drag.active) return;

    const deltaX = e.clientX - drag.startX;
    const { halfWidth } = getMetrics();
    let next = drag.startScroll - deltaX;

    if (halfWidth > 0) {
      if (next < 0) {
        next += halfWidth;
        drag.startScroll += halfWidth;
      } else if (next >= halfWidth) {
        next -= halfWidth;
        drag.startScroll -= halfWidth;
      }
    }

    posRef.current = next;
    scroller.scrollLeft = next;
    syncActiveIndex(next);
  };

  const handlePointerUp = () => {
    const scroller = scrollerRef.current;
    const drag = dragStateRef.current;
    if (!drag.active) return;

    if (scroller && drag.pointerId !== null) {
      try {
        scroller.releasePointerCapture(drag.pointerId);
      } catch {
        // ignore if capture already released
      }
    }
    dragStateRef.current = {
      active: false,
      pointerId: null,
      startX: 0,
      startScroll: 0,
    };
    scheduleAutoResume();
  };

  const handleNativeScroll = () => {
    if (dragStateRef.current.active || stepAnimRef.current) return;
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const { halfWidth } = getMetrics();
    let current = scroller.scrollLeft;
    if (halfWidth > 0 && current >= halfWidth) {
      current -= halfWidth;
      scroller.scrollLeft = current;
    }
    posRef.current = current;
    syncActiveIndex(current);
  };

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

          {/* ── Right column — auto-scrolling & manually operable slider ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, delay: 0.2, ease: EASE_OUT_EXPO }}
            onMouseEnter={() => setIsHoverPaused(true)}
            onMouseLeave={() => setIsHoverPaused(false)}
            className="relative w-full flex-1 min-w-0"
          >
            <div className="relative w-full overflow-hidden">
              {/* Soft left-edge white dissolve matching the editorial layout */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-20 bg-gradient-to-r from-white via-white/75 to-transparent"
              />

              <div
                ref={scrollerRef}
                onScroll={handleNativeScroll}
                onTouchStart={() => {
                  if (pauseTimeoutRef.current) {
                    window.clearTimeout(pauseTimeoutRef.current);
                  }
                  setIsInteracting(true);
                }}
                onTouchEnd={scheduleAutoResume}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="
                  w-full overflow-x-auto select-none cursor-grab active:cursor-grabbing
                  [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden
                "
              >
                <div ref={trackRef} className="flex w-max gap-4 sm:gap-5">
                  {cards.map((card, i) => (
                    <MarqueeCard key={i} src={card.src} alt={card.alt} />
                  ))}
                </div>
              </div>
            </div>

            {/* ── Manual Controls: Dots + Prev / Next Arrows ── */}
            <div className="mt-5 flex items-center justify-between gap-4">
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="About gallery slides"
              >
                {SLIDE_IMAGES.map((_, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleGoToSlide(idx)}
                      aria-label={`Go to slide ${idx + 1}`}
                      aria-selected={isActive}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "w-6 bg-[#0A0A0A]"
                          : "w-2 bg-neutral-300 hover:bg-neutral-500"
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  aria-label="Previous slide"
                  className="
                    inline-flex items-center justify-center
                    w-10 h-10 rounded-full cursor-pointer
                    border border-[#0A0A0A]/25 bg-white text-[#0A0A0A]
                    hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A]
                    transition-colors duration-200
                  "
                >
                  <span aria-hidden="true" className="text-lg leading-none">
                    &lsaquo;
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  aria-label="Next slide"
                  className="
                    inline-flex items-center justify-center
                    w-10 h-10 rounded-full cursor-pointer
                    border border-[#0A0A0A]/25 bg-white text-[#0A0A0A]
                    hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A]
                    transition-colors duration-200
                  "
                >
                  <span aria-hidden="true" className="text-lg leading-none">
                    &rsaquo;
                  </span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
