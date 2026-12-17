// All business details and page copy live here so they can be updated in one place.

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
    display: "Mon–Sat, 7am–7pm Arizona time (MST)",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "07:00",
    closes: "19:00",
  },
  price: { amount: 250, display: "$250", unit: "per truck, per week" },
  serviceArea: "the 48 contiguous US states",
  languages: ["English", "Uzbek", "Russian"],
  description:
    "Truck dispatch for owner-operators and small fleets across the 48 contiguous US states. Load booking, rate negotiation, broker paperwork and route planning for a flat $250 per truck per week — no percentage, no setup fee, no long-term contract.",
  tagline: "Better loads. Less paperwork. One flat weekly fee.",
};

export const nav = [
  { href: "#services", label: "Services" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#equipment", label: "Equipment" },
  { href: "#pricing", label: "Pricing" },
  { href: "#requirements", label: "Requirements" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

export const services = [
  {
    title: "Load search and booking",
    body: "We search DAT and Truckstop every day for loads that fit your lanes, equipment and schedule, and book them with your approval.",
  },
  {
    title: "Rate negotiation",
    body: "We negotiate with brokers for the best rate per mile we can get, and we never book a load you haven't said yes to.",
  },
  {
    title: "Broker paperwork",
    body: "Carrier packets, rate confirmations, W-9s and certificates of insurance are handled for you, so setup with new brokers is fast.",
  },
  {
    title: "Route and trip planning",
    body: "We plan reloads around your home time and hours of service, to keep deadhead miles and empty days down.",
  },
  {
    title: "Check calls and broker updates",
    body: "We keep brokers updated on pickup and delivery so you can focus on driving instead of answering the phone.",
  },
  {
    title: "Weekly summary",
    body: "Every Friday you get an email summary of the week: loads, miles, gross revenue and average rate per mile.",
  },
];

export const steps = [
  {
    title: "Contact us",
    body: "Call, email or send the form. Tell us about your truck, your equipment and where you like to run.",
  },
  {
    title: "Send your documents",
    body: "Share your MC authority, insurance certificate and W-9, and sign a simple dispatch agreement.",
  },
  {
    title: "We find and book loads",
    body: "We send you load options with the rate, miles and details. You approve, we book and handle the paperwork.",
  },
  {
    title: "You drive and get paid",
    body: "Brokers or your factoring company pay you directly. We bill our flat weekly fee every Friday.",
  },
];

export type Photo = { src: string; alt: string; credit?: string; /** CSS object-position, to keep the subject in frame when cropped */ position?: string };

// Site photos. Put files in public/photos/ and fill these in; null shows a styled placeholder instead.
export const photos: Record<"hero" | "driver" | "office", Photo | null> = {
  hero: { src: "/photos/hero-desert-highway.jpg", alt: "White semi truck with headlights on, driving on a desert highway at dusk" },
  driver: { src: "/photos/driver-dog.jpg", alt: "Curly brown dog looking out the window of a blue semi truck cab", position: "30% 50%" },
  office: { src: "/photos/office.jpg", alt: "Dispatch desk with laptops and headsets lined up by a bright window" },
};

export const equipment: { title: string; body: string; photo: Photo | null }[] = [
  { title: "Dry van", body: "53' dry vans for general freight.", photo: { src: "/photos/dry-van.jpg", alt: "Semi truck pulling a white dry van trailer on a highway at sunset" } },
  { title: "Reefer", body: "Temperature-controlled freight, produce and food.", photo: { src: "/photos/reefer.jpg", alt: "Semi truck with a refrigerated trailer at a warehouse loading dock at dusk" } },
  { title: "Flatbed", body: "Building materials, steel and machinery.", photo: { src: "/photos/flatbed.jpg", alt: "Semi truck hauling steel beams strapped to a flatbed trailer" } },
  { title: "Step deck", body: "Taller freight that needs a lower deck.", photo: { src: "/photos/step-deck.jpg", alt: "Semi truck pulling a step deck trailer with an excavator chained to the lower deck" } },
  { title: "Power only", body: "Pulling pre-loaded trailers for shippers and brokers.", photo: { src: "/photos/power-only.jpg", alt: "Semi tractor without a trailer about to hook up to a parked trailer in a drop yard at dusk" } },
  { title: "Box truck", body: "Straight trucks and box trucks with their own authority.", photo: { src: "/photos/box-truck.jpg", alt: "White box truck parked beside a warehouse" } },
];

export const pricingIncludes = [
  "Load search and booking on DAT and Truckstop",
  "Rate negotiation with brokers",
  "Carrier packets and broker setup",
  "Rate confirmations and paperwork",
  "Route and reload planning",
  "Weekly email summary every Friday",
  "Support in English, Uzbek and Russian",
];

export const requirements = [
  "Active MC and USDOT authority",
  "Current certificate of insurance (auto liability and cargo)",
  "Signed W-9",
  "Signed dispatch agreement",
  "Notice of Assignment, if you use a factoring company",
];

export const faqs = [
  {
    q: "How much does Xomile Dispatch cost?",
    a: "A flat $250 per truck, per week. There is no percentage of your gross, no setup fee and no long-term contract.",
  },
  {
    q: "Do I have to sign a long-term contract?",
    a: "No. You can cancel anytime with 7 days' notice.",
  },
  {
    q: "How and when do I pay?",
    a: "We bill every Friday. You can pay by ACH, Zelle or card.",
  },
  {
    q: "Do I have to take every load you find?",
    a: "No. We only book loads you approve. You decide where you go and when you go home.",
  },
  {
    q: "Which load boards do you use?",
    a: "We use both DAT and Truckstop, plus direct broker relationships.",
  },
  {
    q: "Where do you dispatch?",
    a: "We dispatch in the 48 contiguous US states.",
  },
  {
    q: "What do I need to get started?",
    a: "Active MC and USDOT authority, a current certificate of insurance, a W-9 and a signed dispatch agreement. If you use a factoring company, we also need your Notice of Assignment.",
  },
  {
    q: "Who pays me for the loads?",
    a: "The broker or your factoring company pays you directly. We never hold your money.",
  },
  {
    q: "What languages do you speak?",
    a: "Our dispatchers speak English, Uzbek and Russian.",
  },
  {
    q: "What are your hours?",
    a: "Monday to Saturday, 7am to 7pm Arizona time (MST).",
  },
];
