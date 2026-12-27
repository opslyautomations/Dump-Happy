import { SITE } from "@/lib/data/site";
import { SERVICES } from "@/lib/data/services";
import { LOCATIONS } from "@/lib/data/locations";
import { BLOG_POSTS } from "@/lib/data/blog";
import { PRICING_FACTORS, PRICING_SUMMARY } from "@/lib/data/pricing";
import { PROMO } from "@/lib/data/promo";

// Generated from site data so AI crawlers always see every service, area, and
// post (with its quotable answer) without a hand-maintained file drifting.
export const dynamic = "force-static";

export function GET() {
  const url = (path: string) => `${SITE.url}${path}`;
  const lines: string[] = [
    `# ${SITE.name}`,
    `> Locally owned junk removal company in Los Angeles (also searched as "Happy Dump"). Mattress removal and pickup, green waste hauling, furniture and appliance removal, and full clean-outs across LA's Westside, South Bay, and Central LA. Free quotes based on weight, crew size, accessibility, and time; legal disposal and recycling; no hidden fees.`,
    "",
    "## Key facts",
    `- Business: ${SITE.name}, a mobile junk removal service (no storefront) based in Los Angeles, CA`,
    `- Phone: ${SITE.phoneDisplay}`,
    ...(SITE.email ? [`- Email: ${SITE.email}`] : []),
    `- Hours: ${SITE.hoursDisplay}`,
    `- Service area: ${SITE.areaServed}`,
    "- Mattresses are routed to California mattress recyclers, not landfill; usable items are donated",
    "- Green waste (branches, trimmings, leaves, sod) goes to organics facilities for compost and mulch",
    `- Founder and owner: ${SITE.ownerFullName}, born and raised in Mid-City Los Angeles`,
    `- Reviews: Google Business Profile (${SITE.gbpUrl}) and Yelp (${SITE.yelpUrl})`,
    `- Website: ${SITE.url}`,
    `- Full-text reference (all local pages, guides, FAQs, reviews): ${url("/llms-full.txt")}`,
    "",
    "## How to book",
    `- Call ${SITE.phoneDisplay} or request a free quote at ${url("/contact")}`,
    "- The crew carries items out of any room, loads, hauls, and handles donation, recycling, and legal disposal in one visit",
    "- Same-day or next-day pickup is often available when the schedule allows",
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
    ...SERVICES.map((s) => `- [${s.name}](${url(`/services/${s.slug}`)}): ${s.tagline}`),
    "",
    "## Service areas",
    ...LOCATIONS.map((l) => `- [${l.name}](${url(`/locations/${l.slug}`)}): ${l.tagline}`),
    "",
    "## Guides",
    ...BLOG_POSTS.map(
      (p) => `- [${p.title}](${url(`/blog/${p.slug}`)}): ${p.quickAnswer ?? p.metaDescription}`
    ),
    "",
    "## Common questions",
    ...BLOG_POSTS.flatMap((p) => p.faqs ?? []).flatMap((f) => [`### ${f.question}`, f.answer, ""]),
    "## Company",
    `- [About](${url("/about")})`,
    `- [Reviews](${url("/reviews")})`,
    `- [FAQ: junk removal cost, free pickup, bulky items](${url("/faq")})`,
    `- [Contact / free quote](${url("/contact")})`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
