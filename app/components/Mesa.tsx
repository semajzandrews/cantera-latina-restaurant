"use client";
import Reveal from "./Reveal";
import { IMG } from "../site";

type Item = { name: string; note: string; price: string };
type Course = {
  course: string;
  es: string;
  img?: string;
  alt?: string;
  items: Item[];
};

const COURSES: Course[] = [
  {
    course: "Morning",
    es: "Desayuno",
    img: IMG.chocolate,
    alt: "Colombian hot chocolate served at Cantera Latina for breakfast",
    items: [
      { name: "Cafe con leche & calentado", note: "rice, beans, egg, arepa", price: "9" },
      { name: "Huevos pericos", note: "scrambled eggs, scallion, tomato", price: "8" },
      { name: "Chocolate santafereño", note: "hot chocolate, queso to melt in", price: "6" },
    ],
  },
  {
    course: "Hand-pressed",
    es: "Masa",
    img: IMG.arepas,
    alt: "Arepas with avocado at Cantera Latina",
    items: [
      { name: "Arepa de huevo", note: "fried, egg-filled, off the comal", price: "5" },
      { name: "Empanadas (3)", note: "beef or chicken, herb ají", price: "7" },
      { name: "Arepa con queso", note: "griddled corn cake, melted cheese", price: "6" },
    ],
  },
  {
    course: "The plates",
    es: "Platos fuertes",
    img: IMG.paisa,
    alt: "Bandeja paisa platter at Cantera Latina",
    items: [
      { name: "Bandeja paisa", note: "beans, rice, chicharrón, chorizo, egg, plantain", price: "19" },
      { name: "Mariscada", note: "shrimp, mussels, fish, coconut rice", price: "22" },
      { name: "Pernil con tostones", note: "slow-roast pork, twice-fried plantain", price: "16" },
    ],
  },
];

export default function Mesa() {
  return (
    <section id="mesa" className="relative border-t border-rule bg-char">
      <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-9 md:py-32">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal className="flex items-center gap-4">
              <span className="idx text-[13px] tracking-[0.3em]">02</span>
              <span className="eyebrow">La mesa</span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="mt-7 font-display text-[clamp(2.4rem,7vw,5.4rem)] font-semibold leading-[0.9] tracking-[-0.02em] text-bone">
                What hits<br />the table.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <p className="max-w-[36ch] text-[14px] leading-relaxed text-bone-2 md:text-right">
              A working kitchen, not a tasting menu. Prices are a guide, the kitchen
              and the day decide the rest. Call ahead and it is ready when you are.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 space-y-px overflow-hidden border border-rule">
          {COURSES.map((c, ci) => (
            <Reveal
              key={c.course}
              delay={ci * 80}
              className="grid items-stretch gap-px bg-rule md:grid-cols-[1fr_320px]"
            >
              {/* ledger column */}
              <div className="bg-char-2 p-7 md:p-10">
                <div className="mb-7 flex items-baseline gap-3">
                  <h3 className="font-display text-[1.7rem] font-semibold leading-none text-bone md:text-[2rem]">
                    {c.course}
                  </h3>
                  <span className="font-display text-[1rem] font-medium uppercase tracking-[0.16em] text-clay">
                    {c.es}
                  </span>
                </div>
                <ul className="space-y-5">
                  {c.items.map((it) => (
                    <li key={it.name} className="flex items-end">
                      <div className="min-w-0">
                        <p className="font-display text-[1.15rem] font-medium leading-snug text-bone">
                          {it.name}
                        </p>
                        <p className="mt-0.5 text-[13px] leading-snug text-bone-2">
                          {it.note}
                        </p>
                      </div>
                      <span className="leader" />
                      <span className="font-display text-[1.1rem] font-semibold text-masa">
                        ${it.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              {/* photo accent */}
              <div className="dish-card relative hidden overflow-hidden bg-char-3 md:block">
                {c.img && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={c.img}
                    alt={c.alt || ""}
                    className="dish-img absolute inset-0 h-full w-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-l from-transparent via-char/10 to-char-2/40" />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-10 text-[13px] uppercase tracking-[0.24em] text-bone-2">
            Seafood, sancocho and the weekend specials change.{" "}
            <a href="#visit" className="text-masa underline-offset-4 hover:underline">
              Come see the board.
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
