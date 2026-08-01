"use client";
import { useEffect, useState } from "react";
import { SITE } from "../site";
import { openOrder } from "./ComalLedger";

const LINKS = [
  { label: "La Mesa", href: "#mesa" },
  { label: "Hearth", href: "#hearth" },
  { label: "Day & Night", href: "#daynight" },
  { label: "Visit", href: "#visit" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-char/85 backdrop-blur-xl border-b border-rule"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 md:px-9">
        <a href="#top" className="flex items-baseline gap-2 group">
          <span className="font-display text-[22px] font-semibold tracking-tight text-bone leading-none">
            Cantera
          </span>
          <span className="font-display text-[15px] font-medium tracking-[0.16em] uppercase text-clay leading-none">
            Latina
          </span>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[11px] font-semibold uppercase tracking-[0.22em] text-bone-2 hover:text-masa transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Desktop: order CTA + phone. Mobile: 46px call pill (order lives in the bottom bar). */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={SITE.phoneHref}
            aria-label={`Call ${SITE.full} at ${SITE.phone}`}
            className="inline-flex items-center gap-2 border border-clay px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-masa hover:bg-clay hover:text-bone transition-colors"
          >
            {SITE.phone}
          </a>
          <button
            onClick={openOrder}
            className="inline-flex items-center gap-2 bg-clay px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-bone transition-colors hover:bg-[var(--clay-2)]"
          >
            Order ahead
          </button>
        </div>
        <a
          href={SITE.phoneHref}
          aria-label={`Call ${SITE.full}`}
          className="md:hidden inline-grid h-[46px] w-[46px] place-items-center border border-clay text-masa hover:bg-clay hover:text-bone transition-colors"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
          </svg>
        </a>
      </div>
    </header>
  );
}
