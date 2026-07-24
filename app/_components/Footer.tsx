import { CONTACT } from "./data";

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-28 bg-heb-red text-white">
      <div className="mx-auto max-w-[1200px] px-6 py-12">
        {/* CTA row */}
        <div className="flex flex-col gap-5 border-b border-white/20 pb-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
              Ready to check out?
            </h2>
            <p className="mt-1 text-sm text-white/85">
              Let&rsquo;s talk about what I can bring to H-E-B.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${CONTACT.email}`}
              className="rounded-full bg-white px-6 py-2.5 text-sm font-bold text-heb-red shadow-sm transition-transform hover:-translate-y-0.5"
            >
              Say hello ▸
            </a>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/60 px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
            >
              LinkedIn
            </a>
          </div>
        </div>

        {/* Info columns */}
        <div className="grid gap-8 py-8 sm:grid-cols-3">
          <div>
            <span className="inline-flex items-center rounded-full bg-white px-3 py-1 shadow-sm">
              <span className="font-display text-lg font-extrabold tracking-[0.12em] text-heb-red">
                J·M·A
              </span>
            </span>
            <p className="mt-3 max-w-xs text-sm text-white/85">
              {CONTACT.name}, {CONTACT.title}, based in {CONTACT.location}.
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-white/70">
              Departments
            </h3>
            <ul className="space-y-2 text-sm text-white/90">
              <li>
                <a href="#skills" className="hover:underline">
                  Skills
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:underline">
                  Experience
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:underline">
                  Projects
                </a>
              </li>
              <li>
                <a href="#values" className="hover:underline">
                  Values
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-white/70">
              Get in touch
            </h3>
            <ul className="space-y-2 text-sm text-white/90">
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="hover:underline"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  raysilvers.tech
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="border-t border-white/20 pt-6 text-xs text-white/70">
          <p>
            This is an independent concept piece created by {CONTACT.name} as a
            portfolio project. It is not affiliated with, sponsored by, or
            endorsed by H-E-B, and uses H-E-B&rsquo;s look only as design
            homage.
          </p>
        </div>
      </div>
    </footer>
  );
}
