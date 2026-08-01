/**
 * Cantera Latina · single source of truth for the menu.
 *
 * Both the printed ledger (Mesa) and the pickup flow (ComalLedger) read from
 * this file so the two can never drift apart. Prices are exactly the ones the
 * build already publishes. Nothing here is invented.
 */

export type Daypart = "morning" | "kitchen";

export type OrderItem = {
  id: string;
  name: string;
  note: string;
  price: number;
  /** Which services this comes out of. Masa runs all day off the comal. */
  dayparts: Daypart[];
};

export type Course = {
  key: string;
  course: string;
  es: string;
  imgKey: "chocolate" | "arepas" | "paisa";
  alt: string;
  items: OrderItem[];
};

export const COURSES: Course[] = [
  {
    key: "morning",
    course: "Morning",
    es: "Desayuno",
    imgKey: "chocolate",
    alt: "Colombian hot chocolate served at Cantera Latina for breakfast",
    items: [
      { id: "calentado", name: "Cafe con leche & calentado", note: "rice, beans, egg, arepa", price: 9, dayparts: ["morning"] },
      { id: "pericos", name: "Huevos pericos", note: "scrambled eggs, scallion, tomato", price: 8, dayparts: ["morning"] },
      { id: "chocolate", name: "Chocolate santafereño", note: "hot chocolate, queso to melt in", price: 6, dayparts: ["morning"] },
    ],
  },
  {
    key: "masa",
    course: "Hand-pressed",
    es: "Masa",
    imgKey: "arepas",
    alt: "Arepas with avocado at Cantera Latina",
    items: [
      { id: "arepa-huevo", name: "Arepa de huevo", note: "fried, egg-filled, off the comal", price: 5, dayparts: ["morning", "kitchen"] },
      { id: "empanadas", name: "Empanadas (3)", note: "beef or chicken, herb ají", price: 7, dayparts: ["morning", "kitchen"] },
      { id: "arepa-queso", name: "Arepa con queso", note: "griddled corn cake, melted cheese", price: 6, dayparts: ["morning", "kitchen"] },
    ],
  },
  {
    key: "platos",
    course: "The plates",
    es: "Platos fuertes",
    imgKey: "paisa",
    alt: "Bandeja paisa platter at Cantera Latina",
    items: [
      { id: "bandeja", name: "Bandeja paisa", note: "beans, rice, chicharrón, chorizo, egg, plantain", price: 19, dayparts: ["kitchen"] },
      { id: "mariscada", name: "Mariscada", note: "shrimp, mussels, fish, coconut rice", price: 22, dayparts: ["kitchen"] },
      { id: "pernil", name: "Pernil con tostones", note: "slow-roast pork, twice-fried plantain", price: 16, dayparts: ["kitchen"] },
    ],
  },
];

export const ALL_ITEMS: OrderItem[] = COURSES.flatMap((c) => c.items);

export type CartLine = { item: OrderItem; qty: number };

export const NJ_TAX = 0.06625;

export const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD" });

/* ---- the hours, as minutes past midnight, indexed Mon..Sun like SITE.hours ---- */
const OPEN_MIN = 5 * 60 + 30; // 5:30 AM every weekday and Saturday
const SUNDAY_OPEN_MIN = 6 * 60; // 6:00 AM Sunday
/** Mon..Sun close, matching SITE.hours. */
const CLOSE_MIN = [21, 21, 21, 21, 22, 22, 21].map((h) => h * 60);

/** Morning service runs until 11:00 AM, then the kitchen takes the room. */
export const MORNING_ENDS_MIN = 11 * 60;

/** SITE.hours is Mon..Sun; JS getDay() is Sun..Sat. */
const rowIndex = (jsDay: number) => (jsDay === 0 ? 6 : jsDay - 1);

export function openMinutesFor(jsDay: number) {
  return jsDay === 0 ? SUNDAY_OPEN_MIN : OPEN_MIN;
}
export function closeMinutesFor(jsDay: number) {
  return CLOSE_MIN[rowIndex(jsDay)];
}

export function daypartNow(now = new Date()): Daypart {
  const m = now.getHours() * 60 + now.getMinutes();
  return m < MORNING_ENDS_MIN ? "morning" : "kitchen";
}

const label = (mins: number) => {
  const h24 = Math.floor(mins / 60) % 24;
  const m = mins % 60;
  const h = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h}:${String(m).padStart(2, "0")} ${h24 < 12 ? "AM" : "PM"}`;
};

/**
 * Pickup times in 15 minute steps, starting 20 minutes out so the comal has a
 * head start. If the room is closed or the day is nearly done, the slots roll
 * forward to tomorrow's opening.
 */
export function pickupSlots(now = new Date(), count = 8): { value: string; tomorrow: boolean }[] {
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const open = openMinutesFor(day);
  const close = closeMinutesFor(day);

  let start = Math.max(open, mins + 20);
  start = Math.ceil(start / 15) * 15;

  const out: { value: string; tomorrow: boolean }[] = [];
  for (let t = start; t <= close - 15 && out.length < count; t += 15) {
    out.push({ value: label(t), tomorrow: false });
  }
  if (out.length === 0) {
    const nextDay = (day + 1) % 7;
    let t = openMinutesFor(nextDay);
    while (out.length < count) {
      out.push({ value: label(t), tomorrow: true });
      t += 15;
    }
  }
  return out;
}

/** "It is 7:12 AM" style clock line for the ledger header. */
export function clockLabel(now = new Date()) {
  return label(now.getHours() * 60 + now.getMinutes());
}
