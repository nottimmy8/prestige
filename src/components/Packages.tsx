import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// ─── Types & Data ─────────────────────────────────────────────────────────────

type PackageCategory = "photography" | "cinematography";

interface PackageTier {
  id: string;
  name: string;
  scope?: string;
  price: string;
  features: string[];
}

const CATEGORY_TABS: { key: PackageCategory; label: string; heading: string }[] = [
  {
    key: "photography",
    label: "Photography",
    heading: "EXPLORE PHOTOGRAPHY PACKAGE",
  },
  {
    key: "cinematography",
    label: "Cinematography",
    heading: "EXPLORE CINEMATOGRAPHY PACKAGE",
  },
];

const PACKAGES_BY_CATEGORY: Record<PackageCategory, PackageTier[]> = {
  photography: [
    {
      id: "basic",
      name: "BASIC",
      price: "₦200k",
      features: [
        "Ideal for quick portraits or small sessions.",
        "Curated selection of edited photos.",
        "Private online gallery delivery.",
        "Single location & outfit setup.",
        "Flexible add-ons available on request.",
        "Contact us to tailor this package.",
      ],
    },
    {
      id: "standard",
      name: "STANDARD",
      scope: "Event Only",
      price: "₦500k",
      features: [
        "Dedicated coverage for events & milestones.",
        "Expanded set of professionally retouched photos.",
        "Online gallery & high-resolution downloads.",
        "Multiple moments & candid highlights covered.",
        "Priority turnaround available.",
        "Contact us for custom event details.",
      ],
    },
    {
      id: "premium",
      name: "PREMIUM",
      price: "₦1.5M",
      features: [
        "Full-scale coverage for campaigns & milestones.",
        "Comprehensive edited photo collection.",
        "Creative direction & styling support.",
        "Multiple locations & extended shoot time.",
        "Print-ready files & custom deliverables.",
        "Contact us to plan your full production.",
      ],
    },
  ],
  cinematography: [
    {
      id: "basic",
      name: "BASIC",
      price: "₦300k",
      features: [
        "Ideal for short reels, promos, or highlights.",
        "Professionally edited short-form video.",
        "Clean color grading & licensed audio.",
        "Single location filming session.",
        "Digital delivery ready for social & web.",
        "Contact us to discuss your video idea.",
      ],
    },
    {
      id: "standard",
      name: "STANDARD",
      scope: "Event",
      price: "₦800k",
      features: [
        "Built for event coverage & highlight films.",
        "Full highlight film plus social cutdowns.",
        "Multi-angle filming & pro sound capture.",
        "Color grading & custom title graphics.",
        "Comprehensive event & moment coverage.",
        "Contact us for tailored filming options.",
      ],
    },
    {
      id: "premium",
      name: "PREMIUM",
      price: "₦2M",
      features: [
        "Complete production for commercials & films.",
        "Full-length feature & promotional edits.",
        "Concept development & creative direction.",
        "Cinema-grade lighting, crew & audio.",
        "Multi-day or multi-location scheduling.",
        "Contact us to scope your full project.",
      ],
    },
  ],
};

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
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ y: -6 }}
    transition={{
      duration: 0.55,
      delay: index * 0.09,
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
        stroke={isSelected ? "#0A0A0A" : "#6E6A64"}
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
        {/* ── Tier Header & Rate ── */}
        <div className="mb-7 pb-5 border-b border-[#0A0A0A]/12 flex items-baseline justify-between gap-3">
          <div>
            <h3 className="font-neue font-medium uppercase text-[24px] sm:text-[26px] leading-none tracking-[-0.01em] text-[#0A0A0A]">
              {pkg.name}
            </h3>
            {pkg.scope && (
              <span className="inline-block mt-1.5 font-inter text-[11px] font-medium uppercase tracking-[0.14em] text-[#6E6A64]">
                {pkg.scope}
              </span>
            )}
          </div>
          <div className="text-right flex-shrink-0">
            <span className="block font-inter text-[10px] font-medium uppercase tracking-[0.14em] text-[#6E6A64] mb-0.5">
              From
            </span>
            <span className="font-neue font-bold text-[26px] sm:text-[30px] leading-none tracking-[-0.02em] text-[#0A0A0A]">
              {pkg.price}
            </span>
          </div>
        </div>

        {/* ── Feature List ── */}
        <ul className="flex flex-col gap-3.5 mb-9">
          {pkg.features.map((feature, fIdx) => (
            <li
              key={fIdx}
              className="flex items-start gap-3 font-inter text-[13px] sm:text-[14px] leading-[1.45] text-[#1A1A1A] transition-transform duration-200 group-hover:translate-x-0.5"
            >
              <span
                aria-hidden="true"
                className="w-2.5 h-2.5 mt-1 rounded-full border-[2.5px] border-[#0A0A0A] flex-shrink-0"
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
        Contact For Details
      </motion.button>
    </article>
  </motion.div>
);

// ─── Packages Section ─────────────────────────────────────────────────────────

const Packages: React.FC = () => {
  const [category, setCategory] = useState<PackageCategory>("photography");
  const [selectedId, setSelectedId] = useState<string>("standard");
  const [bookingPkg, setBookingPkg] = useState<PackageTier | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");

  const activeTab =
    CATEGORY_TABS.find((t) => t.key === category) ?? CATEGORY_TABS[0];
  const packages = PACKAGES_BY_CATEGORY[category];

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
    if (!bookingPkg) return;
    const text = encodeURIComponent(
      `Hello Prestige Imagery! I'm interested in the ${activeTab.label} - ${bookingPkg.name}${bookingPkg.scope ? ` (${bookingPkg.scope})` : ""} package (${bookingPkg.price}).\n\nName: ${name}\nEmail: ${email}\nDetails: ${details}`
    );
    window.open(`https://wa.me/2347055412975?text=${text}`, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <section
      id="packages"
      aria-label={activeTab.heading}
      className="w-full bg-[#F4EDE5] py-20 md:py-28 lg:py-[130px]"
    >
      <div className="max-w-[1500px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* ── Dynamic Section Heading ── */}
        <AnimatePresence mode="wait">
          <motion.h2
            key={activeTab.heading}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            className="
              text-center font-neue font-bold uppercase
              text-[clamp(26px,4vw,52px)] leading-none tracking-[-0.03em]
              text-[#0A0A0A] mb-7 md:mb-8
            "
          >
            {activeTab.heading}
          </motion.h2>
        </AnimatePresence>

        {/* ── Category Pill Toggle (Photography | Cinematography) ── */}
        <div className="flex justify-center mb-12 md:mb-14">
          <div
            role="tablist"
            aria-label="Package category"
            className="inline-flex items-center rounded-full border border-[#0A0A0A]/45 p-1 bg-transparent"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = category === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCategory(tab.key)}
                  className={`
                    relative px-6 sm:px-7 py-2 rounded-full cursor-pointer
                    font-inter text-[12px] sm:text-[13px] font-medium
                    transition-colors duration-200 whitespace-nowrap
                    ${isActive ? "text-white" : "text-[#0A0A0A] hover:text-[#0A0A0A]/70"}
                  `}
                >
                  {isActive && (
                    <motion.span
                      layoutId="packages-category-pill"
                      transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
                      className="absolute inset-0 rounded-full bg-[#222222]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ── 3-Column Package Grid (animated on category switch) ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 px-2 sm:px-0"
          >
            {packages.map((pkg, index) => (
              <PackageCard
                key={`${category}-${pkg.id}`}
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
          </motion.div>
        </AnimatePresence>

        {/* ── Tailored Pricing Note ── */}
        <p className="mt-10 md:mt-12 text-center font-inter text-[12px] sm:text-[13px] tracking-[0.02em] text-[#5C5852]">
          * All rates would be tailored to project specifications.
        </p>
      </div>

      {/* ── Interactive Inquiry Modal ── */}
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
            aria-label={`Inquire about ${activeTab.label} ${bookingPkg.name} package`}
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
                    {activeTab.label} Inquiry
                  </span>
                  <h3 className="font-neue font-bold uppercase text-[26px] leading-tight mt-1">
                    {bookingPkg.name} Package &mdash; {bookingPkg.price}
                  </h3>
                  <span className="inline-block mt-1 font-inter text-[11px] font-medium uppercase tracking-[0.12em] text-neutral-500">
                    {bookingPkg.scope ? `${bookingPkg.scope} · ` : ""}
                    Tailored to project specifications
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setBookingPkg(null)}
                  aria-label="Close inquiry modal"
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
                    Inquiry Received
                  </p>
                  <p className="font-inter text-[13px] text-neutral-600 mb-6">
                    We&rsquo;ll reach out within 24 hours with custom details
                    and pricing for your {activeTab.label.toLowerCase()}{" "}
                    {bookingPkg.name} request.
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
                      value={name}
                      onChange={(e) => setName(e.target.value)}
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
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full h-11 px-3.5 bg-white border border-neutral-300 rounded-md font-inter text-[13px] text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A]"
                    />
                  </div>
                  <div>
                    <label className="block font-inter text-[11px] font-medium uppercase tracking-[0.08em] text-neutral-600 mb-1.5">
                      What Are You Looking For?
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Tell us about your shoot, event, preferred date, or any questions..."
                      className="w-full p-3.5 bg-white border border-neutral-300 rounded-md font-inter text-[13px] text-[#0A0A0A] focus:outline-none focus:border-[#0A0A0A] resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="mt-2 h-[48px] w-full bg-[#0A0A0A] text-white font-inter text-[12px] font-semibold tracking-[0.06em] uppercase rounded-md hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    Chat on WhatsApp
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
