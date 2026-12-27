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
import { Callout } from "@/components/Callout";
import { Hero } from "@/components/page-sections/Hero";
import { Section } from "@/components/page-sections/Section";
import { ProcessSteps } from "@/components/page-sections/ProcessSteps";
import { PillList } from "@/components/page-sections/PillList";

export const metadata: Metadata = buildMetadata({
  title: "Garage Clean-Out in Los Angeles | Dump Happy",
  description:
    "Reclaim your garage. Dump Happy clears clutter, debris, and old appliances across LA with legal disposal. Free quote.",
  path: "/services/garage-cleanout",
});

const breadcrumbItems = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Garage Clean-Out", path: "/services/garage-cleanout" },
];

const intro = `The garage is where everything without a home ends up: broken furniture, dead appliances, paint cans, boxes you haven't opened since the last move. Dump Happy clears the whole thing in a visit — sorting what's donatable, recycling what we can, setting aside hazardous materials, and hauling the rest — so you get a garage you can actually park in or use. Homeowners, landlords, and property managers across LA book us for turnovers, downsizing, and "we just need it gone."`;

const timelineSteps = [
  {
    title: "Walkthrough & quote.",
    body: "We look at the space, agree on what stays and what goes, and give you a quote.",
  },
  {
    title: "Sort on site.",
    body: "Donatable, recyclable, hazardous, and landfill — separated as we pull, so nothing goes the wrong place.",
  },
  {
    title: "Haul & recycle.",
    body: "The crew clears it to the truck; metals, e-waste, and cardboard head to recyclers, usable goods to donation.",
  },
  {
    title: "Broom-clean finish.",
    body: "You get the floor back, swept, in one visit for most garages.",
  },
];

const includesIntro = `If it's in the garage and you're done with it, it goes:`;
const includesItems = [
  "General clutter and boxes",
  "Old furniture",
  "Dead appliances (the classic garage fridge)",
  "Exercise equipment",
  "Bikes and toys",
  "Shelving",
  "Yard tools",
  "Remodel leftovers",
  "E-waste",
];

const pricingText = `Every garage clean-out is quoted on weight, crew size, access, and time. Garages are usually easy to reach with no stairs, which keeps things simpler; a packed two-car garage full of heavy tools and old appliances takes more crew and time than a light one-corner clear-out. You get the price before we start.`;

const hazardText = `Garages hide a few things that can't go in a junk truck: household hazardous waste like paint, motor oil, solvents, pesticides, pool chemicals, and car batteries. Hazardous materials need to go to a household hazardous waste drop-off; we'll haul everything else. We sort those items out of your load as we work, and everything else — including old TVs, monitors, and other e-waste, which we send to certified recyclers — leaves with us, so the whole job stays legal and nothing gets tossed on a curb.`;

const expectText = `Most single garages are a same-visit job; packed or multi-bay spaces may run longer. You don't need to pre-sort — sorting is what we do — though pulling anything you want to keep aside first speeds things up.`;

const faqs: FaqItem[] = [
  {
    question: "How does a garage clean-out work?",
    answer:
      "We walk the space with you, agree on what goes, and give you a quote. Then we sort as we pull — donation, recycling, hazardous, landfill — clear it to the truck, and leave the floor broom-clean. Most single garages are done in one visit; you don't need to pre-sort anything.",
  },
  {
    question: "How is a garage clean-out priced?",
    answer:
      "Every job is quoted on four things: weight, crew size, accessibility (stairs, distance to the truck, parking), and time. Most garages open straight onto the driveway with no stairs, which helps. A light corner clear-out is quick; a stuffed two-car garage with heavy tools and old appliances needs more crew and time. Labor, hauling, donation, recycling, legal disposal, and sweep-up are included, and you get the price before we start.",
  },
  {
    question: "What can't you take out of my garage?",
    answer:
      "Household hazardous waste — paint, motor oil, solvents, pesticides, pool chemicals, and car batteries. Hazardous materials need to go to a household hazardous waste drop-off; we'll haul everything else, and we set those items aside rather than ever tossing them illegally.",
  },
  {
    question: "Do you take old TVs, computers, and other e-waste?",
    answer:
      "Yes. E-waste can't go in regular trash in California, so we pull it out of your garage with everything else and send it to certified e-waste recyclers. Mention it when you book so it's included in your quote.",
  },
  {
    question: "Do I have to sort everything before you come?",
    answer:
      "No — sorting is the service. Just set aside anything you want to keep so it doesn't get hauled by mistake. Everything else we separate on site into donation, recycling, hazardous, and disposal as we clear it.",
  },
  {
    question: "Can you take the old appliances and furniture in there too?",
    answer:
      "Yes — the garage fridge, a dead washer, broken furniture, shelving, exercise gear, it all goes in the same clear-out. Refrigerant appliances are routed to certified recovery as required by law, so even the fridge is handled correctly.",
  },
  {
    question: "How long does a garage clean-out take?",
    answer:
      "Most single-car and standard two-car garages are a same-visit job. Densely packed spaces, hoarding situations, or multi-bay garages can take longer — we'll give you a realistic time along with the quote at the walkthrough.",
  },
];

export default function GarageCleanoutPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: "Garage Clean-Out",
            description:
              "Full garage clean-outs across Los Angeles with donation-first sorting and legal hazardous-waste routing.",
            path: "/services/garage-cleanout",
          }),
          faqPageJsonLd(faqs),
          breadcrumbJsonLd(breadcrumbItems),
        ]}
      />

      <Breadcrumbs items={breadcrumbItems} />

      <Hero
        h1="Garage Clean-Out in Los Angeles — Park in It Again"
        intro={<p>{intro}</p>}
        background={{ type: "pattern", tone: "orange" }}
        aside={<QuoteForm compact variant="accent" defaultService="garage-cleanout" />}
      />

      <ProcessSteps heading="How a Garage Clean-Out Works" steps={timelineSteps} />

      <PillList
        heading="What a Garage Clean-Out Includes"
        intro={includesIntro}
        items={includesItems}
        bg="white"
      />

      <Section bg="offwhite">
        <h2 className="text-2xl font-bold tracking-tight text-brand-ink">How Pricing Works</h2>
        <p className="mt-4 leading-relaxed text-brand-charcoal">
          {pricingText}{" "}
          <Link href="/pricing" className="font-semibold text-brand-orange hover:underline">
            See how pricing works
          </Link>
          .
        </p>
      </Section>

      <Section bg="white">
        <Callout title="Hazardous waste needs a different route" variant="warning">
          {hazardText}
        </Callout>
      </Section>

      <Section bg="offwhite">
        <h2 className="text-2xl font-bold tracking-tight text-brand-ink">What to Expect</h2>
        <p className="mt-4 leading-relaxed text-brand-charcoal">{expectText}</p>
      </Section>

      <Section bg="white">
        <h2 className="text-2xl font-bold tracking-tight text-brand-ink">What Our Customers Say</h2>
        <div className="mt-6">
          <ReviewSlot contextKey="service:garage-cleanout" label="Garage Clean-Out" />
        </div>
      </Section>

      <Section bg="offwhite">
        <p className="leading-relaxed text-brand-charcoal">
          Old fridge or washer in there? See{" "}
          <Link
            href="/services/appliance-removal"
            className="font-semibold text-brand-orange hover:underline"
          >
            Appliance Removal
          </Link>
          . Just furniture?{" "}
          <Link
            href="/services/furniture-removal"
            className="font-semibold text-brand-orange hover:underline"
          >
            Furniture Removal
          </Link>
          . Whole property?{" "}
          <Link
            href="/services/junk-removal"
            className="font-semibold text-brand-orange hover:underline"
          >
            Junk Removal
          </Link>
          . Keeping some of it? With{" "}
          <Link
            href="/services/dump-and-store"
            className="font-semibold text-brand-orange hover:underline"
          >
            Dump + Store
          </Link>{" "}
          we haul the junk and move the keepers into a storage unit.
        </p>
        <p className="mt-4 leading-relaxed text-brand-charcoal">
          We serve Santa Monica, Culver City, Beverly Hills, and eight other Los Angeles
          communities — see our full list of{" "}
          <Link href="/locations" className="font-semibold text-brand-orange hover:underline">
            service areas
          </Link>
          .
        </p>
      </Section>

      <Section bg="white">
        <h2 className="text-2xl font-bold tracking-tight text-brand-ink">Frequently Asked Questions</h2>
        <div className="mt-6">
          <FAQAccordion faqs={faqs} />
        </div>
      </Section>

      <ServiceGuides serviceSlug="garage-cleanout" label="Garage Clean-Out" />

      <ServicesGrid heading="Explore All Our Services" />

      <CTABand
        heading="Ready to park in your garage again?"
        subtext="Get a free quote today — no hidden fees, no surprises."
      />
    </>
  );
}
