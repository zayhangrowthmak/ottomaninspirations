/* All copy + mock data for the Ottoman Inspirations homepage.
   Product imagery is drawn (see ui/icons Grinder); prices & blurbs are
   placeholders modelled on the real Sözen range — swap for live data. */

export type Variant = "coffee" | "pepper" | "blackseed";

export interface Spec {
  label: string;
  value: string;
}

export interface Product {
  handle: string; // PDP slug → /products/<handle>
  name: string;
  tagline: string;
  price: string;
  compareAt?: string; // anchor price for the "save" framing
  amazon: string; // "Buy on Amazon" link per the brief — real product page
  variant: Variant;
  image: string; // main photo (collection card)
  images: string[]; // gallery (first = main)
  rating: number;
  reviews: number;
  badge?: string;
  blurb: string; // one-line value prop for the buy box
  highlights: string[]; // USP bullets
  specs: Spec[];
  description: string;
}

/* Real Sözen products + photography pulled from the Ottoman Inspirations
   Amazon storefront (seller A39JKITKVXF59M). Prices/ASINs are live. */
const coffeeSpecs = (height: string): Spec[] => [
  { label: "Material", value: "Solid hand-turned brass" },
  { label: "Burr", value: "Conical hardened steel" },
  { label: "Grind range", value: "Stepless — espresso to French press" },
  { label: "Height", value: height },
  { label: "Capacity", value: "~30 g of beans" },
  { label: "Origin", value: "Handmade in Istanbul" },
  { label: "Warranty", value: "Lifetime burr guarantee" },
];

export const products: Product[] = [
  {
    handle: "istanbul-coffee-mill-7in",
    name: "Istanbul Coffee Mill — 7″",
    tagline: "Solid-brass body · stepless fine grind",
    price: "$69",
    compareAt: "$89",
    amazon: "https://www.amazon.com/dp/B07DHWG25V",
    variant: "coffee",
    image: "/images/products/coffee-7in.jpg",
    images: [
      "/images/products/coffee-7in.jpg",
      "/images/products/coffee-7in-2.jpg",
      "/images/products/coffee-7in-3.jpg",
      "/images/products/coffee-7in-4.jpg",
    ],
    rating: 4.8,
    reviews: 1247,
    badge: "Best Seller",
    blurb: "The everyday Türk kahvesi grinder — powder-fine in a few turns of the crank.",
    highlights: [
      "Solid, hand-turned brass that lasts generations",
      "Conical steel burr — calibrated for true Turkish-coffee fineness",
      "Stepless adjustment, espresso through French press",
      "Packs down to take the ritual anywhere",
    ],
    specs: coffeeSpecs("7″ (18 cm)"),
    description:
      "On a corner of Eminönü, the Sözen family has turned brass into grinders since 1870. The 7″ Istanbul is our everyday workhorse — sized for the hand, weighted like an heirloom, and set by ear to the exact fineness a proper cup of Turkish coffee demands.",
  },
  {
    handle: "hammered-coffee-mill",
    name: "Hammered Coffee Mill — 7.6″",
    tagline: "Hand-hammered brass · the showpiece",
    price: "$84",
    compareAt: "$109",
    amazon: "https://www.amazon.com/dp/B07HMSKHJY",
    variant: "coffee",
    image: "/images/products/coffee-hammered.jpg",
    images: [
      "/images/products/coffee-hammered.jpg",
      "/images/products/coffee-hammered-2.jpg",
      "/images/products/coffee-hammered-3.jpg",
      "/images/products/coffee-hammered-4.jpg",
    ],
    rating: 4.9,
    reviews: 542,
    blurb: "Every facet hammered by hand — the grinder you leave out on the counter.",
    highlights: [
      "Individually hand-hammered brass — no two alike",
      "Conical steel burr with stepless fine grind",
      "A genuine centrepiece, gift-ready in cloth",
      "Same lifetime burr as the whole range",
    ],
    specs: coffeeSpecs("7.6″ (19 cm)"),
    description:
      "Hours of hammer work give this mill its faceted, light-catching surface — a technique unchanged in the Sözen workshop for five generations. It grinds exactly like our smooth models; it just happens to be the most beautiful thing on your shelf.",
  },
  {
    handle: "bosphorus-pepper-mill",
    name: "Bosphorus Pepper Mill — 5.5″",
    tagline: "Hand-engraved brass · coarse to powder",
    price: "$46",
    amazon: "https://www.amazon.com/dp/B07NLCTY89",
    variant: "pepper",
    image: "/images/products/pepper-brass.jpg",
    images: [
      "/images/products/pepper-brass.jpg",
      "/images/products/pepper-brass-2.jpg",
      "/images/products/pepper-brass-3.jpg",
      "/images/products/pepper-brass-4.jpg",
    ],
    rating: 4.7,
    reviews: 980,
    blurb: "From cracked-coarse to a fragrant dust — and it holds its setting.",
    highlights: [
      "Hand-engraved solid brass body",
      "Hardened steel burr from coarse to powder",
      "Keeps its grind setting, dinner after dinner",
      "Doubles for salt, sumac and dried spice",
    ],
    specs: [
      { label: "Material", value: "Hand-engraved solid brass" },
      { label: "Burr", value: "Conical hardened steel" },
      { label: "Grind range", value: "Cracked-coarse to fine powder" },
      { label: "Height", value: "5.5″ (14 cm)" },
      { label: "Best for", value: "Peppercorns, salt, dry spice" },
      { label: "Origin", value: "Handmade in Istanbul" },
      { label: "Warranty", value: "Lifetime burr guarantee" },
    ],
    description:
      "A table grinder you'll reach for every night. The Bosphorus is turned and engraved by hand, then fitted with a steel burr that takes peppercorns from a rough crack to a fine, aromatic dust — and stays exactly where you set it.",
  },
  {
    handle: "anatolia-black-seed-mill",
    name: "Anatolia Black-Seed Mill",
    tagline: "Stainless burr · nigella & spice",
    price: "$56",
    amazon: "https://www.amazon.com/dp/B07J5S891C",
    variant: "blackseed",
    image: "/images/products/blackseed.jpg",
    images: [
      "/images/products/blackseed.jpg",
      "/images/products/blackseed-2.jpg",
      "/images/products/blackseed-3.jpg",
      "/images/products/blackseed-4.jpg",
    ],
    rating: 4.8,
    reviews: 410,
    badge: "Wellness",
    blurb: "Grind çörek otu fresh — keeping the oil and aroma where they belong.",
    highlights: [
      "Burr tuned for tiny nigella & wellness seeds",
      "Slim, portable brass form",
      "Fresh-grinds to preserve the oils",
      "Also handles flax, cumin and fennel",
    ],
    specs: [
      { label: "Material", value: "Solid brass" },
      { label: "Burr", value: "Stainless steel conical" },
      { label: "Grind range", value: "Fine — built for small seeds" },
      { label: "Height", value: "4.33″ (11 cm)" },
      { label: "Best for", value: "Black seed, flax, cumin, fennel" },
      { label: "Origin", value: "Handmade in Istanbul" },
      { label: "Warranty", value: "Lifetime burr guarantee" },
    ],
    description:
      "Black seed — çörek otu, nigella — loses its character the moment it's pre-ground. This slim mill is calibrated specifically for small wellness seeds, so you grind only what you need, only when you need it, with the oils and aroma intact.",
  },
  {
    handle: "heritage-wooden-pepper-mill",
    name: "Heritage Wooden Pepper Mill — 5″",
    tagline: "Turned wood · steel burr",
    price: "$57",
    amazon: "https://www.amazon.com/dp/B08B1TL342",
    variant: "pepper",
    image: "/images/products/pepper-wood.jpg",
    images: [
      "/images/products/pepper-wood.jpg",
      "/images/products/pepper-wood-2.jpg",
      "/images/products/pepper-wood-3.jpg",
      "/images/products/pepper-wood-4.jpg",
    ],
    rating: 4.6,
    reviews: 233,
    badge: "New",
    blurb: "Hand-turned wood with the same Sözen steel burr — warm on any table.",
    highlights: [
      "Hand-turned solid wood body",
      "Stainless steel burr, coarse to fine",
      "A softer, warmer look for the table",
      "Lightweight and easy to refill",
    ],
    specs: [
      { label: "Material", value: "Hand-turned wood" },
      { label: "Burr", value: "Stainless steel conical" },
      { label: "Grind range", value: "Coarse to fine" },
      { label: "Height", value: "5″ (13 cm)" },
      { label: "Best for", value: "Pepper, salt, dry spice" },
      { label: "Origin", value: "Handmade in Istanbul" },
      { label: "Warranty", value: "Lifetime burr guarantee" },
    ],
    description:
      "For tables that lean warm rather than metallic. The same precise Sözen steel burr lives inside a hand-turned wooden body — lighter in the hand, softer on the eye, every bit as serious about the grind.",
  },
  {
    handle: "eminonu-tall-coffee-mill",
    name: "Eminönü Tall Coffee Mill — 9″",
    tagline: "Heirloom brass · grand format",
    price: "$69",
    compareAt: "$85",
    amazon: "https://www.amazon.com/dp/B07H5LSJB5",
    variant: "coffee",
    image: "/images/products/coffee-9in.jpg",
    images: [
      "/images/products/coffee-9in.jpg",
      "/images/products/coffee-9in-2.jpg",
      "/images/products/coffee-9in-3.jpg",
      "/images/products/coffee-9in-4.jpg",
    ],
    rating: 4.8,
    reviews: 318,
    blurb: "The grand 9″ format — more leverage, more presence, the same fine grind.",
    highlights: [
      "Tall 9″ brass body with extra crank leverage",
      "Conical steel burr, stepless fine grind",
      "Holds a larger dose for entertaining",
      "A statement piece named for the old market",
    ],
    specs: coffeeSpecs("9″ (23 cm)"),
    description:
      "Named for the Istanbul market where the workshop still stands, the 9″ Eminönü is the grand format — taller for more crank leverage and a larger dose, with the same calibrated burr that defines every Sözen mill.",
  },
];

export function getProduct(handle: string): Product | undefined {
  return products.find((p) => p.handle === handle);
}

export interface Review {
  name: string;
  city: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified: boolean;
}

/* Shared review set shown on every PDP (mockup social proof). */
export const productReviews: Review[] = [
  {
    name: "Leyla A.",
    city: "Brooklyn, NY",
    rating: 5,
    date: "3 weeks ago",
    title: "Finally, the cup my grandmother made",
    body: "The grind is exactly right for Turkish coffee — fine like flour. Built like a tank and beautiful on the counter. I've already ordered a second as a gift.",
    verified: true,
  },
  {
    name: "Daniel R.",
    city: "Austin, TX",
    rating: 5,
    date: "1 month ago",
    title: "You can feel the brass",
    body: "This is the real thing, not a souvenir. The crank is buttery smooth and it holds its setting. Worth every penny over the cheap mills I tried first.",
    verified: true,
  },
  {
    name: "Priya M.",
    city: "Toronto, CA",
    rating: 4,
    date: "1 month ago",
    title: "Smoothest manual grinder I've owned",
    body: "Five generations of know-how is clearly not just marketing — it's in the mechanism. Took a moment to dial in my setting, then perfect every time.",
    verified: true,
  },
];

export interface Faq {
  q: string;
  a: string;
}

export const productFaqs: Faq[] = [
  {
    q: "How fine does it grind for Turkish coffee?",
    a: "Powder-fine — finer than espresso. The stepless burr lets you dial all the way down to the flour-like consistency a proper cezve needs, then back out to coarse for French press.",
  },
  {
    q: "Is it really all solid brass?",
    a: "Yes. The body is hand-turned solid brass (or hand-turned wood on the Heritage model), with a hardened conical steel burr inside. These are made to be passed down, not replaced.",
  },
  {
    q: "How do I clean and maintain it?",
    a: "Brush out the grounds and wipe the body with a dry cloth — never submerge it. The burr is removable for a deeper clean and is covered by our lifetime guarantee.",
  },
  {
    q: "What's shipping and returns like?",
    a: "Free US shipping on orders over $60, dispatched in 1–2 business days. If it's not for you, return it within 30 days for a full refund — no questions asked.",
  },
];

export interface GrindCard {
  variant: Variant;
  origin: string;
  title: string;
  note: string;
}

export const grindGuide: GrindCard[] = [
  {
    variant: "coffee",
    origin: "For the Cezve",
    title: "Turkish Coffee",
    note: "Powder-fine, the way a proper Türk kahvesi demands. One turn of the crank, calibrated for the foam.",
  },
  {
    variant: "pepper",
    origin: "For the Table",
    title: "Black Pepper",
    note: "From cracked-coarse to a fragrant dust. The burr holds its setting, dinner after dinner.",
  },
  {
    variant: "blackseed",
    origin: "For Wellness",
    title: "Black Seed",
    note: "Çörek otu — nigella — ground fresh to keep the oil and aroma exactly where they belong.",
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  city: string;
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "The grind on my Turkish coffee is finally right — like the cup my grandmother made in Izmir. Built like a tank, beautiful on the counter.",
    name: "Leyla A.",
    city: "Brooklyn, NY",
    initials: "LA",
  },
  {
    quote:
      "Bought the pepper mill, came back for the gift set. You can feel the brass. This is the real thing, not a souvenir.",
    name: "Daniel R.",
    city: "Austin, TX",
    initials: "DR",
  },
  {
    quote:
      "Five generations of know-how is not marketing — it's in the crank. Smoothest manual grinder I've owned.",
    name: "Priya M.",
    city: "Toronto, CA",
    initials: "PM",
  },
];

export interface JournalPost {
  date: string;
  read: string;
  title: string;
  excerpt: string;
  badge?: string;
}

export const journal: JournalPost[] = [
  {
    date: "May 17, 2026",
    read: "4 min read",
    title: "The Fortune in the Cup",
    excerpt:
      "Why Turkish coffee is never the last thing you do — from the grind to the grounds read at the bottom of the fincan.",
    badge: "Must Read",
  },
  {
    date: "May 12, 2026",
    read: "3 min read",
    title: "Brass, and Why It Lasts",
    excerpt:
      "A short defence of the manual mill in a world of plastic burrs — and the metal the Sözen family has trusted since 1870.",
  },
  {
    date: "May 6, 2026",
    read: "5 min read",
    title: "One Grind, Five Settings",
    excerpt:
      "Coffee, pepper, salt, nigella, sumac — how a single hand grinder earns its place across the whole kitchen.",
  },
];

export const stats = [
  { value: 120, suffix: "+", label: "Years of family craft" },
  { value: 5, suffix: "", label: "Generations in Istanbul" },
  { value: 50, suffix: "k+", label: "Kitchens served" },
];
