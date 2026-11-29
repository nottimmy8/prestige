import React from "react";
import { motion } from "framer-motion";
import img01 from "../assets/img01.jpg";
import img02 from "../assets/img02.jpg";
import img03 from "../assets/img03.jpg";
import img04 from "../assets/img04.jpg";

// ─── Types & Data ─────────────────────────────────────────────────────────────

interface ServiceItem {
  id: string;
  titleLine1: string;
  titleLine2: string;
  image: string;
  alt: string;
  featured?: boolean;
}

const SERVICES: ServiceItem[] = [
  {
    id: "01",
    titleLine1: "PORTRAIT",
    titleLine2: "SHOOT",
    image: img01,
    alt: "Portrait photography session",
    featured: true,
  },
  {
    id: "02",
    titleLine1: "PRODUCT",
    titleLine2: "SHOOT",
    image: img02,
    alt: "Commercial product photography",
  },
  {
    id: "03",
    titleLine1: "FAMILY",
    titleLine2: "SHOOT",
    image: img03,
    alt: "Family portrait photography",
  },
  {
    id: "04",
    titleLine1: "EVENT",
    titleLine2: "COVERAGE",
    image: img04,
    alt: "Live event photography coverage",
  },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

// ─── Service Card ─────────────────────────────────────────────────────────────

interface ServiceCardProps {
  service: ServiceItem;
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => (
  <motion.article
    initial={{ opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.18 }}
    transition={{
      duration: 0.7,
      delay: index * 0.1,
      ease: EASE_OUT_EXPO,
    }}
    className="group flex flex-col bg-white overflow-hidden h-[440px] sm:h-[480px] lg:h-[520px] cursor-pointer"
  >
    {/* ── Card Header ── */}
    <div className="px-6 pt-5 pb-6 bg-white flex-shrink-0">
      <span className="block font-inter text-[11px] font-medium tracking-[0.06em] text-neutral-400 mb-1.5">
        {service.id}
      </span>
      <h3 className="font-neue font-medium uppercase text-[20px] sm:text-[22px] leading-[1.12] tracking-[-0.015em] text-[#0A0A0A]">
        {service.titleLine1}
        <br />
        {service.titleLine2}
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

const Services: React.FC = () => (
  <section
    id="services"
    aria-label="Our Services"
    className="w-full bg-[#F4EDE5] py-20 md:py-28 lg:py-[130px]"
  >
    <div className="max-w-[1500px] mx-auto px-6 sm:px-8 lg:px-12">
      {/* ── Top Header Row ── */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-12 mb-12 md:mb-14">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="font-neue font-bold uppercase text-[clamp(36px,4.5vw,58px)] leading-none tracking-[-0.03em] text-[#0A0A0A]"
        >
          OUR SERVICES
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT_EXPO }}
          className="font-inter text-[11px] sm:text-[12px] font-medium uppercase leading-[1.6] tracking-[0.04em] text-neutral-600 max-w-[440px]"
        >
          EXPERIENCE OUR MOST REQUESTED PHOTOGRAPHY SERVICES, CRAFTED TO ELEVATE
          YOUR BRAND AND BRING YOUR VISION TO LIFE.
        </motion.p>
      </div>

      {/* ── Services Grid — wider featured first card on desktop ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr] gap-5 lg:gap-6">
        {SERVICES.map((service, index) => (
          <ServiceCard key={service.id} service={service} index={index} />
        ))}
      </div>
    </div>
  </section>
);

export default Services;
