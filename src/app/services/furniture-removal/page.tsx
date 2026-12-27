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

export const metadata: Metadata = buildMetadata({
  title: "Furniture Removal in Los Angeles | Dump Happy",
  description:
    "Couch, sectional, dresser or a whole houseful — Dump Happy hauls furniture from any room in LA. Donation-first. Get a free quote today.",
  path: "/services/furniture-removal",
});

const breadcrumbItems = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "Furniture Removal", path: "/services/furniture-removal" },
];

const intro = `An old sectional doesn't fit in a sedan, and it won't fit down the stairs by yourself either. Dump Happy removes furniture of every size from anywhere in your home or building across Los Angeles — living room, third-floor walk-up, storage unit, curb. We lift it, protect your doorways and floors on the way out, and route it to donation whenever it's still usable. You get the space back without the strained back, the borrowed truck, or the hassle.`;

const furnitureChips = [
  "Couches",
  "Sectionals",
  "Sleeper sofas",
  "Futons",
  "Recliners",
  "Loveseats",
  "Dressers",
  "Desks",
  "Dining sets",
  "Bookcases",
  "Office furniture",
  "Patio furniture",
  "Bed frames",
];

const includedHeading = `What's Included When You Book Furniture Removal`;

const includedText = `Everything from the room to the truck. Our crew carries each piece out of wherever it sits — upstairs bedrooms, back rooms, third-floor walk-ups, garages, storage units — and handles the doorways, the stairs, and any disassembly needed to get it out cleanly. We protect your floors and frames on the way out, load it, and take care of donation, recycling, and disposal. Every job is quoted on weight, crew size, access, and time, and you get the price before we lift anything. Same-day or next-day pickup is often available when the schedule allows.`;

const donationText = `Furniture in good shape gets a second home instead of a landfill. We prioritize donation for clean, working pieces; recycle wood and metal where we can; and dispose of the rest responsibly. Mattresses go a different route — we take them to California mattress recyclers — so mention one when you book and we'll haul it on the same trip.`;

const inHomeCurbsideText = `Point-and-done from any room, or set it at the curb for a quick grab — your call. Either way you get a free quote before we lift. Curbside pickup usually takes less crew and time.`;

const faqs: FaqItem[] = [
  {
    question: "How do I get rid of an old couch?",
    answer:
      "Book Dump Happy. Our crew carries the couch out of any room — upstairs, back bedroom, garage — and hauls it away, with labor, hauling, and disposal included. You never drag it to the curb or wait on a pickup window. Usable couches go to donation and the rest is recycled or disposed of legally.",
  },
  {
    question: "Can't I just have the city pick up my couch?",
    answer:
      "You can, but it's on their terms: you book ahead, wait for your collection day, and haul the couch to the curb yourself. If it isn't booked right, goes out on the wrong day, or gets missed, a couch on the sidewalk can be treated as illegal dumping — fines run up to $10,000 in LA County. We take it straight from your living room to our truck, often same-day or next-day.",
  },
  {
    question: "Can you take furniture from inside my home, not just the curb?",
    answer:
      "Yes. We remove couches, dressers, and tables from upstairs bedrooms, back rooms, basements, and tight hallways. You don't move a thing; the crew handles the lifting, the doorways, and the stairs.",
  },
  {
    question: "How much does it cost to remove a couch in LA?",
    answer:
      "Every job is quoted on four things: weight, crew size, accessibility (stairs, distance to the truck, parking), and time. A loveseat from a ground-floor living room is a quick job; a sleeper sofa down three flights of stairs takes more crew and time. Labor, hauling, donation, and legal disposal are included. Call or text (424) 356-4141 with a photo for a free quote, and you get the price before we lift anything.",
  },
  {
    question: "Do you take sectionals and sleeper sofas?",
    answer:
      "Yes — sectionals, sleeper/hide-a-bed sofas, futons, recliners, and oversized pieces. Heavier convertibles sometimes need to be separated to clear a doorway or stairwell; our crew handles that on site at no drama to you.",
  },
  {
    question: "Will my old furniture be donated?",
    answer:
      "Whenever it's clean and usable, yes — we route serviceable pieces to donation first. Worn, broken, or stained items that can't be donated are recycled where possible and otherwise disposed of responsibly.",
  },
  {
    question: "Can you take my mattress with the bed frame?",
    answer:
      "We'll take the frame as furniture, but the mattress itself follows California's mattress-recycling route, so it's handled on our mattress-removal service. Book them together and we'll haul both in one trip — just mention the mattress when you get your quote.",
  },
  {
    question: "Do you remove furniture from apartments?",
    answer:
      "Yes, including upper floors and buildings without elevators. Let us know the floor and whether there's elevator access when you book so we bring the right crew size and equipment.",
  },
  {
    question: "What if the piece is too big to fit through the door?",
    answer:
      "We disassemble what we reasonably can — legs, cushions, sectional connectors, bed frames — to get it out cleanly. Our goal is to remove it without marking your walls or frames.",
  },
];

export default function FurnitureRemovalPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceJsonLd({
            name: "Furniture Removal",
            description:
              "Couch, sectional, dresser, and whole-house furniture removal from any room across Los Angeles.",
            path: "/services/furniture-removal",
          }),
          faqPageJsonLd(faqs),
          breadcrumbJsonLd(breadcrumbItems),
        ]}
      />

      <Breadcrumbs items={breadcrumbItems} />

      <Hero
        h1="Furniture Removal in Los Angeles — From One Couch to a Whole House"
        intro={<p>{intro}</p>}
        background={{ type: "pattern", tone: "charcoal" }}
        aside={<QuoteForm compact variant="card" defaultService="furniture-removal" />}
      />

      <PillList heading="Furniture We Haul" items={furnitureChips} />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="mt-4 text-sm text-brand-gray">
          Mattresses are handled separately — see{" "}
          <Link
            href="/services/mattress-removal"
            className="font-semibold text-brand-orange hover:underline"
          >
            Mattress Removal
          </Link>
          .
        </p>
      </div>

      <Section bg="offwhite">
        <h2 className="text-2xl font-bold tracking-tight text-brand-ink">{includedHeading}</h2>
        <p className="mt-4 leading-relaxed text-brand-charcoal">{includedText}</p>
      </Section>

      <Section>
        <h2 className="text-2xl font-bold tracking-tight text-brand-ink">Donation First</h2>
        <p className="mt-4 leading-relaxed text-brand-charcoal">{donationText}</p>
      </Section>

      <Section bg="offwhite">
        <h2 className="text-2xl font-bold tracking-tight text-brand-ink">In-Home vs. Curbside</h2>
        <p className="mt-4 leading-relaxed text-brand-charcoal">{inHomeCurbsideText}</p>
      </Section>

      <Section>
        <h2 className="text-2xl font-bold tracking-tight text-brand-ink">What Our Customers Say</h2>
        <div className="mt-6">
          <ReviewSlot contextKey="service:furniture-removal" label="Furniture Removal" />
        </div>
      </Section>

      <Section bg="offwhite">
        <p className="leading-relaxed text-brand-charcoal">
          Weighing your options? Read{" "}
          <Link
            href="/blog/how-to-get-rid-of-a-couch"
            className="font-semibold text-brand-orange hover:underline"
          >
            how to get rid of a couch in Los Angeles
          </Link>{" "}
          or see{" "}
          <Link
            href="/blog/couch-removal-los-angeles"
            className="font-semibold text-brand-orange hover:underline"
          >
            how our couch removal works
          </Link>
          .
        </p>
        <p className="mt-4 leading-relaxed text-brand-charcoal">
          Getting rid of the bed too? See{" "}
          <Link
            href="/services/mattress-removal"
            className="font-semibold text-brand-orange hover:underline"
          >
            Mattress Removal
          </Link>
          . Clearing a whole room or estate?{" "}
          <Link
            href="/services/garage-cleanout"
            className="font-semibold text-brand-orange hover:underline"
          >
            Garage Clean-Out
          </Link>{" "}
          or the full{" "}
          <Link
            href="/services/junk-removal"
            className="font-semibold text-brand-orange hover:underline"
          >
            Junk Removal
          </Link>{" "}
          service. Moving and keeping some of it? With{" "}
          <Link
            href="/services/dump-and-store"
            className="font-semibold text-brand-orange hover:underline"
          >
            Dump + Store
          </Link>{" "}
          we haul what goes and move the rest into your storage unit.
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
        <h2 className="text-2xl font-bold tracking-tight text-brand-ink">
          Frequently Asked Questions
        </h2>
        <div className="mt-6">
          <FAQAccordion faqs={faqs} />
        </div>
      </Section>

      <ServiceGuides serviceSlug="furniture-removal" label="Furniture Removal" />

      <ServicesGrid heading="Explore All Our Services" />

      <CTABand
        heading="Ready to get that furniture out?"
        subtext="Get a free quote today — no hidden fees, no surprises."
      />
    </>
  );
}
