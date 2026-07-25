"use client";

import { CONTACT } from "./data";

// The J·M·A pill (mirrors the H-E-B oval). Clicking it scrolls to the top.
// Used in both the header and the footer. The #top target is the sticky header,
// which the browser treats as already in view, so we scroll to 0 ourselves.
export default function HomeButton({
  className = "",
  textClassName = "",
  label = `${CONTACT.name}, back to top`,
}: {
  className?: string;
  textClassName?: string;
  label?: string;
}) {
  return (
    <a
      href="#top"
      onClick={(e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      aria-label={label}
      className={`inline-flex shrink-0 items-center rounded-full bg-white shadow-sm ${className}`}
    >
      <span
        className={`font-display font-extrabold tracking-[0.12em] text-heb-red ${textClassName}`}
      >
        J·M·A
      </span>
    </a>
  );
}
