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
import { Hero } from "@/components/page-sections/Hero";
import { Section } from "@/components/page-sections/Section";
import { PillList } from "@/components/page-sections/PillList";
import { QuoteForm } from "@/components/QuoteForm";
import { Callout } from "@/components/Callout";

export const metadata: Metadata = buildMetadata({
  title: "Appliance Removal in Los Angeles | Dump Happy",
  description:
    "Fridge, washer, dryer or water heater? Dump Happy removes appliances in LA with legal refrigerant handling and metal recycling. Free quote — book today.",
  path: "/services/appliance-removal",
});

const breadcrumbItems = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Appliance Removal", path: "/services/appliance-removal" },
];

const intro = `A dead refrigerator is heavier, more awkward, and more regulated than almost anything else in your home. Dump Happy removes fridges, freezers, washers, dryers, water heaters, and AC units across Los Angeles — and, just as important, gets them to facilities that handle them the way state and federal law require. That matters more than people realize: a refrigerant appliance can't legally be thrown out as ordinary trash, and doing it wrong is on the last person in the disposal chain. With us, it's one call, one crew, one legal invoice.`;

const regulationHeading = "Why Appliances Aren't Ordinary Junk (The Part Most Haulers Skip)";

const regulationText = `Refrigerators, freezers, window AC units, and heat pumps contain refrigerant that, under Section 608 of the federal Clean Air Act, must be recovered by a certified technician before the unit is scrapped, crushed, or landfilled. In California, the Air Resources Board (CARB) enforces recovery, and appliance recyclers operate under the state's Certified Appliance Recycler framework through DTSC. Disposal facilities won't accept a refrigerant unit unless the refrigerant has been recovered and the unit is tagged. This is why the old garage fridge is not a "throw it in the truck" item — and why hiring a hauler who routes it correctly protects you.`;

const applianceChips = [
  "Refrigerators & freezers",
  "Washers & dryers",
  "Dishwashers",
  "Stoves, ovens & ranges",
  "Microwaves",
  "Water heaters",
  "Wall & window AC units",
  "Trash compactors",
  "Small kitchen appliances",
  "TVs & monitors (e-waste)",
];

const includedHeading = "What's Included When You Book Appliance Removal";

const includedText = `Disconnection, the carry-out, and legal disposal in one visit. Our crew unhooks what's safe to unhook, moves the appliance out of the kitchen, laundry closet, garage, upstairs, or side yard, and loads it — so you avoid the strain and the floor damage. Refrigerant units go to certified recovery and the metal goes to recyclers. Working units that still have life in them may be donated. Every job is quoted on weight, crew size, access, and time, and you get the price before we start. Call (424) 356-4141 or request a free quote.`;

const howItWorksText = `Photo or walkthrough → free quote based on weight, crew size, access, and time (a fridge on a third floor takes more crew than a washer in the garage) → we disconnect and haul (please have units emptied and defrosted where possible) → refrigerant units routed to certified recovery, metal to recyclers.`;

const faqs: FaqItem[] = [
  {
    question: "Who hauls away old refrigerators?",
    answer:
      "We do. Dump Happy hauls fridges across Los Angeles — working or dead, from the kitchen, garage, or upstairs — and routes them to certified refrigerant recovery and metal recycling. Call or text (424) 356-4141 for a free quote. City pickup means booking ahead, waiting for your collection day, and moving a 250-pound appliance to the curb yourself; stores usually only take one when you buy a new one. We just take it.",
  },
  {
    question: "How do I dispose of an old TV?",
    answer:
      "Book us. TVs are hazardous e-waste in California and can't go in the trash, and a TV left on the curb without a properly booked city pickup is illegal dumping. We unmount it, carry it out, and send it to a certified e-waste recycler. Flat-screens, tube TVs, and broken screens included.",
  },
  {
    question: "Is it legal to just throw away a refrigerator?",
    answer:
      "Not as ordinary trash. Federal law (Clean Air Act Section 608) requires the refrigerant to be recovered by a certified technician before a fridge, freezer, or AC unit is scrapped, and California adds its own enforcement through CARB. Disposal facilities turn away refrigerant units that aren't recovered and tagged. We route them the legal way.",
  },
  {
    question: "Do you take refrigerators and freezers?",
    answer:
      "Yes — including the dead one in the garage. We remove it from wherever it sits, and refrigerant-containing units go to certified recovery before recycling, so you're covered on the compliance side without lifting a finger or making a second call.",
  },
  {
    question: "Do I need to do anything before you arrive?",
    answer:
      "Empty the appliance and, for fridges and freezers, defrost it if you can and wipe out standing water. Unplug it ahead of time. If it's plumbed or hard-wired — a dishwasher, some water heaters — let us know so we bring the right tools to disconnect it safely.",
  },
  {
    question: "Can you take an appliance from upstairs or a tight laundry closet?",
    answer:
      "Yes. We remove appliances from wherever they sit — upstairs units, stacked laundry closets, basements, garages, and side yards. Our crew handles the disconnection, the stairs, and the doorways, and we protect your floors on the way out.",
  },
  {
    question: "Do you remove washers, dryers, and water heaters?",
    answer:
      "Yes — washers, dryers, dishwashers, stoves, water heaters, and AC units. These are heavy and often in tight laundry closets or garages; our crew handles the disconnection and the lift so you avoid the strain and the floor damage.",
  },
  {
    question: "What happens to the appliance after removal?",
    answer:
      "Refrigerant is recovered from cooling units by certified handlers; then steel, copper, and aluminum are sent into the metal-recycling stream — a single fridge holds well over a hundred pounds of recoverable steel. Very little of a properly processed appliance ends up in a landfill.",
  },
  {
    question: "How is appliance removal priced?",
    answer:
      "Every appliance job is quoted on four things: weight, crew size, accessibility (stairs, distance to the truck, parking), and time. Appliances are heavy, so a fridge coming down two flights of stairs needs more crew and time than a washer sitting in a garage. Labor, hauling, recycling, and legal disposal are included. Call or text (424) 356-4141 with a photo for a free quote, and you get the price before we start.",
  },
];

export default function ApplianceRemovalPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: "Appliance Removal",
            description:
              "Legal, refrigerant-compliant removal of fridges, washers, dryers, and other appliances across Los Angeles.",
            path: "/services/appliance-removal",
          }),
          faqPageJsonLd(faqs),
          breadcrumbJsonLd(breadcrumbItems),
        ]}
      />

      <Breadcrumbs items={breadcrumbItems} />

      <Hero
        h1="Appliance Removal in Los Angeles — Hauled Out, Recycled, and Disposed of Legally"
        intro={
          <>
            <p className="text-sm font-bold uppercase tracking-wide text-brand-orange">
              Legal, Compliant Appliance Disposal
            </p>
            <p className="mt-3">{intro}</p>
          </>
        }
        background={{ type: "pattern", tone: "charcoal" }}
        aside={<QuoteForm compact variant="card" defaultService="appliance-removal" />}
      />

      <Section>
        <h2 className="text-2xl font-bold tracking-tight text-brand-ink">{regulationHeading}</h2>
        <p className="mt-4 leading-relaxed text-brand-charcoal">{regulationText}</p>
      </Section>

      <PillList heading="Appliances We Remove" items={applianceChips} bg="offwhite" />

      <Section>
        <Callout title={includedHeading} variant="info">
          {includedText}
        </Callout>
      </Section>

      <Section bg="offwhite">
        <h2 className="text-2xl font-bold tracking-tight text-brand-ink">How It Works</h2>
        <p className="mt-4 leading-relaxed text-brand-charcoal">{howItWorksText}</p>
      </Section>

      <Section>
        <h2 className="text-2xl font-bold tracking-tight text-brand-ink">What Our Customers Say</h2>
        <div className="mt-6">
          <ReviewSlot contextKey="service:appliance-removal" label="Appliance Removal" />
        </div>
      </Section>

      <Section bg="offwhite">
        <p className="leading-relaxed text-brand-charcoal">
          Clearing the whole garage the fridge lives in? See{" "}
          <Link
            href="/services/garage-cleanout"
            className="font-semibold text-brand-orange hover:underline"
          >
            Garage Clean-Out
          </Link>
          . Comparing your options? Read{" "}
          <Link
            href="/blog/who-hauls-away-old-refrigerators"
            className="font-semibold text-brand-orange hover:underline"
          >
            who hauls away old refrigerators
          </Link>{" "}
          and{" "}
          <Link
            href="/blog/how-to-dispose-of-a-tv"
            className="font-semibold text-brand-orange hover:underline"
          >
            how to dispose of a TV
          </Link>
          . Furniture going too?{" "}
          <Link
            href="/services/furniture-removal"
            className="font-semibold text-brand-orange hover:underline"
          >
            Furniture Removal
          </Link>
          .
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

      <Section>
        <h2 className="text-2xl font-bold tracking-tight text-brand-ink">Frequently Asked Questions</h2>
        <div className="mt-6">
          <FAQAccordion faqs={faqs} />
        </div>
        <p className="mt-6 text-sm text-brand-gray">
          Learn more:{" "}
          <a
            href="https://www.epa.gov/section608/stationary-refrigeration-safe-disposal-requirements"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-orange hover:underline"
          >
            EPA Section 608 safe-disposal requirements
          </a>{" "}
          ·{" "}
          <a
            href="https://dtsc.ca.gov/certified-appliance-recycler-car-program/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-orange hover:underline"
          >
            CA DTSC Certified Appliance Recycler program
          </a>
        </p>
      </Section>

      <ServiceGuides serviceSlug="appliance-removal" label="Appliance Removal" />

      <ServicesGrid heading="Explore All Our Services" />

      <CTABand
        heading="Ready to get that appliance out — legally?"
        subtext="Get a free quote today — no hidden fees, no surprises."
      />
    </>
  );
}
