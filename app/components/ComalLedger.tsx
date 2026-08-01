"use client";

/**
 * Cantera Latina · direct pickup ordering, commission free.
 *
 * SPINE (shared with every build): menu -> cart -> details/pickup -> confirm
 *
 * SKIN (unique to Cantera Latina; not MO's side drawer, not L'Hirondelle's
 * bottom sheet, not Garibaldi's image grid, not Dev's expanding rows):
 *   The organizing idea is the CLOCK. This room opens at 5:30 AM and closes at
 *   10, and the site already tells that story as "one room, two moods". So the
 *   order flow is a full-screen stone ledger that knows what hour it is: it
 *   opens on the service that is actually cooking right now, and the dial at
 *   the top swings the whole ledger between the morning comal and the night
 *   kitchen. The confirmation is chiseled into a stone tab lit from below by
 *   the same ember glow as the hero.
 *
 * Prices are the ones the build already publishes. Static export: nothing is
 * charged here, the order is handed to the restaurant.
 */

import { useEffect, useMemo, useState } from "react";
import {
  COURSES,
  NJ_TAX,
  clockLabel,
  daypartNow,
  money,
  pickupSlots,
  type CartLine,
  type Daypart,
  type OrderItem,
} from "../lib/menu";
import { SITE } from "../site";

export const ORDER_EVENT = "cantera:order";
export const openOrder = () => window.dispatchEvent(new Event(ORDER_EVENT));

/**
 * US phone formatting + validation, shared behaviour across every build.
 * Formats to (xxx) xxx-xxxx as the customer types, hard-caps at 10 digits, and
 * exposes a completeness check the submit gate uses. Non-digits are dropped
 * rather than rejected, so a pasted "973-555-0123" still lands correctly.
 */
export function formatPhone(input: string): string {
  const d = input.replace(/\D/g, "").replace(/^1(?=\d{10})/, "").slice(0, 10);
  if (d.length === 0) return "";
  if (d.length <= 3) return `(${d}`;
  if (d.length <= 6) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}
export const isPhoneComplete = (v: string) => v.replace(/\D/g, "").length === 10;

const DIALS: { key: Daypart; label: string; es: string; hint: string }[] = [
  {
    key: "morning",
    label: "The morning",
    es: "Desayuno",
    hint: "The comal is hot from 5:30 AM. Coffee, calentado, arepas.",
  },
  {
    key: "kitchen",
    label: "The kitchen",
    es: "La cocina",
    hint: "Full plates from midday to last call. Masa keeps coming all day.",
  },
];

type Step = "ledger" | "details" | "done";

export default function ComalLedger() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("ledger");
  const [lines, setLines] = useState<CartLine[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [slot, setSlot] = useState("");
  const [dial, setDial] = useState<Daypart>("kitchen");
  const [clock, setClock] = useState("");
  const [slots, setSlots] = useState<{ value: string; tomorrow: boolean }[]>([]);

  /* The clock is read on the client only, after mount, so the server render and
     the first client render agree and no hydration mismatch is possible. */
  useEffect(() => {
    const now = new Date();
    setDial(daypartNow(now));
    setClock(clockLabel(now));
    setSlots(pickupSlots(now));
  }, []);

  useEffect(() => {
    if (!slot && slots.length) setSlot(slots[0].value);
  }, [slots, slot]);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(ORDER_EVENT, onOpen as EventListener);
    return () => window.removeEventListener(ORDER_EVENT, onOpen as EventListener);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const subtotal = lines.reduce((n, l) => n + l.item.price * l.qty, 0);
  const tax = subtotal * NJ_TAX;
  const total = subtotal + tax;
  const count = lines.reduce((n, l) => n + l.qty, 0);

  const visible = useMemo(
    () =>
      COURSES.map((c) => ({
        ...c,
        items: c.items.filter((i) => i.dayparts.includes(dial)),
      })).filter((c) => c.items.length > 0),
    [dial]
  );

  const dialMeta = DIALS.find((d) => d.key === dial)!;

  function bump(item: OrderItem, d: number) {
    setLines((prev) => {
      const i = prev.findIndex((l) => l.item.id === item.id);
      if (i < 0) return d > 0 ? [...prev, { item, qty: 1 }] : prev;
      const q = prev[i].qty + d;
      if (q <= 0) return prev.filter((_, k) => k !== i);
      const next = [...prev];
      next[i] = { ...next[i], qty: q };
      return next;
    });
  }
  const qtyOf = (id: string) => lines.find((l) => l.item.id === id)?.qty ?? 0;

  /* Items in the cart that are not on the dial currently shown, so nothing a
     customer added can quietly disappear when they swing the clock. */
  const offDial = lines.filter((l) => !l.item.dayparts.includes(dial));

  function reset() {
    setLines([]);
    setStep("ledger");
    setName("");
    setPhone("");
    setNotes("");
  }

  const gateBlocked =
    step === "ledger" ? count === 0 : !name.trim() || !isPhoneComplete(phone) || !slot;

  const chosenSlot = slots.find((s) => s.value === slot);

  return (
    <>
      {/* ---------- sticky order pill (desktop) ---------- */}
      <button
        onClick={() => setOpen(true)}
        aria-label="Order ahead for pickup"
        className="fixed bottom-6 right-6 z-[60] hidden items-center gap-3 bg-clay px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-bone shadow-[0_10px_36px_rgba(181,59,43,0.45)] transition-transform hover:-translate-y-[2px] md:inline-flex"
        style={{ opacity: open ? 0 : 1, pointerEvents: open ? "none" : "auto" }}
      >
        Order ahead
        {count > 0 && (
          <span className="grid h-[22px] min-w-[22px] place-items-center bg-char px-1 font-display text-[12px] text-masa">
            {count}
          </span>
        )}
      </button>

      {/* ---------- mobile bottom bar: order first, call beside it ---------- */}
      <div
        className="fixed inset-x-4 bottom-4 z-[60] flex gap-2 md:hidden"
        style={{ opacity: open ? 0 : 1, pointerEvents: open ? "none" : "auto" }}
      >
        <button
          onClick={() => setOpen(true)}
          aria-label="Order ahead for pickup"
          className="flex grow items-center justify-center gap-2.5 bg-clay px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.22em] text-bone shadow-[0_8px_30px_rgba(181,59,43,0.45)]"
        >
          Order ahead
          {count > 0 && (
            <span className="grid h-[22px] min-w-[22px] place-items-center bg-char px-1 font-display text-[12px] text-masa">
              {count}
            </span>
          )}
        </button>
        <a
          href={SITE.phoneHref}
          aria-label={`Call ${SITE.full} at ${SITE.phone}`}
          className="grid w-[56px] shrink-0 place-items-center border border-clay bg-char/90 text-masa backdrop-blur-sm"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z" />
          </svg>
        </a>
      </div>

      {/* ---------- scrim ---------- */}
      <div
        onClick={() => setOpen(false)}
        aria-hidden
        className="fixed inset-0 z-[70] bg-char/80 backdrop-blur-sm transition-opacity duration-300"
        style={{ opacity: open ? 1 : 0, pointerEvents: open ? "auto" : "none" }}
      />

      {/* ---------- the ledger: a full-screen stone takeover ---------- */}
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Order ahead for pickup"
        className="stone-grain fixed inset-0 z-[80] flex flex-col bg-char transition-[opacity,transform] duration-500"
        style={{
          transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)",
          opacity: open ? 1 : 0,
          transform: open ? "none" : "translateY(2.5rem)",
          pointerEvents: open ? "auto" : "none",
        }}
      >
        {/* ember lit from the floor, same glow as the hero */}
        <div aria-hidden className="ember-fallback pointer-events-none absolute inset-x-0 bottom-0 h-1/2 opacity-45" />

        {/* ---------- header ---------- */}
        <header className="relative shrink-0 border-b border-rule px-5 pb-5 pt-5 md:px-9 md:pb-6">
          <div className="mx-auto flex max-w-[900px] items-start justify-between gap-5">
            <div>
              <p className="eyebrow flex items-center gap-3">
                <span className="inline-block h-px w-7 bg-clay" />
                {step === "done" ? "Gracias" : "Para llevar · Pickup"}
              </p>
              <h2 className="mt-4 font-display text-[clamp(1.9rem,6vw,2.9rem)] font-semibold leading-[0.95] tracking-[-0.02em] text-bone">
                {step === "ledger" && "Order ahead."}
                {step === "details" && "Who is picking up?"}
                {step === "done" && "It is on the comal."}
              </h2>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close the order ledger"
              className="grid h-11 w-11 shrink-0 place-items-center border border-rule-2 text-bone transition-colors hover:border-masa hover:text-masa"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* the dial: the clock drives the ledger */}
          {step === "ledger" && (
            <div className="mx-auto mt-7 max-w-[900px]">
              <div className="flex w-full border border-rule">
                {DIALS.map((d) => {
                  const on = dial === d.key;
                  return (
                    <button
                      key={d.key}
                      onClick={() => setDial(d.key)}
                      aria-pressed={on}
                      aria-label={`Show ${d.label} menu`}
                      className={`flex-1 px-4 py-4 text-left transition-colors ${
                        on ? "bg-clay text-bone" : "bg-char-2 text-bone-2 hover:text-masa"
                      }`}
                    >
                      <span className="block font-display text-[1.1rem] font-semibold leading-none md:text-[1.3rem]">
                        {d.label}
                      </span>
                      <span
                        className={`mt-1.5 block text-[10px] font-semibold uppercase tracking-[0.24em] ${
                          on ? "text-bone/75" : "text-clay"
                        }`}
                      >
                        {d.es}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-[12.5px] leading-relaxed text-bone-2">
                {clock && (
                  <span className="text-masa">
                    It is {clock}.{" "}
                  </span>
                )}
                {dialMeta.hint}
              </p>
            </div>
          )}
        </header>

        {/* ---------- body ---------- */}
        <div className="relative grow overflow-y-auto px-5 py-7 md:px-9">
          <div className="mx-auto max-w-[900px]">
            {step === "ledger" && (
              <>
                {visible.map((c) => (
                  <div key={c.key} className="mb-10 last:mb-0">
                    <div className="mb-5 flex items-baseline gap-3">
                      <h3 className="font-display text-[1.5rem] font-semibold leading-none text-bone md:text-[1.8rem]">
                        {c.course}
                      </h3>
                      <span className="font-display text-[0.95rem] font-medium uppercase tracking-[0.16em] text-clay">
                        {c.es}
                      </span>
                    </div>
                    <ul className="border-t border-rule">
                      {c.items.map((item) => {
                        const q = qtyOf(item.id);
                        return (
                          <li
                            key={item.id}
                            className="flex items-center gap-4 border-b border-rule py-4"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex items-end">
                                <p className="font-display text-[1.1rem] font-medium leading-snug text-bone">
                                  {item.name}
                                </p>
                                <span className="leader hidden sm:block" />
                                <span className="hidden font-display text-[1.05rem] font-semibold text-masa sm:block">
                                  {money(item.price)}
                                </span>
                              </div>
                              <p className="mt-0.5 text-[12.5px] leading-snug text-bone-2">
                                {item.note}
                                <span className="font-display text-[13px] text-masa sm:hidden">
                                  {"  ·  "}
                                  {money(item.price)}
                                </span>
                              </p>
                            </div>
                            <div className="flex shrink-0 items-center gap-1.5">
                              {q > 0 && (
                                <>
                                  <button
                                    onClick={() => bump(item, -1)}
                                    aria-label={`One fewer ${item.name}`}
                                    className="grid h-9 w-9 place-items-center border border-rule-2 font-display text-[18px] leading-none text-bone transition-colors hover:border-masa hover:text-masa"
                                  >
                                    &minus;
                                  </button>
                                  <span className="w-6 text-center font-display text-[1rem] tabular-nums text-masa">
                                    {q}
                                  </span>
                                </>
                              )}
                              <button
                                onClick={() => bump(item, 1)}
                                aria-label={`Add ${item.name}`}
                                className="grid h-9 w-9 place-items-center bg-clay font-display text-[18px] leading-none text-bone transition-colors hover:bg-[var(--clay-2)]"
                              >
                                +
                              </button>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}

                {offDial.length > 0 && (
                  <p className="mt-2 border border-rule bg-char-2 px-4 py-3 text-[12.5px] leading-relaxed text-bone-2">
                    Still on your ticket from the other service:{" "}
                    <span className="text-masa">
                      {offDial.map((l) => `${l.qty} × ${l.item.name}`).join(", ")}
                    </span>
                    . Swing the dial back to change it.
                  </p>
                )}

                <p className="mt-8 text-[12px] uppercase tracking-[0.22em] text-bone-2/70">
                  Sancocho and the weekend specials are on the board in the room. Ask
                  when you pick up.
                </p>
              </>
            )}

            {step === "details" && (
              <div className="flex flex-col gap-8">
                <ul className="border-t border-rule">
                  {lines.map((l) => (
                    <li key={l.item.id} className="flex items-end border-b border-rule py-3">
                      <p className="font-display text-[1.05rem] text-bone">
                        <span className="text-clay">{l.qty} ×</span> {l.item.name}
                      </p>
                      <span className="leader" />
                      <span className="font-display text-[1.05rem] font-semibold tabular-nums text-masa">
                        {money(l.item.price * l.qty)}
                      </span>
                    </li>
                  ))}
                </ul>

                <dl className="flex flex-col gap-1.5 text-[14px]">
                  <div className="flex justify-between">
                    <dt className="text-bone-2">Subtotal</dt>
                    <dd className="tabular-nums text-bone">{money(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-bone-2">NJ tax</dt>
                    <dd className="tabular-nums text-bone">{money(tax)}</dd>
                  </div>
                  <div className="clay-rule my-2 w-full opacity-50" />
                  <div className="flex justify-between font-display text-[1.3rem] font-semibold">
                    <dt className="text-bone">Total</dt>
                    <dd className="tabular-nums text-masa">{money(total)}</dd>
                  </div>
                </dl>

                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="flex flex-col gap-2">
                    <span className="eyebrow">Name</span>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      autoComplete="name"
                      className="border border-rule-2 bg-char-2 px-4 py-3.5 text-[15px] text-bone outline-none transition-colors placeholder:text-bone-2/50 focus:border-masa"
                    />
                  </label>
                  <label className="flex flex-col gap-2">
                    <span className="eyebrow">Phone</span>
                    <input
                      value={phone}
                      onChange={(e) => setPhone(formatPhone(e.target.value))}
                      inputMode="tel"
                      autoComplete="tel"
                      maxLength={14}
                      placeholder="(973) 000-0000"
                      className="border border-rule-2 bg-char-2 px-4 py-3.5 text-[15px] tabular-nums text-bone outline-none transition-colors placeholder:text-bone-2/50 focus:border-masa"
                    />
                  </label>
                </div>

                <div>
                  <p className="eyebrow">Pickup time</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {slots.map((s) => {
                      const on = slot === s.value;
                      return (
                        <button
                          key={s.value + String(s.tomorrow)}
                          onClick={() => setSlot(s.value)}
                          aria-pressed={on}
                          className={`px-4 py-2.5 font-display text-[14px] tabular-nums transition-colors ${
                            on
                              ? "bg-clay text-bone"
                              : "border border-rule-2 text-bone-2 hover:border-masa hover:text-masa"
                          }`}
                        >
                          {s.value}
                        </button>
                      );
                    })}
                  </div>
                  {chosenSlot?.tomorrow && (
                    <p className="mt-3 text-[12.5px] text-bone-2">
                      The room is closed for the night. These times are for tomorrow
                      morning.
                    </p>
                  )}
                </div>

                <label className="flex flex-col gap-2">
                  <span className="eyebrow">For the kitchen</span>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    rows={2}
                    placeholder="Beef or chicken empanadas, extra ají, no cilantro"
                    className="resize-none border border-rule-2 bg-char-2 px-4 py-3.5 text-[15px] text-bone outline-none transition-colors placeholder:text-bone-2/50 focus:border-masa"
                  />
                </label>
              </div>
            )}

            {step === "done" && (
              /* the stone tab, chiseled and lit from below */
              <div className="relative mx-auto max-w-[440px] overflow-hidden border border-rule-2 bg-char-2">
                <div aria-hidden className="ember-fallback pointer-events-none absolute inset-x-0 bottom-0 h-2/3 opacity-70" />
                <div className="clay-rule w-full" />
                <div className="relative px-6 py-8 text-center md:px-9">
                  <p className="eyebrow">Gracias, {name.trim().split(" ")[0]}</p>
                  <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.28em] text-bone-2">
                    Ready at
                  </p>
                  <p className="mt-2 font-display text-[3rem] font-semibold leading-none tracking-tight text-masa">
                    {slot}
                  </p>
                  {chosenSlot?.tomorrow && (
                    <p className="mt-2 text-[12px] uppercase tracking-[0.2em] text-bone-2">
                      Tomorrow
                    </p>
                  )}

                  <ul className="mt-8 border-t border-rule text-left">
                    {lines.map((l) => (
                      <li key={l.item.id} className="flex items-end border-b border-rule py-2.5">
                        <span className="font-display text-[0.98rem] text-bone">
                          <span className="text-clay">{l.qty} ×</span> {l.item.name}
                        </span>
                        <span className="leader" />
                        <span className="font-display text-[0.98rem] tabular-nums text-masa">
                          {money(l.item.price * l.qty)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 flex items-baseline justify-between font-display text-[1.25rem] font-semibold">
                    <span className="text-bone">Total</span>
                    <span className="tabular-nums text-masa">{money(total)}</span>
                  </p>

                  {notes.trim() && (
                    <p className="mt-5 text-left text-[12.5px] leading-relaxed text-bone-2">
                      <span className="text-clay">For the kitchen: </span>
                      {notes.trim()}
                    </p>
                  )}

                  <p className="mt-7 text-[13px] leading-relaxed text-bone-2">
                    Pay at the counter when you collect. {SITE.address}, {SITE.city}.
                    If anything is off we will call {phone}.
                  </p>
                  <a
                    href={SITE.phoneHref}
                    className="mt-6 inline-flex items-center gap-2.5 bg-clay px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-bone transition-colors hover:bg-[var(--clay-2)]"
                  >
                    Call the kitchen
                  </a>
                  <button
                    onClick={reset}
                    className="mt-5 block w-full text-[12px] uppercase tracking-[0.22em] text-bone-2 underline-offset-4 hover:text-masa hover:underline"
                  >
                    Start another order
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ---------- footer gate ---------- */}
        {step !== "done" && (
          <footer className="relative shrink-0 border-t border-rule bg-char-2 px-5 py-4 md:px-9">
            <div className="mx-auto flex max-w-[900px] items-center gap-3">
              {step === "details" && (
                <button
                  onClick={() => setStep("ledger")}
                  className="border border-rule-2 px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-bone transition-colors hover:border-masa hover:text-masa"
                >
                  Back
                </button>
              )}
              <button
                disabled={gateBlocked}
                onClick={() => setStep(step === "ledger" ? "details" : "done")}
                className="grow bg-clay px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-bone transition-colors hover:bg-[var(--clay-2)] disabled:cursor-not-allowed disabled:opacity-35"
              >
                {step === "ledger"
                  ? count === 0
                    ? "Add a plate"
                    : `Continue · ${money(total)}`
                  : `Place the order · ${money(total)}`}
              </button>
            </div>
            <p className="mx-auto mt-2.5 max-w-[900px] text-[11px] uppercase tracking-[0.2em] text-bone-2/60">
              Pickup only · pay at the counter · no delivery fees, no commission
            </p>
          </footer>
        )}
      </section>
    </>
  );
}
