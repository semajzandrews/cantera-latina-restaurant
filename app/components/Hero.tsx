"use client";
import { SITE } from "../site";
import EmberHearth from "./EmberHearth";
import { openOrder } from "./ComalLedger";

const HEADLINE = ["Stone.", "Masa.", "Open", "fire."];

export default function Hero({ heroImg }: { heroImg: string }) {
  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      {/* Full-bleed cinematic dish photo */}
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={heroImg}
          alt="Latin dish served hot on a stone plate at Cantera Latina"
          className="h-full w-full object-cover object-center"
        />
        {/* tonal grade so type reads — charred, ember-lit from below */}
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_8%,rgba(21,15,12,0.30),rgba(21,15,12,0.62)_46%,rgba(21,15,12,0.94)_92%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-char via-char/70 to-transparent" />
      </div>

      {/* Static ember glow fallback (reduced-motion / no canvas) */}
      <div aria-hidden className="ember-fallback absolute inset-0" />

      {/* Living ember canvas — the signature */}
      <EmberHearth />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1320px] flex-col justify-end px-5 pb-16 pt-28 md:px-9 md:pb-24">
        <p className="eyebrow mb-6 flex items-center gap-3">
          <span className="inline-block h-px w-9 bg-clay" />
          City of Orange, New Jersey · A Latin kitchen
        </p>

        <h1 className="font-display font-semibold leading-[0.86] tracking-[-0.02em] text-bone text-[clamp(3.4rem,13vw,11rem)]">
          {HEADLINE.map((word, i) => (
            <span key={i} className="word-mask mr-[0.28em] last:mr-0">
              <span
                className="word-rise"
                style={{ animationDelay: `${0.15 + i * 0.12}s` }}
              >
                {word === "fire." ? <span className="text-clay">{word}</span> : word}
              </span>
            </span>
          ))}
        </h1>

        <div className="mt-8 flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[34ch] text-[15px] leading-relaxed text-bone-2 md:text-[17px]">
            <span className="text-bone">Cantera</span> means the quarry. We cook the
            way it has always been cooked here, over stone and flame, from cafe con
            leche at first light to the last plate of the night.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={openOrder}
              className="group inline-flex items-center gap-2.5 bg-clay px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.2em] text-bone transition-colors hover:bg-[var(--clay-2)]"
            >
              Order ahead
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-0.5"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
            </button>
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-2 border border-rule-2 px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.2em] text-bone hover:border-masa hover:text-masa transition-colors"
            >
              Call {SITE.phone}
            </a>
          </div>
        </div>
      </div>

      {/* scroll hint */}
      <div className="pointer-events-none absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-bone-2/60 md:flex">
        <span className="h-8 w-px animate-pulse bg-gradient-to-b from-clay to-transparent" />
      </div>
    </section>
  );
}
