"use client";

import { motion } from "motion/react";
import { SKILLS } from "./data";
import { fadeUp, inView } from "./anim";
import { useCart } from "./CartContext";

export default function SkillsShelf() {
  const { has, toggle } = useCart();

  return (
    <section id="skills" className="mx-auto max-w-[1200px] scroll-mt-28 px-4 py-8 sm:px-6">
      <motion.div
        className="mb-4 flex items-end justify-between"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={inView}
      >
        <h2 className="font-display text-2xl font-extrabold text-heb-ink sm:text-3xl">
          What I bring to the table
        </h2>
        <span className="hidden text-sm font-semibold text-heb-ink-soft sm:block">
          Scroll for more ▸
        </span>
      </motion.div>

      <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
        {SKILLS.map((skill, i) => {
          const inCart = has(skill.name);
          return (
          <motion.article
            key={skill.name}
            custom={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={inView}
            whileHover={{ y: -4 }}
            className="flex w-[200px] shrink-0 snap-start flex-col rounded-2xl border border-heb-gray-line bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:w-[220px]"
          >
            {/* "Product image" tile */}
            <div className="relative mb-3 grid h-32 place-items-center rounded-xl bg-heb-gray">
              {skill.badge && (
                <span className="absolute left-2 top-2 rounded bg-heb-coupon px-1.5 py-0.5 text-[10px] font-bold text-heb-ink">
                  {skill.badge}
                </span>
              )}
              <span className="font-display text-4xl font-extrabold leading-none text-heb-red sm:text-5xl">
                {skill.monogram}
              </span>
            </div>

            <p className="mb-1 text-sm">
              <span className="font-display text-xl font-extrabold text-heb-ink">
                {skill.years}
              </span>{" "}
              <span className="text-xs text-heb-ink-soft">{skill.note}</span>
            </p>
            <h3 className="mb-1 text-sm font-semibold leading-snug text-heb-ink">
              {skill.name}
            </h3>
            <p className="mb-3 text-xs text-heb-ink-soft">Aisle: {skill.aisle}</p>

            <button
              type="button"
              aria-pressed={inCart}
              onClick={() => toggle(skill.name)}
              className={`mt-auto rounded-full py-2 text-center text-sm font-bold transition-colors ${
                inCart
                  ? "bg-white text-heb-red ring-1 ring-inset ring-heb-red/40 hover:bg-heb-red/5"
                  : "bg-heb-red text-white hover:bg-heb-red-dark"
              }`}
            >
              {inCart ? "In cart ✓" : "Add to cart"}
            </button>
          </motion.article>
          );
        })}
      </div>
    </section>
  );
}
