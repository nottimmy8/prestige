import React from "react";
import { motion } from "framer-motion";
import logo from "../assets/presitge-logo.png";

// ─── Data ─────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "SERVICES", href: "#services" },
  { label: "PROJECTS", href: "#projects" },
];

const CONTACT = {
  email: "📧 prestigeimagery6@gmail.com",
  address: "BLK 3 NEW MOBA TOWN OFF MOBIL ROAD",
  phone: "📞09167769692",
  whatsapp: "https://wa.me/2349167769692",
};

const SOCIALS = [
  {
    label: "INSTAGRAM",
    href: "https://www.instagram.com/prestigeimagery__?utm_source=ig_web_button_share_sheet&gwpx=ZDNlZDc0MzIxNw==",
  },
  { label: "WHATSAPP", href: "https://wa.me/2349167769692" },
  // { label: "X / TWITTER", href: "https://x.com" },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Footer background colour token — single source of truth
const FOOTER_BG = "#00465C";
const WATERMARK_COLOR = "#005270"; // slightly lighter tint of same hue

// ─── Footer ───────────────────────────────────────────────────────────────────

const Footer: React.FC = () => (
  <footer
    id="footer"
    aria-label="Site footer"
    className="w-full overflow-hidden relative z-10"
    style={{ backgroundColor: FOOTER_BG }}
  >
    {/* ── Main Footer Body ── */}
    <div className="relative max-w-[1500px] mx-auto px-6 sm:px-10 lg:px-14 pt-20 pb-14">
      {/* ── Watermark "PRESTIGE IMAGERY" behind content ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-10 flex items-end justify-center overflow-hidden"
      >
        <span
          className="font-neue font-bold uppercase leading-none tracking-[-0.03em] whitespace-nowrap text-[clamp(52px,10vw,148px)]"
          style={{ color: WATERMARK_COLOR }}
        >
          PRESTIGE IMAGERY
        </span>
      </div>

      {/* ── Three-column info row ── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
        className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-8 mb-20 md:mb-28"
      >
        {/* Col 1 — Nav links */}
        <nav aria-label="Footer navigation" className="flex flex-col gap-3.5">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="font-inter text-[12px] font-medium tracking-[0.1em] text-white/80 no-underline hover:text-white transition-colors duration-200"
            >
              {label}
            </a>
          ))}
        </nav>

        {/* Col 2 — Contact info */}
        <address className="not-italic flex flex-col gap-2.5">
          <a
            href={`mailto:${CONTACT.email}`}
            className="font-inter text-[12px] font-medium text-white/80 no-underline hover:text-white transition-colors duration-200"
          >
            {CONTACT.email}
          </a>
          <p className="font-inter text-[12px] text-white/70 leading-[1.65]">
            {CONTACT.address}
            <br />
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/80 no-underline hover:text-white transition-colors duration-200"
            >
              WhatsApp: {CONTACT.phone}
            </a>
          </p>
        </address>

        {/* Col 3 — Social buttons */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-start gap-3">
          {SOCIALS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center justify-center
                h-[40px] px-5
                border border-white/50 rounded-sm
                font-inter text-[10px] font-semibold tracking-[0.14em] uppercase
                text-white no-underline whitespace-nowrap
                transition-all duration-200
              "
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor =
                  "#fff";
                (e.currentTarget as HTMLAnchorElement).style.color = FOOTER_BG;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor =
                  "";
                (e.currentTarget as HTMLAnchorElement).style.color = "#fff";
              }}
            >
              {label}
            </a>
          ))}
        </div>
      </motion.div>

      {/* ── Centered Logo ── */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT_EXPO }}
        className="relative z-10 flex justify-center mb-2"
      >
        <img
          src={logo}
          alt="Prestige Imagery"
          className="h-[72px] sm:h-[88px] w-auto object-contain brightness-0 invert"
          draggable={false}
        />
      </motion.div>
    </div>

    {/* ── Bottom Copyright Bar ── */}
    <div className="border-t border-white/15 py-4 px-6 sm:px-10 lg:px-14">
      <p className="text-center font-inter text-[10px] tracking-[0.14em] uppercase text-white/50">
        © COPYRIGHT 2026 | ALL RIGHTS RESERVED
      </p>
    </div>
  </footer>
);

export default Footer;
