"use client";
import { SITE } from "../site";
import { openOrder } from "./ComalLedger";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-rule bg-char-2 stone-grain">
      {/* low ember glow at the base, echoing the hero */}
      <div aria-hidden className="ember-fallback pointer-events-none absolute inset-x-0 bottom-0 h-2/3 opacity-60" />

      <div className="relative mx-auto max-w-[1320px] px-5 py-20 md:px-9 md:py-24">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[34ch]">
            <a href="#top" className="flex items-baseline gap-2.5">
              <span className="font-display text-[2.4rem] font-semibold leading-none tracking-tight text-bone">
                Cantera
              </span>
              <span className="font-display text-[1.4rem] font-medium uppercase tracking-[0.14em] leading-none text-clay">
                Latina
              </span>
            </a>
            <p className="mt-6 text-[14px] leading-relaxed text-bone-2">
              Stone, masa and open fire on Main Street. From cafe con leche at first
              light to the last plate of the night.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                onClick={openOrder}
                className="inline-flex items-center gap-2.5 bg-clay px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.2em] text-bone transition-colors hover:bg-[var(--clay-2)]"
              >
                Order ahead
              </button>
              <a
                href={SITE.phoneHref}
                className="inline-flex items-center gap-2.5 border border-rule-2 px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.2em] text-bone transition-colors hover:border-masa hover:text-masa"
              >
                Call {SITE.phone}
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <p className="eyebrow">Visit</p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${SITE.mapsQuery}`}
                target="_blank"
                rel="noreferrer"
                className="mt-5 block text-[14px] leading-relaxed text-bone-2 transition-colors hover:text-masa"
              >
                {SITE.address}
                <br />
                {SITE.city}, {SITE.state} {SITE.zip}
              </a>
              <a
                href={SITE.phoneHref}
                className="mt-4 block font-display text-[1.15rem] text-bone transition-colors hover:text-masa"
              >
                {SITE.phone}
              </a>
            </div>
            <div>
              <p className="eyebrow">Hours</p>
              <ul className="mt-5 space-y-1.5 text-[13px] text-bone-2">
                <li className="flex justify-between gap-5">
                  <span>Mon&ndash;Thu</span>
                  <span className="text-bone-2">5:30a&ndash;9p</span>
                </li>
                <li className="flex justify-between gap-5">
                  <span>Fri&ndash;Sat</span>
                  <span className="text-bone-2">5:30a&ndash;10p</span>
                </li>
                <li className="flex justify-between gap-5">
                  <span>Sunday</span>
                  <span className="text-bone-2">6a&ndash;9p</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="clay-rule mt-16 w-full opacity-40" />

        <div className="mt-7 flex flex-col items-start justify-between gap-4 text-[12px] text-bone-2/70 sm:flex-row sm:items-center">
          <p className="uppercase tracking-[0.2em]">
            &copy; {new Date().getFullYear()} {SITE.full}
          </p>
          <a
            href="https://bysemaj.com"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 uppercase tracking-[0.2em] transition-colors hover:text-masa"
          >
            <span className="h-px w-6 bg-rule-2 transition-all group-hover:w-9 group-hover:bg-masa" />
            built bysemaj.com
          </a>
        </div>
      </div>
    </footer>
  );
}
