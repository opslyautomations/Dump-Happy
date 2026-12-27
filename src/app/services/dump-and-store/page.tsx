import type { Metadata } from "next";
import Link from "next/link";
import {
  buildMetadata,
  serviceJsonLd,
  faqPageJsonLd,
  breadcrumbJsonLd,
  type FaqItem,
} from "@/lib/seo";
import { SITE } from "@/lib/data/site";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQAccordion } from "@/components/FAQAccordion";
import { CTABand } from "@/components/CTABand";
import { ServicesGrid } from "@/components/ServicesGrid";
import { ServiceGuides } from "@/components/RelatedContent";
import { QuoteForm } from "@/components/QuoteForm";
import { Hero } from "@/components/page-sections/Hero";
import { Section } from "@/components/page-sections/Section";

const SERVICE_NAME = "Dump + Store";
const PATH = "/services/dump-and-store";

const UNIT_SIZES = ["10×10", "10×15", "10×20", "10×25", "10×29"];

const QUOTE_FACTORS = [
  { name: "Weight", body: "How much you're moving and how heavy it is. A few boxes and a bed frame is a different job from a houseful of furniture." },
  { name: "Crew size", body: "Big or awkward pieces like sofas, dressers, and appliances need more hands to move safely." },
  { name: "Accessibility", body: "Stairs, elevators, long walks to the truck, and parking at both your place and the storage facility." },
  { name: "Time", body: "How long loading, the drive, and setting up your unit take from start to finish." },
];

export const metadata: Metadata = buildMetadata({
  title: "Dump + Store: Move Into a Storage Unit in Los Angeles | Dump Happy",
  description: "Dump Happy loads what you're keeping, moves you into a storage unit, and hauls away the rest. Call or text for a free quote.",
  path: PATH,
});

const faqs: FaqItem[] = [
  {
    question: "What is Dump + Store?",
    answer: `Dump + Store is Dump Happy's move-into-storage service. Our crew loads what you're keeping, hauls it, and moves you into your storage unit. Anything you're not keeping can be hauled away as junk removal.`,
  },
  {
    question: "How much does Dump + Store cost?",
    answer: `Every Dump + Store job is quoted on its own, based on the weight of what you're moving, the crew size it needs, accessibility (stairs, elevators, parking), and time. Storage unit rent is billed monthly on top. Call or text ${SITE.phoneDisplay} for a free quote.`,
  },
  {
    question: "How much are the storage units?",
    answer: `Units come in ${UNIT_SIZES.join(", ")} sizes, rented monthly. Rates change, so we give you the current monthly rate when you call for your quote: ${SITE.phoneDisplay}.`,
  },
  {
    question: "What's included in a Dump + Store job?",
    answer:
      "Loading at your place, transport, and moving your things into the storage unit. You get the price up front, before anything is loaded.",
  },
  {
    question: "Can you haul away junk at the same time?",
    answer: `Yes. That's the \"dump\" in Dump + Store. Anything you don't want to keep gets hauled away as junk removal in the same job, with loading, haul-away, donation or disposal, and cleanup included in one quote.`,
  },
  {
    question: "Which storage unit size do I need?",
    answer: `Tell us what you're storing, or send a few photos, and we'll recommend a unit size and give you a quote before you book. Call or text ${SITE.phoneDisplay}.`,
  },
];

export default function DumpAndStorePage() {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: SERVICE_NAME,
            description: "Dump Happy moves your belongings into a storage unit in Los Angeles and hauls away anything you're not keeping.",
            path: PATH,
          }),
          faqPageJsonLd(faqs),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: SERVICE_NAME, path: PATH },
          ]),
        ]}
      />

      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: SERVICE_NAME, path: PATH },
        ]}
      />

      <Hero
        background={{ type: "pattern", tone: "orange" }}
        h1="Dump + Store: We Move You Into Your Storage Unit"
        intro={
          <p>
            Moving, downsizing, or clearing a house out? Dump Happy loads what you&apos;re keeping
            and moves you into your storage unit.
            Whatever you&apos;re not keeping, we haul away in the same job. Call or text{" "}
            {SITE.phoneDisplay} for a free quote.
          </p>
        }
        aside={<QuoteForm compact variant="accent" defaultService="dump-and-store" />}
      />

      <Section bg="white" maxWidth="6xl">
        <h2 className="text-2xl font-bold tracking-tight text-brand-ink">How Your Quote Is Set</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-brand-charcoal">
          Like every Dump Happy job, Dump + Store is quoted on four things. See{" "}
          <Link href="/pricing" className="text-brand-orange hover:underline">how pricing works</Link>.
        </p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {QUOTE_FACTORS.map((f) => (
            <li key={f.name} className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm">
              <p className="font-display text-lg font-bold text-brand-ink">{f.name}</p>
              <p className="mt-2 text-sm leading-relaxed text-brand-charcoal">{f.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section bg="offwhite" maxWidth="6xl">
        <h2 className="text-2xl font-bold tracking-tight text-brand-ink">Storage Unit Sizes</h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-brand-charcoal">
          Units are rented monthly, separate from the move itself. Rates change, so we give you the
          current monthly rate with your quote.
        </p>
        <ul className="mt-6 flex flex-wrap gap-3">
          {UNIT_SIZES.map((size) => (
            <li
              key={size}
              className="rounded-xl border border-black/10 bg-white px-5 py-3 font-display text-lg font-bold text-brand-ink"
            >
              {size}
            </li>
          ))}
        </ul>
      </Section>

      <Section bg="white">
        <h2 className="text-2xl font-bold tracking-tight text-brand-ink">Keep It, or Dump It</h2>
        <p className="mt-4 leading-relaxed text-brand-charcoal">
          Most moves into storage come with a pile of things that aren&apos;t worth storing. Point
          them out and we haul them away as junk removal in the same job, with loading, haul-away,
          disposal, and cleanup included. Usable pieces go to donation where we
          can. See <Link href="/services/junk-removal" className="text-brand-orange hover:underline">junk removal</Link>{" "}
          and the full <Link href="/pricing" className="text-brand-orange hover:underline">pricing page</Link>.
        </p>
      </Section>

      <Section bg="offwhite">
        <h2 className="text-2xl font-bold tracking-tight text-brand-ink">Frequently Asked Questions</h2>
        <div className="mt-6">
          <FAQAccordion faqs={faqs} />
        </div>
      </Section>

      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-brand-gray">
          <span className="font-semibold text-brand-black">Related services:</span>
          <Link href="/services/junk-removal" className="text-brand-orange hover:underline">
            Junk Removal
          </Link>
          ,{" "}
          <Link href="/services/furniture-removal" className="text-brand-orange hover:underline">
            Furniture Removal
          </Link>
          ,{" "}
          <Link href="/services/estate-cleanout" className="text-brand-orange hover:underline">
            Estate/Property Clean-Out
          </Link>
          ,{" "}
          <Link href="/services/garage-cleanout" className="text-brand-orange hover:underline">
            Garage Clean-Out
          </Link>
        </div>
      </section>

      <ServiceGuides serviceSlug="dump-and-store" label="Dump + Store" />

      <ServicesGrid heading="Explore Our Other Services" />

      <CTABand
        heading="Moving into storage?"
        subtext={`Call or text ${SITE.phoneDisplay} for a free quote.`}
      />
    </>
  );
}
