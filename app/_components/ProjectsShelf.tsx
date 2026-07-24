"use client";

import { motion } from "motion/react";
import { PROJECTS } from "./data";
import { fadeUp, inView } from "./anim";

export default function ProjectsShelf() {
  return (
    <section id="projects" className="scroll-mt-28 bg-heb-gray py-10">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={inView}
        >
          <div className="mb-1 flex items-center gap-2">
            <h2 className="font-display text-2xl font-extrabold text-heb-ink sm:text-3xl">
              Featured projects
            </h2>
            <span className="rounded bg-heb-red px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-white">
              Our Finest
            </span>
          </div>
          <p className="mb-5 text-sm text-heb-ink-soft">
            Built independently, from design to release. (House brand: building
            as Ray Silvers · raysilvers.tech)
          </p>
        </motion.div>

        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
          {PROJECTS.map((project, i) => (
            <motion.article
              key={project.name}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={inView}
              whileHover={{ y: -4 }}
              className="flex w-[260px] shrink-0 snap-start flex-col rounded-2xl bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:w-[280px]"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="rounded bg-heb-coupon px-2 py-0.5 text-[11px] font-bold text-heb-ink">
                  {project.price}
                </span>
                {project.featured && (
                  <span className="text-xs font-semibold text-heb-red">
                    ★ Signature
                  </span>
                )}
              </div>
              <h3 className="font-display text-xl font-extrabold text-heb-ink">
                {project.name}
              </h3>
              <p className="mb-3 mt-1 text-sm leading-relaxed text-heb-ink-soft">
                {project.tagline}
              </p>
              <div className="mb-4 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-heb-gray px-2 py-0.5 text-[11px] font-medium text-heb-ink-soft"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <p className="mt-auto text-xs italic text-heb-ink-soft">
                {project.note}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
