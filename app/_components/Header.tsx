"use client";

import { useState } from "react";
import { CONTACT, NAV_LINKS, SEARCH_INDEX } from "./data";
import CartMenu from "./CartMenu";

// Find the best-matching section for a search query.
function findSection(raw: string) {
  const query = raw.trim().toLowerCase();
  if (!query) return null;
  return (
    SEARCH_INDEX.find(
      (t) =>
        t.label.toLowerCase().includes(query) ||
        t.keywords.some((k) => k.includes(query) || query.includes(k)),
    ) ?? null
  );
}

// Scroll to a section and pulse a highlight ring on it.
function revealSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
  el.classList.remove("search-highlight");
  void el.offsetWidth; // restart the CSS animation
  el.classList.add("search-highlight");
  window.setTimeout(() => el.classList.remove("search-highlight"), 2200);
}

function Logo() {
  // A rounded pill mirroring the H-E-B oval wordmark.
  return (
    <a
      href="#top"
      aria-label={`${CONTACT.name}, home`}
      className="flex shrink-0 items-center rounded-full bg-white px-3.5 py-1.5 shadow-sm ring-1 ring-black/5"
    >
      <span className="font-display text-lg font-extrabold tracking-[0.12em] text-heb-red sm:text-xl">
        J·M·A
      </span>
    </a>
  );
}

function SearchBar({
  className = "",
  onSearch,
}: {
  className?: string;
  onSearch: (query: string) => void;
}) {
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        const input = e.currentTarget.elements.namedItem(
          "q",
        ) as HTMLInputElement | null;
        onSearch(input?.value ?? "");
      }}
      className={`flex items-center gap-2 rounded-full bg-white px-4 py-2 text-heb-ink-soft shadow-sm ${className}`}
    >
      <button
        type="submit"
        aria-label="Search"
        className="grid shrink-0 place-items-center text-heb-ink-soft transition-colors hover:text-heb-red"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
          <path
            d="m20 20-3.5-3.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </button>
      <input
        name="q"
        type="search"
        enterKeyHint="search"
        aria-label="Search my skills, projects and values"
        placeholder="Search my skills, projects & values…"
        className="w-full bg-transparent text-sm text-heb-ink outline-none placeholder:text-heb-ink-soft/70 [&::-webkit-search-cancel-button]:appearance-none"
      />
    </form>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  const handleSearch = (query: string) => {
    const section = findSection(query);
    if (!section) return;
    setOpen(false);
    revealSection(section.id);
  };

  return (
    <header id="top" className="sticky top-0 z-50 shadow-md">
      {/* Top red bar */}
      <div className="bg-heb-red text-white">
        <div className="mx-auto flex max-w-[1200px] items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6">
          <Logo />

          <SearchBar className="hidden flex-1 md:flex" onSearch={handleSearch} />

          <div className="ml-auto flex items-center gap-3 sm:gap-5">
            <div className="hidden items-center gap-2 text-sm lg:flex">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white/15">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M12 21s-7-6.4-7-11a7 7 0 0 1 14 0c0 4.6-7 11-7 11Z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                  <circle cx="12" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </span>
              <span className="leading-tight">
                <span className="block text-[11px] text-white/80">In-store at</span>
                <span className="font-semibold">{CONTACT.location}</span>
              </span>
            </div>

            {/* Cart with live count + dropdown */}
            <CartMenu />

            {/* Mobile menu toggle */}
            <button
              type="button"
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="grid h-9 w-9 place-items-center rounded-full transition-colors hover:bg-white/15 md:hidden"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                {open ? (
                  <path
                    d="m6 6 12 12M18 6 6 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M4 7h16M4 12h16M4 17h16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile search row */}
        <div className="px-4 pb-3 md:hidden">
          <SearchBar onSearch={handleSearch} />
        </div>
      </div>

      {/* Sub-nav */}
      <div className="hidden bg-heb-red-dark text-white md:block">
        <div className="mx-auto flex max-w-[1200px] items-center gap-6 px-6 py-2.5 text-sm">
          <nav className="flex items-center gap-6 font-semibold">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="flex items-center gap-1 py-0.5 transition-opacity hover:opacity-80"
              >
                {link.label}
                {link.caret && (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2.4" />
                  </svg>
                )}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-5">
            <a
              href={`mailto:${CONTACT.email}`}
              className="flex items-center gap-1.5 transition-opacity hover:opacity-80"
            >
              <span className="grid h-5 w-5 place-items-center rounded-full bg-white/20 text-[11px]">
                ✦
              </span>
              Say hello
            </a>
            <span className="text-white/40">|</span>
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-opacity hover:opacity-80"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      {open && (
        <div className="bg-heb-red-dark text-white md:hidden">
          <nav className="mx-auto flex max-w-[1200px] flex-col px-4 py-2 text-sm font-semibold">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-white/10 py-3 last:border-0"
              >
                {link.label}
              </a>
            ))}
            <div className="flex gap-4 py-3">
              <a href={`mailto:${CONTACT.email}`} onClick={() => setOpen(false)}>
                Say hello
              </a>
              <a
                href={CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                LinkedIn
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
