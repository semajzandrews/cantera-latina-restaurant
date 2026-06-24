"use client";
import Reveal from "./Reveal";
import { IMG } from "../site";

const PILLARS = [
  {
    k: "Piedra",
    en: "Stone",
    body: "The comal and the molcajete. Heat held in stone is the oldest tool in this kitchen, and the one that still does it best.",
    img: IMG.piedra,
    alt: "A volcanic-stone molcajete and pestle holding dried red chiles, the oldest tool in the Cantera Latina kitchen",
  },
  {
    k: "Masa",
    en: "Ground maize",
    body: "Arepas pressed by hand, empanada dough folded each morning. Corn is the floor everything else is built on.",
    img: IMG.masa,
    alt: "Hand-pressed corn tortillas cooking on a comal over an open flame at Cantera Latina",
  },
  {
    k: "Fuego",
    en: "Open fire",
    body: "Plantains caramelized at the edge of the flame, paisa plates that come out loud and hot. Fire is the seasoning you cannot buy.",
    img: IMG.fuego,
    alt: "Sweet plantains caramelizing golden on the griddle at Cantera Latina",
  },
];

export default function Ethos() {
  return (
    <section id="hearth" className="relative border-t border-rule bg-char-2 stone-grain">
      <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-9 md:py-32">
        <Reveal className="flex items-center gap-4">
          <span className="idx text-[13px] tracking-[0.3em]">01</span>
          <span className="eyebrow">From the quarry</span>
        </Reveal>

        <Reveal delay={80}>
          <h2 className="mt-8 max-w-[18ch] font-display text-[clamp(2.2rem,6vw,4.6rem)] font-semibold leading-[0.96] tracking-[-0.02em] text-bone">
            Three materials,
            <br />
            <span className="text-masa">older than the menu.</span>
          </h2>
        </Reveal>

        <Reveal delay={140}>
          <p className="mt-7 max-w-[52ch] text-[15px] leading-relaxed text-bone-2 md:text-[17px]">
            Cantera opens at 5:30 in the morning, while Main Street is still dark,
            and does not slow until the last table on a Friday night. Everything in
            between is built on the same three things.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden border border-rule md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Reveal
              key={p.k}
              delay={i * 110}
              className="pillar-card group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden bg-char p-8 md:min-h-[30rem] md:p-10"
            >
              {/* graded food photograph */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.img}
                alt={p.alt}
                loading="lazy"
                className="pillar-img absolute inset-0 -z-10 h-full w-full object-cover"
              />
              {/* dark scrim keeps the editorial type legible */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-char via-char/80 to-char/30" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-clay/10 via-transparent to-char/40" />

              <div className="clay-rule mb-7 w-12 opacity-70 transition-all duration-500 group-hover:w-20" />
              <h3 className="font-display text-[2rem] font-semibold leading-none text-bone md:text-[2.4rem]">
                {p.k}
              </h3>
              <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-clay">
                {p.en}
              </p>
              <p className="mt-5 max-w-[34ch] text-[14px] leading-relaxed text-bone-2">{p.body}</p>
              <span className="idx absolute right-7 top-8 text-[12px] opacity-70">
                0{i + 1}
              </span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
