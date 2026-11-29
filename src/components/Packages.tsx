import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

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
  isSelected: boolean;
  onSelect: () => void;
  onBook: () => void;
}

const PackageCard: React.FC<PackageCardProps> = ({
  pkg,
  index,
  isSelected,
  onSelect,
  onBook,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    whileHover={{ y: -6 }}
    transition={{
      duration: 0.7,
      delay: index * 0.12,
      ease: EASE_OUT_EXPO,
      y: { duration: 0.25, ease: EASE_OUT_EXPO },
    }}
    onClick={onSelect}
    className="group relative cursor-pointer"
  >
    {/* ── Outer Viewfinder Corner Brackets (top-left & bottom-right) ── */}
    <svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`
        pointer-events-none absolute -top-3.5 -left-3.5
        transition-transform duration-300 ease-out
        ${
          isSelected
            ? "-translate-x-1 -translate-y-1"
            : "group-hover:-translate-x-1 group-hover:-translate-y-1"
        }
      `}
    >
      <path
        d="M 24 1 L 1 1 L 1 24"
        stroke={isSelected ? "#0A0A0A" : "#6E6A64"}
        strokeWidth={isSelected ? 2 : 1.25}
      />
    </svg>

    <svg
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`
        pointer-events-none absolute -bottom-3.5 -right-3.5
        transition-transform duration-300 ease-out
        ${
          isSelected
            ? "translate-x-1 translate-y-1"
            : "group-hover:translate-x-1 group-hover:translate-y-1"
        }
      `}
    >
      <path
        d="M 23 0 L 23 23 L 0 23"
        stroke={isSelected ? "#0A0A0A" : "#FAF5EB"}
        strokeWidth={isSelected ? 2 : 1.25}
      />
    </svg>

    {/* ── Card Container ── */}
    <article
      className={`
        relative flex flex-col justify-between h-full
        border px-7 py-8 sm:px-8 sm:py-9
        transition-all duration-300
        ${
          isSelected
            ? "border-[#0A0A0A] bg-white/80 shadow-xs"
            : "border-[#6E6A64]/75 bg-[#F8F3EC]/55 group-hover:border-[#0A0A0A] group-hover:bg-white/60"
        }
      `}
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
              className="flex items-center gap-3 font-inter text-[13px] sm:text-[14px] leading-[1.45] text-[#1A1A1A] transition-transform duration-200 group-hover:translate-x-0.5"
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
      <motion.button
        type="button"
        whileTap={{ scale: 0.98 }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
          onBook();
        }}
        className={`
          inline-flex items-center justify-center
          w-full h-[46px] rounded-lg cursor-pointer
          font-inter text-[13px] font-medium
          border transition-all duration-200
          ${
            isSelected
              ? "bg-[#0A0A0A] text-white border-[#0A0A0A] hover:bg-neutral-800"
              : "bg-transparent text-[#0A0A0A] border-[#0A0A0A]/65 hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A]"
          }
        `}
      >
        Get Started Now
      </motion.button>
    </article>
  </motion.div>
);

// ─── Packages Section ─────────────────────────────────────────────────────────

const Packages: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>("standard");
  const [bookingPkg, setBookingPkg] = useState<PackageTier | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!bookingPkg) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setBookingPkg(null);
        setSubmitted(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [bookingPkg]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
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
            <PackageCard
              key={pkg.id}
              pkg={pkg}
              index={index}
              isSelected={selectedId === pkg.id}
              onSelect={() => setSelectedId(pkg.id)}
              onBook={() => {
                setSubmitted(false);
                setBookingPkg(pkg);
              }}
            />
          ))}
        </div>
      </div>

      {/* ── Interactive Booking Modal ── */}
      <AnimatePresence>
        {bookingPkg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setBookingPkg(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Book ${bookingPkg.name} package`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[460px] bg-[#F8F3EC] border border-[#0A0A0A]/25 rounded-xl p-6 sm:p-8 shadow-2xl text-[#0A0A0A]"
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <span className="font-inter text-[10px] font-semibold tracking-[0.2em] uppercase text-neutral-500">
                    Selected Package
                  </span>
                  <h3 className="font-neue font-bold uppercase text-[26px] leading-tight mt-1">
                    {bookingPkg.name} &mdash; {bookingPkg.price}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setBookingPkg(null)}
                  aria-label="Close booking modal"
                  className="w-8 h-8 rounded-md border border-neutral-300 flex items-center justify-center text-neutral-600 hover:bg-[#0A0A0A] hover:text-white transition-colors cursor-pointer"
                >
                  &times;
                </button>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-6 text-center"
                >
                  <p className="font-neue font-medium text-[20px] mb-2">
                    Booking Request Received
                  </p>
                  <p className="font-inter text-[13px] text-neutral-600 mb-6">
                    We&rsquo;ll reach out within 24 hours to confirm your{" "}
                    {bookingPkg.name} session.
                  </p>
                  <button
                    type="button"
                    onClick={() => setBookingPkg(null)}
                    className="h-[44px] px-7 bg-[#0A0A0A] text-white font-inter text-[12px] font-semibold rounded-md cursor-pointer"
                  >
                    Done
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div>
                    <label className="block font-inter text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-600 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full h-11 px-3.5 bg-white border border-neutral-300 rounded-md font-inter text-[13px] text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
                    />
                  </div>
                  <div>
                    <label className="block font-inter text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-600 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full h-11 px-3.5 bg-white border border-neutral-300 rounded-md font-inter text-[13px] text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
                    />
                  </div>
                  <div>
                    <label className="block font-inter text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-600 mb-1.5">
                      Preferred Shoot Date
                    </label>
                    <input
                      type="date"
                      required
                      className="w-full h-11 px-3.5 bg-white border border-neutral-300 rounded-md font-inter text-[13px] text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="mt-2 h-[48px] w-full bg-[#0A0A0A] text-white font-inter text-[12px] font-semibold tracking-[0.06em] uppercase rounded-md hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    Confirm {bookingPkg.name} Session
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Packages;
