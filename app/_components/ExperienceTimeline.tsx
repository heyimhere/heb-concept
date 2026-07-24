"use client";

import { motion } from "motion/react";
import { EXPERIENCE } from "./data";
import { fadeUp, inView } from "./anim";

export default function ExperienceTimeline() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-[1200px] scroll-mt-28 px-4 py-12 sm:px-6"
    >
      <motion.div
        className="mb-6"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={inView}
      >
        <h2 className="font-display text-2xl font-extrabold text-heb-ink sm:text-3xl">
          Order history
        </h2>
        <p className="mt-1 text-sm text-heb-ink-soft">
          Eight years of shipped work, itemized like a receipt.
        </p>
      </motion.div>

      <div className="grid gap-4 md:grid-cols-2">
        {EXPERIENCE.map((role, i) => (
          <motion.article
            key={role.company}
            custom={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            whileHover={{ y: -4 }}
            className="flex flex-col gap-2 rounded-2xl border border-heb-gray-line bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-lg font-extrabold text-heb-ink">
                  {role.company}
                </h3>
                <p className="text-xs text-heb-ink-soft">{role.context}</p>
              </div>
              <span className="shrink-0 rounded bg-heb-gray px-2 py-0.5 text-[11px] font-semibold text-heb-ink-soft">
                #{String(i + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm font-semibold text-heb-red">
              <span>{role.title}</span>
              <span className="text-heb-gray-line">·</span>
              <span className="font-normal text-heb-ink-soft">{role.dates}</span>
            </div>

            <div className="my-1 border-t border-dashed border-heb-gray-line" />

            <p className="text-sm leading-relaxed text-heb-ink-soft">
              {role.win}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
