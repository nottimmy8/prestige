import React from "react";
import { motion } from "framer-motion";

// ─── Data ─────────────────────────────────────────────────────────────────────

interface ConsultationOption {
  id: string;
  title: string;
  description: string;
  whatsappMessage: string;
}

const WHATSAPP_NUMBER = "2347055412975";

const CONSULTATION_OPTIONS: ConsultationOption[] = [
  {
    id: "fashion-luxury",
    title: "FASHION & LUXURY",
    description: "Contact us for more details.",
    whatsappMessage:
      "Hello Prestige Imagery! I'd like to book a consultation for Fashion & Luxury.",
  },
  {
    id: "corporate-commercial",
    title: "CORPORATE & COMMERCIAL",
    description: "Contact us for more details.",
    whatsappMessage:
      "Hello Prestige Imagery! I'd like to book a consultation for Corporate & Commercial.",
  },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

// ─── Consultation Card ────────────────────────────────────────────────────────

interface ConsultationCardProps {
  option: ConsultationOption;
  index: number;
}

const ConsultationCard: React.FC<ConsultationCardProps> = ({
  option,
  index,
}) => {
  const whatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    option.whatsappMessage
  )}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      whileHover={{ y: -5 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: EASE_OUT_EXPO,
        y: { duration: 0.25, ease: EASE_OUT_EXPO },
      }}
      className="group relative h-full"
    >
      {/* ── Outer Viewfinder Corner Brackets (top-left & bottom-right) ── */}
      <svg
        width={24}
        height={24}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -top-3.5 -left-3.5 transition-transform duration-300 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1"
      >
        <path
          d="M 24 1 L 1 1 L 1 24"
          stroke="#6E6A64"
          strokeWidth={1.25}
          className="transition-colors duration-300 group-hover:stroke-[#0A0A0A]"
        />
      </svg>

      <svg
        width={24}
        height={24}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3.5 -right-3.5 transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:translate-y-1"
      >
        <path
          d="M 23 0 L 23 23 L 0 23"
          stroke="#6E6A64"
          strokeWidth={1.25}
          className="transition-colors duration-300 group-hover:stroke-[#0A0A0A]"
        />
      </svg>

      {/* ── Card Container ── */}
      <article
        className="
          relative flex flex-col justify-between h-full
          border border-[#6E6A64]/75 bg-[#F8F3EC]/55
          px-7 py-8 sm:px-8 sm:py-9
          transition-all duration-300
          group-hover:border-[#0A0A0A] group-hover:bg-white/60
        "
      >
        <div>
          <h3 className="font-neue font-medium uppercase text-[24px] sm:text-[26px] leading-[1.12] tracking-[-0.01em] text-[#0A0A0A]">
            {option.title}
          </h3>
          <p className="mt-2.5 mb-8 font-inter text-[13px] sm:text-[14px] text-[#3A3A3A]">
            {option.description}
          </p>
        </div>

        {/* ── WhatsApp Consultation CTA ── */}
        <motion.a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          whileTap={{ scale: 0.98 }}
          className="
            inline-flex items-center justify-center
            w-full h-[46px] px-5 rounded-md no-underline
            bg-[#00465C] text-white
            font-inter text-[13px] font-medium
            transition-colors duration-200 hover:bg-[#003647]
          "
        >
          Call/Chat for Consultation
        </motion.a>
      </article>
    </motion.div>
  );
};

// ─── Consultation Section (replaces legacy Packages) ───────────────────────────

const Packages: React.FC = () => (
  <section
    id="packages"
    aria-label="Book a Consultation"
    className="w-full min-h-[80svh] md:min-h-screen flex flex-col justify-center bg-[#F4EDE5] py-20 md:py-24"
  >
    <div className="max-w-[1500px] mx-auto px-6 sm:px-8 lg:px-12">
      {/* ── Section Header ── */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
        className="text-center mb-14 md:mb-16"
      >
        <h2 className="font-neue font-bold uppercase text-[clamp(26px,4vw,52px)] leading-none tracking-[-0.03em] text-[#0A0A0A]">
          BOOK A CONSULTATION
        </h2>
        <p className="mt-3.5 font-inter text-[13px] sm:text-[14px] text-[#1A1A1A]/85 max-w-[560px] mx-auto">
          Every project is different, so we don&rsquo;t list fixed rates. Call us
          and we&rsquo;ll talk through yours.
        </p>
      </motion.div>

      {/* ── 2-Column Consultation Cards ── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 max-w-[920px] mx-auto px-2 sm:px-0">
        {CONSULTATION_OPTIONS.map((option, index) => (
          <ConsultationCard key={option.id} option={option} index={index} />
        ))}
      </div>
    </div>
  </section>
);

export default Packages;
