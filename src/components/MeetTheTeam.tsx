import React, { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import teamImg from "../assets/team.png";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

// ─── Meet The Team Section ────────────────────────────────────────────────────

const MeetTheTeam: React.FC = () => {
  const frameRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 28 });

  const spotlightBg = useMotionTemplate`radial-gradient(480px circle at ${smoothX}% ${smoothY}%, rgba(255,255,255,0.14), transparent 65%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(((e.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const handleMouseLeave = () => {
    mouseX.set(50);
    mouseY.set(50);
  };

  return (
    <section
      id="team"
      aria-label="Meet The Team"
      className="
        w-full bg-white
        lg:max-h-screen flex flex-col justify-center
        py-14 sm:py-16 md:py-20
      "
    >
      <div className="w-full max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="text-center mb-7 sm:mb-9 md:mb-10"
        >
          <h2 className="font-neue font-bold uppercase text-[clamp(28px,4vw,52px)] leading-none tracking-[-0.03em] text-[#0A0A0A]">
            MEET THE TEAM
          </h2>
          <p className="mt-2.5 sm:mt-3 font-inter text-[13px] sm:text-[15px] text-[#5C5852]">
            The people behind every frame.
          </p>
        </motion.div>

        {/* ── Single Screen-Fitted Team Portrait ── */}
        <motion.div
          ref={frameRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          initial={{
            opacity: 0,
            y: 26,
            clipPath: "inset(6% 0% 6% 0%)",
          }}
          whileInView={{
            opacity: 1,
            y: 0,
            clipPath: "inset(0% 0% 0% 0%)",
          }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
          className="
            group relative w-fit max-w-full mx-auto overflow-hidden
            shadow-[0_18px_50px_rgba(0,0,0,0.08)]
          "
        >
          <img
            src={teamImg}
            alt="Prestige Imagery creative team"
            className="
              block w-auto max-w-full h-auto max-h-[68svh]
              transition-transform duration-700 ease-out
              group-hover:scale-[1.02]
            "
          />

          {/* Subtle cursor-following studio light sheen on hover */}
          <motion.div
            aria-hidden="true"
            style={{ background: spotlightBg }}
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default MeetTheTeam;
