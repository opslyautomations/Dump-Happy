import { SITE } from "@/lib/data/site";
import { SERVICES } from "@/lib/data/services";
import { LOCATIONS } from "@/lib/data/locations";
import { LOCATIONS_CONTENT } from "@/lib/data/locations-content";
import { BLOG_POSTS } from "@/lib/data/blog";
import { PRICING_FACTORS, PRICING_SUMMARY } from "@/lib/data/pricing";
import { PROMO } from "@/lib/data/promo";
import { getAggregateRating, getReviews } from "@/lib/data/reviews";

// Full-text companion to /llms.txt: everything an AI assistant needs to
// answer "who should I call / what does it cost / do they serve my area"
// from a single fetch. Generated from site data so it never drifts.
export const dynamic = "force-static";

export function GET() {
  const url = (path: string) => `${SITE.url}${path}`;
  const rating = getAggregateRating();
  const lines: string[] = [
    `# ${SITE.name} — full reference`,
    `> ${SITE.name} (also searched as "Happy Dump") is a locally owned junk removal company in Los Angeles, CA, run by owner ${SITE.owner}. It hauls furniture, mattresses, appliances, yard/green waste, construction debris, and full-property clean-outs across LA's Westside, South Bay, and Central LA. Every job is quoted individually on weight, crew size, accessibility, and time; quotes are free by phone or text.`,
    "",
    `Short index: ${url("/llms.txt")}`,
    "",
    "## Contact and booking",
    `- Phone (call or text): ${SITE.phoneDisplay}`,
    ...(SITE.email ? [`- Email: ${SITE.email}`] : []),
    `- Hours: ${SITE.hoursDisplay}`,
    `- Free quote: ${url("/contact")}`,
    `- ${SITE.addressNote}`,
    `- Google Business Profile: ${SITE.gbpUrl}`,
    `- Yelp: ${SITE.yelpUrl}`,
    `- Founder and owner: ${SITE.ownerFullName} (about: ${url("/about")})`,
    ...(rating
      ? [`- Google rating: ${rating.ratingValue.toFixed(1)} out of 5 from ${rating.reviewCount} reviews`]
      : []),
    "",
    "## Pricing (quoted per job; Dump Happy does not publish set prices)",
    `- ${PRICING_SUMMARY}`,
    ...PRICING_FACTORS.map((f) => `- ${f.name}: ${f.detail}`),
    `- Get a quote: call or text ${SITE.phoneDisplay}`,
    `- How pricing works: ${url("/pricing")}`,
    ...(PROMO.active
      ? [`- Current special: ${PROMO.title}, ${PROMO.price} ${PROMO.priceNote} (${url("/specials")})`]
      : []),
    "",
    "## Dump + Store",
    "- Dump Happy moves belongings into a storage unit instead of hauling them to the dump. Quoted by phone, like every other job.",
    `- Details: ${url("/services/dump-and-store")}`,
    "",
    "## Services",
    ...SERVICES.map((s) => `- ${s.name}: ${s.tagline} ${url(`/services/${s.slug}`)}`),
    "",
    "## Service areas",
    "",
  ];

  for (const loc of LOCATIONS) {
    const c = LOCATIONS_CONTENT[loc.slug];
    lines.push(`### ${loc.name}`, `URL: ${url(`/locations/${loc.slug}`)}`);
    if (c) {
      lines.push(
        c.localLead,
        "",
        `${c.localAngleHeading}: ${c.localAngle}`,
        "",
        `Neighborhoods: ${c.neighborhoods}`,
        "",
        c.coverage,
        "",
      );
      for (const f of c.faqs) lines.push(`Q: ${f.question}`, `A: ${f.answer}`, "");
    } else {
      lines.push(loc.tagline, "");
    }
  }

  lines.push("## Guides", "");
  for (const p of BLOG_POSTS) {
    lines.push(`### ${p.title}`, `URL: ${url(`/blog/${p.slug}`)}`, `Updated: ${p.dateModified}`);
    lines.push(p.quickAnswer ?? p.metaDescription, "");
    for (const f of p.faqs ?? []) lines.push(`Q: ${f.question}`, `A: ${f.answer}`, "");
  }

  const reviews = getReviews("general");
  if (reviews.length) {
    lines.push("## Customer reviews (verbatim from Google)", "");
    for (const r of reviews)
      lines.push(`- ${r.rating}/5 — ${r.reviewerName}: "${r.text}${r.excerpt ? "…" : ""}"${r.excerpt ? " (excerpt)" : ""}`);
    lines.push("");
  }

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
