// Dec 2026: Dump Happy no longer publishes prices. Every job is quoted on
// these four factors; customers call or text for a free quote. Keep this in
// step with /pricing (src/app/pricing/page.tsx).
export const PRICING_FACTORS = [
  { name: "Weight", detail: "how heavy the items or materials are" },
  { name: "Crew size", detail: "how many people the job needs" },
  { name: "Accessibility", detail: "stairs, elevators, distance to the truck, and parking" },
  { name: "Time", detail: "how long the job takes to finish" },
] as const;

export const PRICING_SUMMARY =
  "Every job is quoted individually based on weight, crew size, accessibility (stairs, distance, parking), and time. Quotes are free; call or text to get one, and you'll have your price before loading starts. Loading, hauling, donation, recycling, legal disposal, and a sweep-up are included.";
