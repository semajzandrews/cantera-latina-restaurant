"use client";
import Reveal from "./Reveal";
import { IMG } from "../site";

export default function DayNight() {
  return (
    <section id="daynight" className="relative border-t border-rule bg-char-2 stone-grain">
      <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-9 md:py-32">
        <Reveal className="flex items-center gap-4">
          <span className="idx text-[13px] tracking-[0.3em]">03</span>
          <span className="eyebrow">From first light to last call</span>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="mt-7 max-w-[16ch] font-display text-[clamp(2.2rem,6vw,4.8rem)] font-semibold leading-[0.94] tracking-[-0.02em] text-bone">
            One room, two moods.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 md:gap-6">
          {/* Morning */}
          <Reveal className="group relative aspect-[4/5] overflow-hidden border border-rule md:aspect-[5/6]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={IMG.street}
              alt="Morning market color, the breakfast crowd at Cantera Latina"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-char via-char/35 to-char/15" />
            <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
              <p className="eyebrow text-masa">5:30 AM</p>
              <h3 className="mt-3 font-display text-[2rem] font-semibold leading-none text-bone md:text-[2.6rem]">
                The morning
              </h3>
              <p className="mt-3 max-w-[40ch] text-[14px] leading-relaxed text-bone-2">
                Cafe con leche, calentado, the regulars who come before work. The
                quiet half of the day, when the comal is already hot.
              </p>
            </div>
          </Reveal>

          {/* Night */}
          <Reveal delay={120} className="group relative aspect-[4/5] overflow-hidden border border-rule md:aspect-[5/6]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={IMG.mariscos}
              alt="A loaded seafood plate on a Friday night at Cantera Latina"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.1s] ease-out group-hover:scale-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-char via-char/45 to-char/20" />
            <div className="absolute inset-x-0 bottom-0 p-7 md:p-9">
              <p className="eyebrow">10:00 PM, Friday</p>
              <h3 className="mt-3 font-display text-[2rem] font-semibold leading-none text-bone md:text-[2.6rem]">
                The night
              </h3>
              <p className="mt-3 max-w-[40ch] text-[14px] leading-relaxed text-bone-2">
                Full plates, full tables, mariscos coming out two at a time. The loud
                half, the last call, the reason people drive in.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
