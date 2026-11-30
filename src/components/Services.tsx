import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import fashion01 from "../assets/fashion01.png";
import fashion02 from "../assets/lookbook.jpg";
import fashion03 from "../assets/fashion03.png";
import fashion04 from "../assets/fashioncoverage.jpg";
import fashion05 from "../assets/fashion05.png";

import coperate01 from "../assets/coperate01.jpg";
import corperate02 from "../assets/corperate02.jpg";
import corperate03 from "../assets/corperate03.jpg";
import corperate04 from "../assets/corperate04.jpg";

// ─── Types & Data ─────────────────────────────────────────────────────────────

type ServiceCategory = "fashion" | "corporate";

interface ServiceItem {
  id: string;
  title: string;
  image: string;
  alt: string;
}

const TABS: { key: ServiceCategory; label: string }[] = [
  { key: "fashion", label: "Fashion & Luxury" },
  { key: "corporate", label: "Corporate & commercial" },
];

const FASHION_SERVICES: ServiceItem[] = [
  {
    id: "01",
    title: "FASHION CAMPAIGN PHOTOGRAPHY",
    image: fashion01,
    alt: "Fashion campaign photography",
  },
  {
    id: "02",
    title: "LOOKBOOK & CATALOGUE PRODUCTION",
    image: fashion02,
    alt: "Lookbook and catalogue production",
  },
  {
    id: "03",
    title: "PERSONAL BRANDING FOR FASHION PERSONALITIES",
    image: fashion03,
    alt: "Personal branding for fashion personalities",
  },
  {
    id: "04",
    title: "FASHION SHOW COVERAGE",
    image: fashion04,
    alt: "Fashion show runway coverage",
  },
  {
    id: "05",
    title: "LUXURY BRAND CONTENT",
    image: fashion05,
    alt: "Luxury brand content creation",
  },
];

const CORPORATE_SERVICES: ServiceItem[] = [
  {
    id: "01",
    title: "DOCUMENTARY & INSTITUTIONAL FILMS",
    image: coperate01,
    alt: "Documentary and institutional film production",
  },
  {
    id: "02",
    title: "CORPORATE FILM & BRAND VIDEOS",
    image: corperate02,
    alt: "Corporate film and brand video production",
  },
  {
    id: "03",
    title: "CORPORATE PHOTOGRAPHY",
    image: corperate03,
    alt: "Corporate team photography",
  },
  {
    id: "04",
    title: "CORPORATE EVENT COVERAGE",
    image: corperate04,
    alt: "Corporate event photography coverage",
  },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

// ─── Service Card ─────────────────────────────────────────────────────────────

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
  compactHeader?: boolean;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  index,
  compactHeader = false,
}) => (
  <motion.article
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{
      duration: 0.55,
      delay: index * 0.07,
      ease: EASE_OUT_EXPO,
    }}
    className="group flex flex-col bg-white overflow-hidden h-[420px] sm:h-[460px] lg:h-[500px] cursor-pointer"
  >
    {/* ── Card Header (consistent min-height so images align across row) ── */}
    <div
      className={`px-5 pt-5 pb-5 bg-white flex-shrink-0 ${
        compactHeader
          ? "min-h-[116px] sm:min-h-[124px]"
          : "min-h-[132px] sm:min-h-[144px]"
      }`}
    >
      <span className="block font-inter text-[11px] font-medium tracking-[0.06em] text-neutral-400 mb-1.5">
        {service.id}
      </span>
      <h3 className="font-neue font-medium uppercase text-[16px] sm:text-[18px] leading-[1.16] tracking-[-0.015em] text-[#0A0A0A]">
        {service.title}
      </h3>
    </div>

    {/* ── Card Image ── */}
    <div className="relative flex-1 min-h-0 overflow-hidden bg-neutral-100">
      <img
        src={service.image}
        alt={service.alt}
        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
      />
    </div>
  </motion.article>
);

// ─── Services Section ─────────────────────────────────────────────────────────

const Services: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ServiceCategory>("fashion");

  const items = activeTab === "fashion" ? FASHION_SERVICES : CORPORATE_SERVICES;

  return (
    <section
      id="services"
      aria-label="Our Services"
      className="w-full bg-[#F4EDE5] py-20 md:py-28 lg:py-[130px]"
    >
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* ── Top Header Row ── */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-12 mb-10 md:mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            className="font-neue font-bold uppercase text-[clamp(34px,4.5vw,58px)] leading-none tracking-[-0.03em] text-[#0A0A0A]"
          >
            OUR SERVICES
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="font-inter text-[11px] sm:text-[12px] font-medium uppercase leading-[1.6] tracking-[0.04em] text-neutral-600 max-w-[460px]"
          >
            PHOTOGRAPHY AND FILM FOR FASHION AND CORPORATE CLIENTS, CRAFTED TO
            ELEVATE YOUR BRAND AND BRING YOUR VISION TO LIFE.
          </motion.p>
        </div>

        {/* ── Category Tab Bar ── */}
        <div
          role="tablist"
          aria-label="Service categories"
          className="flex items-center gap-6 sm:gap-10 border-b border-[#0A0A0A]/15 mb-8 md:mb-10"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.key)}
                className={`
                  relative pb-3.5 font-inter text-[13px] sm:text-[14px] cursor-pointer
                  transition-colors duration-200 whitespace-nowrap
                  ${
                    isActive
                      ? "font-medium text-[#0A0A0A]"
                      : "font-normal text-[#0A0A0A]/45 hover:text-[#0A0A0A]/80"
                  }
                `}
              >
                {tab.label}
                {isActive && (
                  <motion.span
                    layoutId="services-tab-underline"
                    transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                    className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#0A0A0A]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* ── Services Grid (animated on tab switch) ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            className={
              activeTab === "fashion"
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5"
                : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr] gap-4 lg:gap-5"
            }
          >
            {items.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
                compactHeader={activeTab === "corporate"}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Services;
