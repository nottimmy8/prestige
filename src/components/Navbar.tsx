import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import logo from "../assets/presitge-logo.png";

// ─── Types ───────────────────────────────────────────────────────────────────

interface NavItem {
  label: string;
  href: string;
}

// ─── Constants ───────────────────────────────────────────────────────────────

const NAV_ITEMS: NavItem[] = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "SERVICES", href: "#services" },
  { label: "OUR VISION", href: "#our-vision" },
];

// ─── Navbar ───────────────────────────────────────────────────────────────────

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("HOME");

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    label?: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      if (label) setActiveItem(label);
      setMenuOpen(false);
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="relative z-30 w-full px-5 sm:px-8 lg:px-16 xl:px-[160px] py-5 sm:py-6">
      <div className="flex items-center justify-between gap-4 w-full max-w-[1500px] mx-auto">
        {/* ── Logo ── */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home", "HOME")}
          className="flex-shrink-0"
        >
          <img
            src={logo}
            alt="Prestige Imagery"
            className="h-[38px] sm:h-[48px] lg:h-[52px] w-auto object-contain"
          />
        </a>

        {/* ── Desktop Nav Pill — w-[727px] h-[62px] ── */}
        <nav
          aria-label="Main navigation"
          className="
            hidden lg:flex items-center justify-center
            w-[427px] max-w-full h-[52px] flex-shrink
            bg-white/10 backdrop-blur-md
            border border-white/[0.18] rounded-lg
            px-2
          "
        >
          {NAV_ITEMS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={(e) => handleNavClick(e, href, label)}
              className={`
                font-inter text-[12px] tracking-[0.08em] no-underline
                px-6 py-[10px] rounded-full transition-all duration-200 whitespace-nowrap
                ${
                  activeItem === label
                    ? "text-white font-semibold"
                    : "text-white/85 font-medium hover:text-white hover:bg-white/10"
                }
              `}
            >
              {label}
            </a>
          ))}
        </nav>

        {/* ── CTA Button — w-[167px] h-[52px] p-[10px] gap-[10px] ── */}
        <a
          href="https://wa.me/2347055412975"
          target="_blank"
          rel="noopener noreferrer"
          className="
            hidden lg:inline-flex items-center justify-center flex-shrink-0
            w-[167px] h-[52px] p-[10px] gap-[10px]
            font-inter text-[11px] font-bold tracking-[0.1em]
            text-[#0a0a0a] bg-white no-underline whitespace-nowrap
            rounded-md transition-all duration-200
            hover:bg-[#e8e8e8] hover:-translate-y-px active:translate-y-0
          "
        >
          CONTACT US
        </a>

        {/* ── Mobile Hamburger ── */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((p) => !p)}
          className="
            lg:hidden flex flex-col items-center justify-center gap-[5px]
            w-10 h-10 flex-shrink-0
            bg-white/10 backdrop-blur-md border border-white/25 rounded-lg cursor-pointer
          "
        >
          <span
            className={`block w-5 h-[2px] bg-white rounded-sm transition-transform duration-200 ${
              menuOpen ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`block w-5 h-[2px] bg-white rounded-sm transition-opacity duration-200 ${
              menuOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`block w-5 h-[2px] bg-white rounded-sm transition-transform duration-200 ${
              menuOpen ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Mobile navigation"
            className="
              lg:hidden absolute top-[78px] left-5 right-5 z-40
              flex flex-col gap-1 p-4
              bg-black/90 backdrop-blur-xl
              border border-white/[0.14] rounded-2xl shadow-2xl
            "
          >
            {NAV_ITEMS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={(e) => handleNavClick(e, href, label)}
                className={`
                  font-inter text-[13px] tracking-[0.08em] no-underline
                  px-4 py-3 rounded-lg transition-all duration-200
                  ${
                    activeItem === label
                      ? "bg-white/15 text-white font-semibold"
                      : "text-white/80 font-medium hover:bg-white/10 hover:text-white"
                  }
                `}
              >
                {label}
              </a>
            ))}

            {/* Mobile CTA */}
            <a
              href="https://wa.me/2347055412975"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="
                mt-2 inline-flex items-center justify-center
                w-full h-[48px] p-[10px] gap-[10px]
                font-inter text-[11px] font-bold tracking-[0.1em]
                text-[#0a0a0a] bg-white no-underline
                rounded-lg transition-all duration-200 hover:bg-[#e8e8e8]
              "
            >
              CONTACT US
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
