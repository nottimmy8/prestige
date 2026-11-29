import React from "react";
import { motion } from "framer-motion";

// ─── Types & Data ─────────────────────────────────────────────────────────────

interface PackageTier {
  id: string;
  name: string;
  price: string;
  features: string[];
}

const PACKAGES: PackageTier[] = [
  {
    id: "basic",
    name: "BASIC",
    price: "$50",
    features: [
      "Up to 50 high resolution photos.",
      "Online gallery access.",
      "High-resolution digital files.",
      "2-week delivery time.",
      "No prints included.",
      "No outfit changes.",
    ],
  },
  {
    id: "standard",
    name: "STANDARD",
    price: "$200",
    features: [
      "Up to 50 high resolution photos.",
      "Online gallery access.",
      "High-resolution digital files.",
      "2-week delivery time.",
      "No prints included.",
      "No outfit changes.",
    ],
  },
  {
    id: "premium",
    name: "PREMIUM",
    price: "$500",
    features: [
      "Up to 50 high resolution photos.",
      "Online gallery access.",
      "High-resolution digital files.",
      "2-week delivery time.",
      "No prints included.",
      "No outfit changes.",
    ],
  },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

// ─── Package Card ─────────────────────────────────────────────────────────────

interface PackageCardProps {
  pkg: PackageTier;
  index: number;
}

const PackageCard: React.FC<PackageCardProps> = ({ pkg, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{
      duration: 0.7,
      delay: index * 0.12,
      ease: EASE_OUT_EXPO,
    }}
    className="group relative"
  >
    {/* ── Outer Viewfinder Corner Brackets (top-left & bottom-right) ── */}
    <svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="
        pointer-events-none absolute -top-3.5 -left-3.5
        transition-transform duration-300 ease-out
        group-hover:-translate-x-1 group-hover:-translate-y-1
      "
    >
      <path d="M 24 1 L 1 1 L 1 24" stroke="#6E6A64" strokeWidth={1.25} />
    </svg>

    <svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="
        pointer-events-none absolute -bottom-3.5 -right-3.5
        transition-transform duration-300 ease-out
        group-hover:translate-x-1 group-hover:translate-y-1
      "
    >
      <path d="M 23 0 L 23 23 L 0 23" stroke="#6E6A64" strokeWidth={1.25} />
    </svg>

    {/* ── Card Container ── */}
    <article
      className="
        relative flex flex-col justify-between h-full
        border border-[#6E6A64]/75 bg-[#F8F3EC]/55
        px-7 py-8 sm:px-8 sm:py-9
        transition-colors duration-300 group-hover:border-[#0A0A0A]
      "
    >
      <div>
        {/* ── Tier & Price Header ── */}
        <div className="flex items-baseline justify-between gap-4 mb-7">
          <h3 className="font-neue font-medium uppercase text-[24px] sm:text-[26px] leading-none tracking-[-0.01em] text-[#0A0A0A]">
            {pkg.name}
          </h3>
          <span className="font-neue font-medium text-[24px] sm:text-[26px] leading-none tracking-[-0.01em] text-[#0A0A0A]">
            {pkg.price}
          </span>
        </div>

        {/* ── Feature List ── */}
        <ul className="flex flex-col gap-3.5 mb-9">
          {pkg.features.map((feature, fIdx) => (
            <li
              key={fIdx}
              className="flex items-center gap-3 font-inter text-[13px] sm:text-[14px] leading-[1.45] text-[#1A1A1A]"
            >
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 rounded-full border-[2.5px] border-[#0A0A0A] flex-shrink-0"
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* ── CTA Button ── */}
      <a
        href="#contact"
        className="
          inline-flex items-center justify-center
          w-full h-[46px]
          border border-[#0A0A0A]/65 rounded-lg
          font-inter text-[13px] font-medium text-[#0A0A0A] no-underline
          transition-all duration-200
          hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A]
        "
      >
        Get Started Now
      </a>
    </article>
  </motion.div>
);

// ─── Packages Section ─────────────────────────────────────────────────────────

const Packages: React.FC = () => (
  <section
    id="packages"
    aria-label="Explore Photography Package"
    className="w-full bg-[#F4EDE5] py-20 md:py-28 lg:py-[130px]"
  >
    <div className="max-w-[1500px] mx-auto px-6 sm:px-8 lg:px-12">
      {/* ── Section Heading ── */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
        className="
          text-center font-neue font-bold uppercase
          text-[clamp(28px,4vw,52px)] leading-none tracking-[-0.03em]
          text-[#0A0A0A] mb-14 md:mb-16
        "
      >
        EXPLORE PHOTOGRAPHY PACKAGE
      </motion.h2>

      {/* ── 3-Column Pricing Grid ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 px-2 sm:px-0">
        {PACKAGES.map((pkg, index) => (
          <PackageCard key={pkg.id} pkg={pkg} index={index} />
        ))}
      </div>
    </div>
  </section>
);

export default Packages;
