import React, { useState } from "react";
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
  { label: "PROJECTS", href: "#projects" },
];

// ─── Navbar ───────────────────────────────────────────────────────────────────

const Navbar: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("HOME");

  return (
    <header className="relative z-20 w-full px-[160px] py-6">
      <div className="flex items-center justify-between gap-4 w-full">
        {/* ── Logo ── */}
        <div className="flex-shrink-0">
          <img
            src={logo}
            alt="Prestige Imagery"
            className="h-[52px] w-auto object-contain"
          />
        </div>

        {/* ── Desktop Nav Pill — w-[727px] h-[62px] ── */}
        <nav
          aria-label="Main navigation"
          className="
            hidden lg:flex items-center justify-center
            max-w-[727px] max-w-full h-[62px] flex-shrink
            bg-white/10 backdrop-blur-md
            border border-white/[0.18] rounded-full
            px-2
          "
        >
          {NAV_ITEMS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => setActiveItem(label)}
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
          href="#contact"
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
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((p) => !p)}
          className="
            lg:hidden flex flex-col items-center justify-center gap-[5px]
            w-10 h-10 flex-shrink-0
            bg-white/10 border border-white/20 rounded-lg cursor-pointer
          "
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="block w-5 h-[2px] bg-white rounded-sm transition-all duration-200"
            />
          ))}
        </button>
      </div>

      {/* ── Mobile Drawer ── */}
      {menuOpen && (
        <div
          role="dialog"
          aria-label="Mobile navigation"
          className="
            absolute top-[88px] left-4 right-4 z-30
            flex flex-col gap-1 p-4
            bg-black/90 backdrop-blur-xl
            border border-white/[0.12] rounded-2xl
          "
        >
          {NAV_ITEMS.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={() => {
                setActiveItem(label);
                setMenuOpen(false);
              }}
              className="
                font-inter text-[13px] font-medium tracking-[0.08em]
                text-white/85 no-underline
                px-4 py-3 rounded-lg
                transition-all duration-200 hover:bg-white/10 hover:text-white
              "
            >
              {label}
            </a>
          ))}

          {/* Mobile CTA */}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="
              mt-2 inline-flex items-center justify-center
              w-full h-[52px] p-[10px] gap-[10px]
              font-inter text-[11px] font-bold tracking-[0.1em]
              text-[#0a0a0a] bg-white no-underline
              rounded-lg transition-all duration-200 hover:bg-[#e8e8e8]
            "
          >
            CONTACT US
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
