// Active promotion shown in the site-wide popup and on /specials. Supplied by
// Jason — do not invent offers, codes, expiry dates, or terms here. Set
// `active: false` to pull the popup and the /specials page site-wide.
//
// Dec 2026: Christmas tree removal for a flat $65 (replaced the 10%-off
// mattress removal special).
const PRICE = 65;

export const PROMO = {
  active: true,
  eyebrow: "Holiday special",
  title: "Christmas Tree Removal",
  price: `$${PRICE}`,
  priceNote: "flat, per tree",
  // One-sentence pitch used in the popup and page metadata.
  pitch: `We carry your Christmas tree out of the house, clean up the needles we drop, and haul it to green waste recycling for a flat $${PRICE}.`,
  // Where the "learn more" button goes.
  learnMorePath: "/blog/christmas-tree-removal-los-angeles",
  learnMoreLabel: "Why a dry tree shouldn't wait",
  finePrint: "Book by phone or text. Lights and ornaments off before we arrive, please.",
} as const;
