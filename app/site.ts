// Verified recon facts — single source of truth for the build.
export const SITE = {
  name: "Cantera Latina",
  full: "Cantera Latina Restaurant",
  phone: "(973) 323-0001",
  phoneHref: "tel:+19733230001",
  address: "350 Main St",
  city: "City of Orange",
  state: "NJ",
  zip: "07050",
  mapsQuery: "Cantera+Latina+Restaurant,+350+Main+St,+City+of+Orange,+NJ+07050",
  hours: [
    { d: "Monday", h: "5:30 AM – 9:00 PM" },
    { d: "Tuesday", h: "5:30 AM – 9:00 PM" },
    { d: "Wednesday", h: "5:30 AM – 9:00 PM" },
    { d: "Thursday", h: "5:30 AM – 9:00 PM" },
    { d: "Friday", h: "5:30 AM – 10:00 PM" },
    { d: "Saturday", h: "5:30 AM – 10:00 PM" },
    { d: "Sunday", h: "6:00 AM – 9:00 PM" },
  ],
};

const px = (id: number, w = 1400) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const IMG = {
  hero: px(7613568, 1800),     // steak tacos on a stone plate
  paisa: px(37024910),         // bandeja paisa platter
  empanadas: px(37025262),     // empanadas w/ herb sauce
  arepas: px(29496090),        // arepas + avocado
  mariscos: px(36921418),      // seafood + plantains
  chocolate: px(37025285),     // colombian hot chocolate (desayuno)
  street: px(29285029),        // fruit stand + colombian flag
  // hearth pillars — Piedra / Masa / Fuego
  piedra: px(29476601, 1100),  // lava-stone molcajete + pestle, dried chiles
  masa: px(36971424, 1100),    // corn tortillas on a comal over open flame
  fuego: px(37297540, 1100),   // plantains caramelizing on the griddle
};
