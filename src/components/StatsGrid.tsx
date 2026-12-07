import React, { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { STATS, type StatItem } from "../data/stats";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];
const COUNT_SECONDS = 1.9;

type Tone = "dark" | "light";

/** Every colour the band uses, per background. */
const TONES: Record<
  Tone,
  {
    section: string;
    number: string;
    index: string;
    label: string;
    labelHover: string;
    divider: string;
    bar: string;
  }
> = {
  dark: {
    section: "bg-[#F4EDE5]",
    number: "text-[#0A0A0A]",
    index: "text-neutral-400 group-hover:text-neutral-700",
    label: "text-neutral-600",
    labelHover: "group-hover:text-[#0A0A0A]",
    divider: "border-[#0A0A0A]/15",
    bar: "bg-[#0A0A0A]/70",
  },
  light: {
    section: "bg-[#F4EDE5]",
    number: "text-[#0A0A0A]",
    index: "text-neutral-400 group-hover:text-neutral-700",
    label: "text-neutral-600",
    labelHover: "group-hover:text-[#0A0A0A]",
    divider: "border-[#0A0A0A]/15",
    bar: "bg-[#0A0A0A]/70",
  },
};

// ─── One stat ────────────────────────────────────────────────────────────────

const StatBlock: React.FC<{
  stat: StatItem;
  index: number;
  tone: Tone;
  active: boolean;
  reduceMotion: boolean;
}> = ({ stat, index, tone, active, reduceMotion }) => {
  const t = TONES[tone];
  const progress = useMotionValue(reduceMotion ? stat.value : 0);
  const shown = useTransform(progress, (v) => v.toFixed(stat.decimals ?? 0));

  useEffect(() => {
    if (!active) return;
    if (reduceMotion) {
      progress.set(stat.value);
      return;
    }
    const controls = animate(progress, stat.value, {
      duration: COUNT_SECONDS,
      ease: EASE_OUT_EXPO,
    });
    return () => controls.stop();
  }, [active, reduceMotion, progress, stat.value]);

  const finalText = `${stat.prefix ?? ""}${stat.value.toFixed(stat.decimals ?? 0)}${stat.suffix ?? ""}`;

  // 2×2 on phones (right-hand column gets a divider), one row of four on lg.
  const placement = [
    index % 2 === 1 ? `border-l pl-5 sm:pl-8` : `pl-0`,
    index === 0 ? `lg:border-l-0 lg:pl-0` : `lg:border-l lg:pl-10 xl:pl-14`,
  ].join(" ");

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={active ? { opacity: 1, y: 0 } : undefined}
      transition={{
        duration: 0.7,
        delay: 0.1 + index * 0.08,
        ease: EASE_OUT_EXPO,
      }}
      className={`group min-w-0  shrink-0 basis-1/2 lg:basis-1/4 ${t.divider} ${placement}`}
    >
      <dt className="sr-only">{stat.label}</dt>
      <dd className="m-0">
        {/* Index + a rule that draws out on hover */}
        <div
          className={`flex items-center gap-3 font-inter text-[11px] tracking-[0.12em] transition-colors duration-300 ${t.index}`}
        >
          {/* <span>{String(index + 1).padStart(2, "0")}</span> */}
          <span
            aria-hidden="true"
            className={`h-px w-0 transition-[width] duration-500 ease-out group-hover:w-8 ${t.bar}`}
          />
        </div>

        <p
          aria-label={finalText}
          className={`mt-4 font-neue font-bold leading-[0.92] tracking-[-0.045em] text-[clamp(34px,6.2vw,62px)] tabular-nums ${t.number}`}
        >
          <span aria-hidden="true">
            {stat.prefix}
            <motion.span>{shown}</motion.span>
            {stat.suffix}
          </span>
        </p>

        <p
          aria-hidden="true"
          className={`mt-4 font-inter text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.08em] transition-colors duration-300 ${t.label} ${t.labelHover}`}
        >
          {stat.label}
        </p>
      </dd>
    </motion.div>
  );
};

// ─── Band ────────────────────────────────────────────────────────────────────

/**
 * Full-width "at a glance" band. Drop it between any two sections.
 *
 * - `tone="dark"` (default): continues from the dark hero. The hero already
 *   ends in a ruler strip, so none is repeated here.
 * - `tone="light"`: cream version for use between light sections.
 *
 * Numbers count up once when the band scrolls into view; with reduced motion
 * they simply show their final values.
 */
const StatsGrid: React.FC<{ tone?: Tone }> = ({ tone = "dark" }) => {
  const t = TONES[tone];
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section
      ref={ref}
      aria-label="Prestige Imagery at a glance"
      className={`w-full ${t.section}`}
    >
      <div className="max-w-7xl mx-auto px-4 py-14 md:py-[72px] lg:py-20">
        <dl className="flex flex-wrap justify-between gap-y-12 lg:flex-nowrap lg:gap-y-0">
          {STATS.map((stat, i) => (
            <StatBlock
              key={stat.id}
              stat={stat}
              index={i}
              tone={tone}
              active={inView}
              reduceMotion={reduceMotion}
            />
          ))}
        </dl>
      </div>
    </section>
  );
};

export default StatsGrid;
