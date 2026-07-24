"use client";

import { motion } from "motion/react";
import { WHY_HEB } from "./data";
import { fadeUpItem, stagger } from "./anim";

const STACK_CHIPS = [
  "React",
  "Next.js",
  "TypeScript",
  "Node",
  "PostgreSQL",
  "WebSockets",
  "Docker",
  "Drizzle",
];

function ShelfGraphic() {
  // A composed "product shelf" of tech-stack chips with a Texas-star motif.
  // Stands in for the grocery product photo H-E-B uses in this slot.
  return (
    <div className="relative flex h-full min-h-[220px] items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-heb-red-dark via-heb-red to-heb-red-darker p-6 sm:min-h-[300px]">
      {/* Texas star, watermark-style */}
      <svg
        viewBox="0 0 24 24"
        className="absolute -right-6 -top-6 h-40 w-40 text-white/10"
        fill="currentColor"
        aria-hidden
      >
        <path d="M12 1.5 15 9l7.5.3-5.9 4.7 2.1 7.3L12 17l-6.7 4.3 2.1-7.3L1.5 9.3 9 9z" />
      </svg>
      <div
        className="pointer-events-none absolute inset-x-6 bottom-8 h-px bg-white/25"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-6 top-1/2 h-px bg-white/15"
        aria-hidden
      />

      <motion.div
        className="relative z-10 flex max-w-sm flex-wrap items-center justify-center gap-2.5"
        variants={stagger(0.05, 0.35)}
        initial="hidden"
        animate="show"
      >
        {STACK_CHIPS.map((chip, i) => (
          <motion.span
            key={chip}
            variants={fadeUpItem}
            className={`rounded-full px-3.5 py-1.5 text-sm font-semibold shadow-sm ring-1 ring-black/5 ${
              i % 3 === 0
                ? "bg-white text-heb-red"
                : i % 3 === 1
                  ? "bg-heb-coupon text-heb-ink"
                  : "bg-white/90 text-heb-ink"
            }`}
          >
            {chip}
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 py-5 sm:px-6 sm:py-7">
      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        {/* Main hero card */}
        <div className="grid overflow-hidden rounded-2xl bg-heb-red text-white shadow-sm sm:grid-cols-2">
          <motion.div
            className="flex flex-col justify-center gap-4 p-7 sm:p-9"
            variants={stagger(0.09, 0.05)}
            initial="hidden"
            animate="show"
          >
            <motion.span
              variants={fadeUpItem}
              className="w-fit rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider"
            >
              Now available
            </motion.span>
            <motion.h1
              variants={fadeUpItem}
              className="font-display text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-[2.6rem]"
            >
              A senior engineer who already thinks like H-E-B.
            </motion.h1>
            <motion.p
              variants={fadeUpItem}
              className="max-w-md text-sm leading-relaxed text-white/90 sm:text-base"
            >
              8+ years shipping production React and Node in regulated,
              high-stakes industries like private aviation, hospitality at
              Marriott scale, and clinical healthcare. Austin-based and ready to
              serve Texas.
            </motion.p>
            <motion.div variants={fadeUpItem} className="mt-1 flex flex-wrap gap-3">
              <a
                href="#skills"
                className="rounded-full bg-white px-6 py-2.5 text-sm font-bold text-heb-red shadow-sm transition-transform hover:-translate-y-0.5"
              >
                Meet Jose ▸
              </a>
              <a
                href="#values"
                className="rounded-full border border-white/60 px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
              >
                Why H-E-B?
              </a>
            </motion.div>
          </motion.div>
          <div className="p-4 sm:p-5">
            <ShelfGraphic />
          </div>
        </div>

        {/* Side "Why H-E-B" card, mirrors the promo card in the reference */}
        <motion.aside
          id="why"
          className="flex flex-col rounded-2xl bg-heb-gray p-5 shadow-sm"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-base font-extrabold text-heb-ink">
              Why H-E-B?
            </h2>
            <a
              href="#values"
              className="text-sm font-semibold text-heb-red hover:underline"
            >
              View all
            </a>
          </div>
          <span className="mb-3 w-fit rounded bg-heb-coupon px-2 py-0.5 text-xs font-bold text-heb-ink">
            8+ yrs exp
          </span>
          <ul className="flex flex-col gap-3 text-sm leading-relaxed text-heb-ink-soft">
            {WHY_HEB.map((reason, i) => (
              <li key={i} className="flex gap-2">
                <span className="mt-0.5 shrink-0 font-bold text-heb-red">
                  {i + 1}.
                </span>
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </motion.aside>
      </div>
    </section>
  );
}
