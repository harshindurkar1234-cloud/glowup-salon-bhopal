export const categories = [
  { id: "cuts", label: "Haircuts", photo: "/glowup-haircut.jpg", note: "From a fringe refresh to a new shape, choose a cut that works with your hair and how you wear it." },
  { id: "hair-care", label: "Styling & care", photo: "/glowup-styling.jpg", note: "Book a polished finish, bring back moisture or refresh your colour." },
  { id: "skin", label: "Face & brows", photo: "/glowup-facial.jpg", note: "Make time for a facial, a quick clean-up or a precise brow shape." },
  { id: "hands", label: "Nails & waxing", photo: "/glowup-nails.jpg", note: "Choose nail care, a fresh coat of colour or a waxing appointment." },
] as const;

export type Category = (typeof categories)[number]["id"];

type Service = {
  id: string;
  category: Category;
  name: string;
  description: string;
  price: number;
  minutes: number;
};

export const services: readonly Service[] = [
  { id: "signature-cut", category: "cuts", name: "Signature haircut", description: "A cut tailored to your texture and routine, with a wash and finish.", price: 699, minutes: 60 },
  { id: "long-layers", category: "cuts", name: "Long layers", description: "Graduated layers and soft ends for movement while keeping length.", price: 899, minutes: 60 },
  { id: "bob-lob", category: "cuts", name: "Bob or lob", description: "A clean shape cut at jaw or collarbone length.", price: 849, minutes: 60 },
  { id: "short-cut", category: "cuts", name: "Men’s or short haircut", description: "A clipper or scissor cut shaped around your natural growth pattern.", price: 399, minutes: 30 },
  { id: "fringe-trim", category: "cuts", name: "Fringe trim", description: "A quick reshape for curtain, side-swept or blunt bangs.", price: 249, minutes: 15 },
  { id: "blowout", category: "hair-care", name: "Wash & blowout", description: "A cleanse and blow-dry finished smooth or with loose movement.", price: 599, minutes: 45 },
  { id: "hair-spa", category: "hair-care", name: "Moisture hair spa", description: "A scalp massage and conditioning treatment for dry lengths.", price: 999, minutes: 60 },
  { id: "root-touch-up", category: "hair-care", name: "Root colour touch-up", description: "Single-tone colour applied to visible regrowth.", price: 1499, minutes: 90 },
  { id: "global-colour", category: "hair-care", name: "Single-process global colour", description: "One all-over shade on short or medium hair, excluding lightening.", price: 2499, minutes: 120 },
  { id: "deep-repair", category: "hair-care", name: "Deep conditioning ritual", description: "An intensive mask, rinse and styling finish.", price: 1299, minutes: 75 },
  { id: "clean-up", category: "skin", name: "Express face clean-up", description: "A gentle cleanse, exfoliation and hydration.", price: 599, minutes: 30 },
  { id: "glow-facial", category: "skin", name: "Glow facial", description: "A cleanse, massage and hydrating mask suited to your skin.", price: 1199, minutes: 60 },
  { id: "brow-threading", category: "skin", name: "Eyebrow threading", description: "A precise tidy and shape that follows your natural arches.", price: 99, minutes: 15 },
  { id: "upper-lip", category: "skin", name: "Upper lip threading", description: "Threading for the upper lip area.", price: 79, minutes: 15 },
  { id: "full-face", category: "skin", name: "Full face threading", description: "Threading for brows, upper lip, chin and sides.", price: 299, minutes: 30 },
  { id: "manicure", category: "hands", name: "Classic manicure", description: "Nail shaping, cuticle care, hand massage and polish.", price: 499, minutes: 45 },
  { id: "pedicure", category: "hands", name: "Classic pedicure", description: "A foot soak, exfoliation, nail care and polish.", price: 799, minutes: 60 },
  { id: "gel", category: "hands", name: "Gel polish manicure", description: "Nail prep and fresh gel colour on natural nails.", price: 999, minutes: 60 },
  { id: "arm-wax", category: "hands", name: "Full arm waxing", description: "Waxing from the upper arms to the wrists.", price: 449, minutes: 30 },
  { id: "leg-wax", category: "hands", name: "Full leg waxing", description: "Waxing from the thighs to the ankles.", price: 649, minutes: 45 },
];

export function getService(id: string) {
  return services.find((service) => service.id === id);
}

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function priceLabel(amount: number) {
  return rupees.format(amount);
}
