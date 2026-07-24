"use client";

import { motion } from "motion/react";
import { VALUE_TILES, type ValueTile } from "./data";
import { fadeUp, inView } from "./anim";

function ValueIcon({ icon }: { icon: ValueTile["icon"] }) {
  const common = {
    width: 40,
    height: 40,
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": true,
  } as const;

  if (icon === "service") {
    return (
      <svg {...common}>
        <path
          d="M4 13a8 8 0 0 1 16 0"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M3 13h18M8 17h8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (icon === "heart") {
    return (
      <svg {...common}>
        <path
          d="M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.4-7 10-7 10Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path
        d="M12 3v2M12 19v2M5 12H3M21 12h-2M6 6 4.5 4.5M18 6l1.5-1.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export default function ValueTiles() {
  return (
    <section id="values" className="mx-auto max-w-[1200px] scroll-mt-28 px-4 pb-2 sm:px-6">
      <div className="grid gap-4 md:grid-cols-3">
        {VALUE_TILES.map((tile, i) => (
          <motion.article
            key={tile.value}
            custom={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            whileHover={{ y: -4 }}
            className="group flex flex-col gap-3 rounded-2xl bg-heb-gray p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-heb-red shadow-sm">
                <ValueIcon icon={tile.icon} />
              </span>
              <span className="rounded bg-white px-2 py-0.5 text-xs font-semibold text-heb-ink-soft">
                {tile.badge}
              </span>
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-heb-red">
              {tile.value}
            </p>
            <h3 className="font-display text-lg font-extrabold leading-snug text-heb-ink">
              {tile.headline}
            </h3>
            <p className="text-sm leading-relaxed text-heb-ink-soft">
              {tile.blurb}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
