import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useAutoPlayVideo } from "../hooks/useAutoPlayVideo";
import featured2 from "../assets/featured2.MP4";
import featured3 from "../assets/featured3.MP4";
import video01 from "../assets/prestigeimagery___2026-06-24_10-57-15_3926737416684169995_14515437064.mp4";
import video02 from "../assets/kadi.clo_2026-11-05_03-52-19_4023672246616983791_4164812381.mp4";
import video03 from "../assets/prestigeimagery___2026-09-23_11-50-28_3992719197899680197_14515437064.mp4";
import corporateVideo from "../assets/corprate.mp4";
import scrollDialImg from "../assets/scroll.png";

// ─── Types & Data ─────────────────────────────────────────────────────────────

interface FeaturedWork {
  id: string;
  title: string;
  category: string;
  video: string;
}

const FEATURED_WORKS: FeaturedWork[] = [
  {
    id: "01",
    title: "LAJWH EXPO",
    category: "CORPORATE & COMMERCIAL",
    video: featured2,
  },
  {
    id: "02",
    title: "OLSMO FARMS",
    category: "CINEMATOGRAPHY & BRAND",
    video: featured3,
  },

  {
    id: "03",
    title: "KADI.CLO CAMPAIGN",
    category: "FASHION & COMMERCIAL",
    video: video02,
  },
  {
    id: "04",
    title: "PRESTIGE EDITORIAL",
    category: "CREATIVE DIRECTION",
    video: video03,
  },
  {
    id: "05",
    title: "WOOD STYLE",
    category: "CORPORATE & INSTITUTIONAL",
    video: corporateVideo,
  },
  {
    id: "06",
    title: "MORIRE WEDDING SHOOT",
    category: "WEDDING & EDITORIAL",
    video: video01,
  },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

// ─── Parallax Video Layer ─────────────────────────────────────────────────────

interface ParallaxVideoSlideProps {
  work: FeaturedWork;
  index: number;
  activeIndex: number;
  total: number;
  progress: MotionValue<number>;
}

const ParallaxVideoSlide: React.FC<ParallaxVideoSlideProps> = ({
  work,
  index,
  activeIndex,
  total,
  progress,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isVisible = index === activeIndex || index === activeIndex + 1;

  useAutoPlayVideo(videoRef, { enabled: isVisible, threshold: 0.05 });

  const segmentSize = 1 / total;
  const start = index * segmentSize;
  const end = (index + 1) * segmentSize;

  // Slide 0 starts visible; subsequent slides glide up from 100% -> 0%
  const enterStart = Math.max(0, start - segmentSize * 0.45);
  const enterEnd = start + segmentSize * 0.15;

  const y = useTransform(
    progress,
    index === 0 ? [0, end] : [enterStart, enterEnd, end],
    index === 0 ? ["0%", "-10%"] : ["100%", "0%", "-10%"],
  );

  // Inner video scale & opacity for cinematic parallax depth
  const scale = useTransform(
    progress,
    index === 0 ? [0, end] : [enterStart, enterEnd, end],
    index === 0 ? [1, 1.08] : [1.12, 1, 1.08],
  );

  const overlayOpacity = useTransform(
    progress,
    index === 0 ? [0, end] : [enterStart, enterEnd, end],
    index === 0 ? [0.25, 0.55] : [0.5, 0.25, 0.55],
  );

  return (
    <motion.div
      style={{ y, zIndex: index + 1 }}
      className="absolute inset-0 w-full h-full overflow-hidden bg-black will-change-transform"
    >
      <motion.video
        ref={videoRef}
        src={work.video}
        autoPlay
        loop
        muted
        playsInline
        preload={index <= activeIndex + 1 ? "auto" : "metadata"}
        style={{ scale }}
        className="w-full h-full object-cover will-change-transform"
      />
      {/* Subtle scrim so left title and right scroll dial stay legible */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="
          absolute inset-0 pointer-events-none
          bg-gradient-to-r from-black/70 via-black/20 to-black/45
        "
      />
    </motion.div>
  );
};

// ─── Featured Works Section ───────────────────────────────────────────────────

const FeaturedWorks: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Update active title index smoothly based on scroll position
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const total = FEATURED_WORKS.length;
    const nextIndex = Math.min(
      total - 1,
      Math.max(0, Math.floor(latest * total)),
    );
    if (nextIndex !== activeIndex) {
      setActiveIndex(nextIndex);
    }
  });

  // Subtle vertical parallax on the right scroll dial
  const dialY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  const currentWork = FEATURED_WORKS[activeIndex];

  return (
    <section
      id="projects"
      aria-label="Our Featured Works"
      className="w-full bg-white"
    >
      {/* ── Top White Header Band ── */}
      <div className="w-full bg-white py-12 md:py-16 px-6 sm:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="
            text-center font-neue font-bold uppercase
            text-[clamp(28px,4vw,52px)] leading-none tracking-[-0.03em]
            text-[#0A0A0A]
          "
        >
          OUR FEATURED WORKS
        </motion.h2>
      </div>

      {/* ── Scroll-Driven Sticky Parallax Stage (100vh per video) ── */}
      <div ref={containerRef} className="relative w-full h-[500vh]">
        <div className="sticky top-0 w-full h-screen overflow-hidden bg-black">
          {/* ── Stacked Parallax Videos ── */}
          {FEATURED_WORKS.map((work, index) => (
            <ParallaxVideoSlide
              key={work.id}
              work={work}
              index={index}
              activeIndex={activeIndex}
              total={FEATURED_WORKS.length}
              progress={scrollYProgress}
            />
          ))}

          {/* ── Left Display Title (syncs with active video) ── */}
          <div className="absolute inset-0 z-20 pointer-events-none">
            <div className="max-w-[1500px] h-full mx-auto px-5 sm:px-10 lg:px-16 flex items-center">
              <div className="max-w-[560px] pr-16 sm:pr-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentWork.id}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                  >
                    <span className="block font-inter text-[11px] font-medium tracking-[0.22em] uppercase text-white/75 mb-2.5">
                      {currentWork.id} / 0{FEATURED_WORKS.length} —{" "}
                      {currentWork.category}
                    </span>
                    <h3 className="font-neue font-bold uppercase text-white text-[clamp(24px,3.2vw,42px)] leading-[1.08] tracking-[-0.02em] [text-shadow:0_2px_24px_rgba(0,0,0,0.45)]">
                      {currentWork.title}
                    </h3>
                  </motion.div>
                </AnimatePresence>

                {/* Minimal progress indicator bars */}
                <div className="flex items-center gap-2 mt-5">
                  {FEATURED_WORKS.map((work, idx) => (
                    <span
                      key={work.id}
                      className={`h-[2px] rounded-full transition-all duration-300 ${
                        idx === activeIndex ? "w-8 bg-white" : "w-3 bg-white/35"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ── Right Scroll Dial Graphic (scroll.png) ── */}
          <motion.div
            style={{ y: dialY }}
            aria-hidden="true"
            className="
              absolute right-0 top-1/2 -translate-y-1/2 z-20
              pointer-events-none select-none
            "
          >
            <img
              src={scrollDialImg}
              alt=""
              className="h-[170px] sm:h-[280px] md:h-[360px] lg:h-[400px] w-auto object-contain"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedWorks;
