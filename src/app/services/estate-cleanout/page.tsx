import type { Metadata } from "next";
import Link from "next/link";
import {
  buildMetadata,
  serviceJsonLd,
  faqPageJsonLd,
  breadcrumbJsonLd,
  type FaqItem,
} from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQAccordion } from "@/components/FAQAccordion";
import { ReviewSlot } from "@/components/ReviewSlot";
import { CTABand } from "@/components/CTABand";
import { ServicesGrid } from "@/components/ServicesGrid";
import { ServiceGuides } from "@/components/RelatedContent";
import { QuoteForm } from "@/components/QuoteForm";
import { Hero } from "@/components/page-sections/Hero";
import { Section } from "@/components/page-sections/Section";
import { Callout } from "@/components/Callout";

const SERVICE_NAME = "Estate/Property Clean-Out";
const PATH = "/services/estate-cleanout";

export const metadata: Metadata = buildMetadata({
  title: "Estate Clean-Out Services in Los Angeles | Dump Happy",
  description:
    "Compassionate estate clean-outs in Los Angeles — whole homes cleared with care, valuables protected, donation-first. Free, no-pressure quote.",
  path: PATH,
});

const faqs: FaqItem[] = [
  {
    question: "What does an estate clean-out include?",
    answer:
      "The full contents of a home — furniture, appliances, mattresses, clothing, garage and yard items, and years of accumulated belongings — cleared in one coordinated job. We sort for donation, recycling, and disposal as we go and leave the property broom-clean and ready for sale or handoff.",
  },
  {
    question: "What happens if you find valuables or important documents?",
    answer:
      "We hand them to you. Estate jobs regularly turn up cash, jewelry, deeds, and photos, so we work carefully and set aside anything of apparent value or importance rather than deciding for you. You control what's kept, donated, or discarded.",
  },
  {
    question: "Can you work within a probate or escrow deadline?",
    answer:
      "Yes. We regularly coordinate with executors, estate attorneys, and realtors on tight timelines. Tell us your date and we'll schedule the clear-out to hit it, including larger multi-day jobs.",
  },
  {
    question: "Do you donate usable items?",
    answer:
      "Yes — usable furniture, clothing, and household goods go to local charities first, with metals and e-waste to recyclers. Only what can't be reused is disposed of, and we can note donations for your records.",
  },
  {
    question: "How is an estate clean-out priced?",
    answer:
      "Every estate clean-out is quoted on four things: weight, crew size, accessibility (stairs, distance to the truck, parking), and time. A whole house usually means a bigger crew and a longer day, so we do a walkthrough first and give you the price before we start. Labor, hauling, donation drop-offs, recycling, legal disposal, and sweep-up are included, with no hidden fees.",
  },
  {
    question: "Is your crew respectful about the situation?",
    answer:
      "Yes. Many estate jobs follow a loss, and we keep the process low-pressure and discreet — no rushing your decisions, no judgment, careful handling of the home and its contents.",
  },
];

export default function EstateCleanoutPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: SERVICE_NAME,
            description:
              "Compassionate whole-home estate and property clean-outs across Los Angeles, with valuables protected and usable items routed to donation.",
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
        h1={
          <>Estate &amp; Property Clean-Out Services in Los Angeles</>
        }
        intro={
          <>
            Clearing a family home is rarely just a job — it usually comes with a loss, a
            deadline, or both. Dump Happy handles estate and property clean-outs across Los
            Angeles at your pace and on your terms: we empty the whole house, protect anything
            that matters, route usable belongings to donation, and dispose of the rest legally.
            Whether you&apos;re an executor with a probate timeline, a family downsizing a
            parent, or a realtor prepping a listing, we take the physical weight off you.
          </>
        }
        aside={<QuoteForm compact variant="card" defaultService="estate-cleanout" />}
      />

      <Section bg="white">
        <h2 className="text-2xl font-bold tracking-tight text-brand-ink">
          How an Estate Clean-Out Works
        </h2>
        <p className="mt-4 leading-relaxed text-brand-charcoal">
          We start with a walkthrough to agree on what stays, what&apos;s donated, and what goes,
          and to give you a quote. You mark anything to keep — heirlooms, photos,
          documents — and we set it aside before anything moves. Then we clear the property room
          by room, sort for donation and recycling, and leave it broom-clean and ready for sale,
          handoff, or the next chapter.
        </p>
      </Section>

      <Section bg="offwhite">
        <h2 className="text-2xl font-bold tracking-tight text-brand-ink">What We Handle</h2>
        <p className="mt-4 leading-relaxed text-brand-charcoal">
          Whole-home contents — furniture, appliances, mattresses, garage and yard, decades of
          accumulation — in a single coordinated job rather than a dozen separate pickups.
        </p>
      </Section>

      <Section bg="white">
        <Callout title="Protecting What Matters" variant="info">
          Estate jobs turn up things people don&apos;t expect — cash, jewelry, deeds, old photos,
          military records. We work carefully around personal items and hand anything of apparent
          value or importance to you rather than making the call ourselves. Nothing sentimental
          gets tossed on our say-so.
        </Callout>
      </Section>

      <Section bg="offwhite">
        <h2 className="text-2xl font-bold tracking-tight text-brand-ink">Donation First</h2>
        <p className="mt-4 leading-relaxed text-brand-charcoal">
          Usable furniture, clothing, and household goods are routed to local charities so a
          lifetime of belongings does some good instead of filling a landfill; metals and
          e-waste go to recyclers; only the rest is disposed of.
        </p>
      </Section>

      <Section bg="white">
        <h2 className="text-2xl font-bold tracking-tight text-brand-ink">Who We Work With</h2>
        <p className="mt-4 leading-relaxed text-brand-charcoal">
          Executors and estate attorneys on probate timelines, realtors prepping listings, and
          families managing a move to assisted living or an out-of-state relative&apos;s home.
          Tell us the deadline and we&apos;ll build the job around it.
        </p>
      </Section>

      <Section bg="offwhite">
        <h2 className="text-2xl font-bold tracking-tight text-brand-ink">What Our Clients Say</h2>
        <div className="mt-6">
          <ReviewSlot contextKey="service:estate-cleanout" label={SERVICE_NAME} />
        </div>
      </Section>

      <Section bg="white">
        <h2 className="text-2xl font-bold tracking-tight text-brand-ink">Frequently Asked Questions</h2>
        <div className="mt-6">
          <FAQAccordion faqs={faqs} />
        </div>
      </Section>

      <Section bg="white">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-brand-gray">
          <span className="font-semibold text-brand-black">Related services:</span>
          <Link href="/services/furniture-removal" className="text-brand-orange hover:underline">
            Furniture Removal
          </Link>
          ,{" "}
          <Link href="/services/appliance-removal" className="text-brand-orange hover:underline">
            Appliance Removal
          </Link>
          ,{" "}
          <Link href="/services/garage-cleanout" className="text-brand-orange hover:underline">
            Garage Clean-Out
          </Link>
          ,{" "}
          <Link href="/services/dump-and-store" className="text-brand-orange hover:underline">
            Dump + Store
          </Link>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-brand-gray">
          <span className="font-semibold text-brand-black">Serving:</span>
          <Link href="/locations/beverly-hills" className="text-brand-orange hover:underline">
            Beverly Hills
          </Link>
          ,{" "}
          <Link href="/locations/brentwood" className="text-brand-orange hover:underline">
            Brentwood
          </Link>
          , and all{" "}
          <Link href="/locations" className="text-brand-orange hover:underline">
            service areas
          </Link>
          .
        </div>
      </Section>

      <ServiceGuides serviceSlug="estate-cleanout" label="Estate/Property Clean-Out" />

      <ServicesGrid heading="Explore Our Other Services" />

      <CTABand
        heading="Ready to clear an estate or property?"
        subtext="Get a free, no-pressure quote today."
      />
    </>
  );
}
