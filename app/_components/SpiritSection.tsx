"use client";

import { motion } from "motion/react";
import { fadeUpItem, stagger, inView } from "./anim";

export default function SpiritSection() {
  return (
    <section className="relative overflow-hidden bg-heb-red text-white">
      {/* Texas star watermark */}
      <svg
        viewBox="0 0 24 24"
        className="pointer-events-none absolute -bottom-10 -left-8 h-56 w-56 text-white/10"
        fill="currentColor"
        aria-hidden
      >
        <path d="M12 1.5 15 9l7.5.3-5.9 4.7 2.1 7.3L12 17l-6.7 4.3 2.1-7.3L1.5 9.3 9 9z" />
      </svg>

      <motion.div
        className="relative mx-auto max-w-[900px] px-6 py-14 text-center sm:py-20"
        variants={stagger(0.12)}
        initial="hidden"
        whileInView="show"
        viewport={inView}
      >
        <motion.p
          variants={fadeUpItem}
          className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-white/80"
        >
          The Spirit of H-E-B
        </motion.p>
        <motion.blockquote
          variants={fadeUpItem}
          className="font-display text-2xl font-extrabold leading-tight sm:text-4xl"
        >
          &ldquo;We&rsquo;re in the people business. We just happen to sell
          groceries.&rdquo;
        </motion.blockquote>
        <motion.p
          variants={fadeUpItem}
          className="mt-6 font-display text-xl font-bold sm:text-2xl"
        >
          So am I.
        </motion.p>

        <motion.div
          variants={fadeUpItem}
          className="mx-auto mt-8 max-w-2xl space-y-4 text-left text-sm leading-relaxed text-white/90 sm:text-base"
        >
          <p>
            I&rsquo;ve spent eight years in industries where the software has to
            earn trust: a booking platform that 200M+ Bonvoy members touch, a
            quoting system moving real money in private aviation, training tools
            clinical staff rely on. The common thread was never the tech stack.
            It was people depending on the thing working.
          </p>
          <p>
            That&rsquo;s the part of H-E-B I actually care about. A grocery run
            is one of the most human, recurring things a family does, and the
            digital side of it, whether that&rsquo;s delivery, curbside, lists,
            or savings, is only as good as the engineers who sweat the details. I
            want to be one of them: own a feature the whole way through, watch how
            real Texans use it, and keep making it better.
          </p>
          <p>
            I&rsquo;m already in Austin. This isn&rsquo;t a relocation or a
            stepping stone. It&rsquo;s the kind of place, and the kind of
            mission, I&rsquo;d want to grow into for the long term.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
