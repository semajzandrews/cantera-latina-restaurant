"use client";
import Reveal from "./Reveal";
import { SITE } from "../site";
import { openOrder } from "./ComalLedger";

const today = () => new Date().getDay(); // 0 = Sunday
// map JS day index -> SITE.hours index (SITE.hours is Mon..Sun)
const hoursIndexForToday = () => {
  const js = today();
  return js === 0 ? 6 : js - 1;
};

export default function Visit() {
  const ti = hoursIndexForToday();
  const mapSrc = `https://www.google.com/maps?q=${SITE.mapsQuery}&output=embed`;

  return (
    <section id="visit" className="relative border-t border-rule bg-char">
      <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-9 md:py-32">
        <Reveal className="flex items-center gap-4">
          <span className="idx text-[13px] tracking-[0.3em]">04</span>
          <span className="eyebrow">Find the room</span>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="mt-7 max-w-[14ch] font-display text-[clamp(2.4rem,7vw,5.4rem)] font-semibold leading-[0.9] tracking-[-0.02em] text-bone">
            On Main Street.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden border border-rule lg:grid-cols-[1fr_1.15fr]">
          {/* Left: address + hours ledger */}
          <div className="bg-char-2 p-7 md:p-10">
            <p className="eyebrow">The address</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${SITE.mapsQuery}`}
              target="_blank"
              rel="noreferrer"
              className="group mt-4 block"
            >
              <p className="font-display text-[1.7rem] font-semibold leading-tight text-bone transition-colors group-hover:text-masa md:text-[2rem]">
                {SITE.address}
              </p>
              <p className="mt-1 text-[15px] text-bone-2">
                {SITE.city}, {SITE.state} {SITE.zip}
              </p>
            </a>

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

            <div className="clay-rule mt-10 w-full opacity-50" />

            <p className="eyebrow mt-9">The hours</p>
            <ul className="mt-5 space-y-0">
              {SITE.hours.map((row, i) => {
                const isToday = i === ti;
                return (
                  <li
                    key={row.d}
                    className={`flex items-center justify-between border-b border-rule py-3 text-[14px] last:border-b-0 ${
                      isToday ? "text-bone" : "text-bone-2"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      {isToday && (
                        <span className="inline-block h-1.5 w-1.5 rounded-full bg-masa" />
                      )}
                      <span className={isToday ? "font-semibold" : ""}>{row.d}</span>
                    </span>
                    <span
                      className={`font-display tracking-tight ${
                        isToday ? "text-masa" : ""
                      }`}
                    >
                      {row.h}
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 text-[12px] uppercase tracking-[0.22em] text-bone-2/70">
              Open from 5:30 AM, every day.
            </p>
          </div>

          {/* Right: keyless Google map */}
          <div className="relative min-h-[340px] bg-char-3 lg:min-h-0">
            <iframe
              title={`Map to ${SITE.full}`}
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full"
              style={{ border: 0, filter: "saturate(0.85) brightness(0.94) contrast(1.04)" }}
            />
            {/* warm clay wash to tie the map into the room without hiding the streets */}
            <div className="pointer-events-none absolute inset-0 bg-clay/10 mix-blend-multiply" />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-clay/25" />
          </div>
        </div>
      </div>
    </section>
  );
}
