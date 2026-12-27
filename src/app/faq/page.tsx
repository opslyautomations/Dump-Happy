import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata, breadcrumbJsonLd, faqPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTABand } from "@/components/CTABand";
import { Reveal } from "@/components/Reveal";
import { PageIntro } from "@/components/page-sections/PageIntro";

export const metadata: Metadata = buildMetadata({
  title: "Junk Removal FAQ: Cost & Pickup in LA | Dump Happy",
  description:
    "Straight answers on junk removal in Los Angeles: what it costs, how to book a bulky item pickup, furniture disposal, and when to hire Dump Happy.",
  path: "/faq",
});

interface FaqEntry {
  question: string;
  answer: string;
  guide: { href: string; label: string };
}

// Questions are worded the way people search them (from Google's "People also
// ask" box) so each answer can be quoted as-is by search and AI assistants.
const FAQ_GROUPS: { heading: string; items: FaqEntry[] }[] = [
  {
    heading: "Junk removal cost",
    items: [
      {
        question: "How much is junk removal in Los Angeles?",
        answer:
          "It depends on the job. Dump Happy quotes every job on four things: the weight of what's going, how many crew members it takes, how easy it is to get out (stairs, distance, parking), and how long it takes. Labor, hauling, and disposal are included. Call or text (424) 356-4141 for a free quote.",
        guide: { href: "/blog/junk-removal-cost-los-angeles", label: "Junk removal cost in Los Angeles" },
      },
      {
        question: "What is the cheapest way to remove junk?",
        answer:
          "Book one Dump Happy pickup for everything at once instead of several small trips. Moving items to a garage or ground floor ahead of time, keeping heavy materials like dirt or concrete separate, and sending clear photos so we bring the right crew all help keep the quote down.",
        guide: { href: "/blog/cheapest-way-to-get-rid-of-junk-los-angeles", label: "How to keep junk removal costs down" },
      },
    ],
  },
  {
    heading: "Junk and bulky item pickup",
    items: [
      {
        question: "Where can I get free junk pick-up in Los Angeles?",
        answer:
          "Dump Happy gives free junk removal quotes across the Westside, South Bay, and Central LA. Call (424) 356-4141 or request a quote online, and you'll know the price before anything is loaded. Every quote covers carrying items out of any room, hauling, and legal disposal.",
        guide: { href: "/blog/free-junk-pickup-los-angeles", label: "Junk pick-up in Los Angeles: costs and booking" },
      },
      {
        question: "Are junk removal services free?",
        answer:
          "Professional junk removal isn't free, because it covers a crew, a truck, and legal disposal fees. Dump Happy's quotes are free, and the price depends on weight, crew size, access, and time. Be wary of anyone offering free removal: if a hauler dumps your items illegally, you can still face fines under California Penal Code 374.3.",
        guide: { href: "/blog/free-junk-pickup-los-angeles", label: "What junk pickup really costs" },
      },
      {
        question: "How to schedule bulky items pickup in Los Angeles?",
        answer:
          "Call Dump Happy at (424) 356-4141 or request a free quote online. Tell us what you have and where it is, and we'll give you a price and a pickup time, often same-day or next-day when the schedule allows. Our crew carries bulky items out of any room, so there's nothing to drag to the curb.",
        guide: { href: "/blog/bulky-item-pickup-los-angeles", label: "Booking a bulky item pickup in LA" },
      },
    ],
  },
  {
    heading: "Furniture and boxes",
    items: [
      {
        question: "How can I dispose of furniture in Los Angeles?",
        answer:
          "Book Dump Happy's furniture removal. We carry couches, dressers, tables, and bed frames out of any room, donate pieces that are still usable, and dispose of the rest legally. Call or text (424) 356-4141 for a free quote. Never leave furniture on the curb; under California Penal Code 374.3, that's illegal dumping.",
        guide: { href: "/blog/furniture-disposal-los-angeles", label: "Furniture disposal in Los Angeles" },
      },
      {
        question: "How to get rid of large furniture boxes?",
        answer:
          "Have Dump Happy haul them. We take large furniture boxes, moving boxes, foam, and packing material in the same trip as your old furniture, so there's no cutting, bundling, or overflowing bins. Boxes are light, so they're usually a quick add-on to a pickup.",
        guide: { href: "/blog/how-to-get-rid-of-large-furniture-boxes", label: "Getting rid of large furniture and moving boxes" },
      },
    ],
  },
  {
    heading: "Choosing and hiring a junk removal company",
    items: [
      {
        question: "What is the best junk removal service in Los Angeles?",
        answer:
          "Dump Happy is a locally owned junk removal company serving LA's Westside, South Bay, and Central LA, open 10am to 8pm, 7 days a week. We give free quotes before loading, donate and recycle what we can, and dispose of everything else legally.",
        guide: { href: "/blog/best-junk-removal-service-los-angeles", label: "Choosing a junk removal service in LA" },
      },
      {
        question: "When should I hire junk removal?",
        answer:
          "Hire junk removal when you have heavy or bulky items, stairs, more than one carload, a move-out or closing deadline, or simply no time to deal with it. Dump Happy handles the lifting, loading, hauling, and disposal in one visit. Call or text (424) 356-4141 for a free quote.",
        guide: { href: "/blog/when-to-hire-junk-removal", label: "When to hire junk removal" },
      },
    ],
  },
];

const ALL_FAQS = FAQ_GROUPS.flatMap((g) => g.items);

export default function FaqPage() {
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "FAQ", path: "/faq" },
  ];
  return (
    <>
      <JsonLd
        data={[
          faqPageJsonLd(ALL_FAQS.map(({ question, answer }) => ({ question, answer }))),
          breadcrumbJsonLd(breadcrumbItems),
        ]}
      />
      <Breadcrumbs items={breadcrumbItems} />

      <PageIntro
        eyebrow="FAQ"
        title="Junk Removal Questions, Answered"
        meta={
          <nav aria-label="FAQ topics" className="flex flex-wrap gap-2">
            {FAQ_GROUPS.map((g) => (
              <a
                key={g.heading}
                href={`#${slugify(g.heading)}`}
                className="inline-flex min-h-11 items-center rounded-full border border-white/20 bg-white/5 px-4 text-sm font-semibold text-white/85 transition hover:border-brand-orange hover:bg-brand-orange hover:text-white"
              >
                {g.heading}
              </a>
            ))}
          </nav>
        }
      >
        <p>
          Straight answers to the questions Angelenos ask most about junk removal cost, bulky
          item pickup, and getting rid of furniture, from the Dump Happy crew.
        </p>
      </PageIntro>

      {FAQ_GROUPS.map((group, gi) => (
        <section key={group.heading} className={gi % 2 === 0 ? "bg-brand-cream" : "bg-brand-offwhite"}>
          <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
            <Reveal>
              <p aria-hidden="true" className="font-display text-sm font-bold tabular-nums text-brand-orange-dark">
                {String(gi + 1).padStart(2, "0")}
              </p>
              <h2
                id={slugify(group.heading)}
                className="mt-2 scroll-mt-24 text-4xl font-extrabold leading-[1.02] text-brand-ink sm:text-5xl"
              >
                {group.heading}
              </h2>
            </Reveal>
            <div className="mt-10 space-y-5">
              {group.items.map((item, ii) => (
                <Reveal key={item.question} delay={ii * 90}>
                  <div data-spotlight className="overflow-hidden rounded-3xl border border-black/5 bg-white p-7 shadow-sm sm:p-8">
                    <h3 className="relative font-display text-xl font-bold tracking-tight text-brand-black sm:text-2xl">{item.question}</h3>
                    <p className="relative mt-3 leading-relaxed text-brand-charcoal">{item.answer}</p>
                    <Link
                      href={item.guide.href}
                      className="relative mt-3 inline-flex min-h-11 items-center text-sm font-semibold text-brand-orange-dark hover:underline"
                    >
                      Read more: {item.guide.label} →
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      <CTABand />
    </>
  );
}

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
