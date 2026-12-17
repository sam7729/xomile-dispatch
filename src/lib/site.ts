// Business details that are the same in every language.
// Page text lives in src/i18n/dictionaries/{en,uz,ru}.ts.

export const site = {
  name: "Xomile Dispatch",
  legalName: "Xomile Dispatch LLC",
  url: "https://xomile.com",
  email: "dispatch@xomile.com",
  phone: { display: "(480) 689-7471", tel: "+14806897471" },
  address: {
    // Mailing address only (no walk-ins).
    street: "15505 N Scottsdale Rd, Suite 180",
    city: "Scottsdale",
    region: "AZ",
    postalCode: "85254",
    country: "US",
  },
  hours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "07:00",
    closes: "19:00",
  },
  price: { amount: 250, display: "$250" },
  languages: ["English", "Uzbek", "Russian"],
};

export const sectionIds = ["services", "how-it-works", "equipment", "pricing", "requirements", "faq", "contact"] as const;
export type SectionId = (typeof sectionIds)[number];

/** A photo file. Alt text is translated, so it lives in the dictionaries under the same key. */
export type Photo = { src: string; /** CSS object-position, to keep the subject in frame when cropped */ position?: string };

// Site photos live in public/photos/. Set a slot to null to show the branded placeholder.
export const photos: Record<"hero" | "driver" | "office", Photo | null> = {
  hero: { src: "/photos/hero-desert-highway.jpg" },
  driver: { src: "/photos/driver-dog.jpg", position: "30% 50%" },
  office: { src: "/photos/office.jpg" },
};

export const equipmentKeys = ["dryVan", "reefer", "flatbed", "stepDeck", "powerOnly", "boxTruck"] as const;
export type EquipmentKey = (typeof equipmentKeys)[number];

/** Equipment names stay in English in every language: it's what drivers and brokers use. */
export const equipmentNames: Record<EquipmentKey, string> = {
  dryVan: "Dry van",
  reefer: "Reefer",
  flatbed: "Flatbed",
  stepDeck: "Step deck",
  powerOnly: "Power only",
  boxTruck: "Box truck",
};

export const equipmentPhotos: Record<EquipmentKey, Photo | null> = {
  dryVan: { src: "/photos/dry-van.jpg" },
  reefer: { src: "/photos/reefer.jpg" },
  flatbed: { src: "/photos/flatbed.jpg" },
  stepDeck: { src: "/photos/step-deck.jpg" },
  powerOnly: { src: "/photos/power-only.jpg" },
  boxTruck: { src: "/photos/box-truck.jpg" },
};
