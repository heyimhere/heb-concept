"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "./CartContext";

export default function CartMenu() {
  const { items, count, remove, clear } = useCart();
  const [open, setOpen] = useState(false);

  // Close the dropdown on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((v) => !v)}
        className="relative grid h-9 w-9 place-items-center rounded-full transition-colors hover:bg-white/15"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M3 4h2l2.2 11.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.5-1.2L20.5 8H6"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="9.5" cy="20" r="1.4" fill="currentColor" />
          <circle cx="17.5" cy="20" r="1.4" fill="currentColor" />
        </svg>

        <AnimatePresence>
          {count > 0 && (
            <motion.span
              key={count}
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.4, opacity: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 22 }}
              className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-heb-coupon px-1 text-[10px] font-bold text-heb-ink"
            >
              {count}
            </motion.span>
          )}
        </AnimatePresence>
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* Click-away backdrop */}
            <button
              type="button"
              aria-hidden
              tabIndex={-1}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 cursor-default"
            />
            <motion.div
              role="dialog"
              aria-label="Your cart"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-11 z-50 w-72 origin-top-right overflow-hidden rounded-2xl bg-white text-heb-ink shadow-xl ring-1 ring-black/10"
            >
              <div className="flex items-center justify-between border-b border-heb-gray-line px-4 py-3">
                <span className="font-display text-sm font-extrabold">
                  Your cart
                </span>
                <span className="text-xs font-semibold text-heb-ink-soft">
                  {count} {count === 1 ? "item" : "items"}
                </span>
              </div>

              {count === 0 ? (
                <p className="px-4 py-6 text-center text-sm text-heb-ink-soft">
                  Your cart is empty. Add a skill below.
                </p>
              ) : (
                <ul className="max-h-64 overflow-y-auto py-1">
                  <AnimatePresence initial={false}>
                    {items.map((name) => (
                      <motion.li
                        key={name}
                        layout
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.18 }}
                        className="flex items-center gap-2 px-3 py-2 hover:bg-heb-gray/60"
                      >
                        <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-heb-red/10 text-[11px] font-bold text-heb-red">
                          ✓
                        </span>
                        <span className="flex-1 truncate text-sm">{name}</span>
                        <button
                          type="button"
                          aria-label={`Remove ${name} from cart`}
                          onClick={() => remove(name)}
                          className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-heb-ink-soft transition-colors hover:bg-heb-red hover:text-white"
                        >
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            aria-hidden
                          >
                            <path
                              d="m6 6 12 12M18 6 6 18"
                              stroke="currentColor"
                              strokeWidth="2.6"
                              strokeLinecap="round"
                            />
                          </svg>
                        </button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              )}

              {count > 0 && (
                <div className="flex items-center justify-between border-t border-heb-gray-line px-4 py-2.5">
                  <span className="text-[11px] text-heb-ink-soft">
                    A concept cart. Nothing to check out.
                  </span>
                  <button
                    type="button"
                    onClick={clear}
                    className="text-xs font-bold text-heb-red hover:underline"
                  >
                    Clear
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
