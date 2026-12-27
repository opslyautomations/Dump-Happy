import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata, breadcrumbJsonLd, faqPageJsonLd, type FaqItem } from "@/lib/seo";
import { SITE } from "@/lib/data/site";
import { PROMO } from "@/lib/data/promo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTABand } from "@/components/CTABand";
import { FAQAccordion } from "@/components/FAQAccordion";
import { Reveal } from "@/components/Reveal";
import { PageIntro } from "@/components/page-sections/PageIntro";
import { ProcessSteps } from "@/components/page-sections/ProcessSteps";
import { CheckIcon, PhoneIcon } from "@/components/Icons";
import { AccessIcon, CrewIcon, TimeIcon, WeightIcon } from "@/components/pricing/FactorIcons";
import { QuoteBuilder } from "@/components/pricing/QuoteBuilder";

// Dec 2026: Dump Happy moved from fixed load-tier prices to quotes based on
// weight, crew size, accessibility, and time. No dollar figures on this page
// by design: every quote starts with a call or text.

export const metadata: Metadata = buildMetadata({
  title: "How Junk Removal Pricing Works in Los Angeles | Dump Happy",
  description:
    "Dump Happy prices every junk removal job on four things: weight, crew size, accessibility, and time. See how each one moves your quote, then call or text for your price.",
  path: "/pricing",
});

const FACTOR_CARDS = [
  {
    icon: WeightIcon,
    title: "Weight",
    color: "#f26a21",
    body: "Heavy material costs more to lift, haul, and dispose of. A couch and a pile of concrete can take up the same space, but the concrete can weigh ten times as much.",
  },
  {
    icon: CrewIcon,
    title: "Crew",
    color: "#ffb347",
    body: "Bigger and heavier jobs need more people. A single item might take one or two of us; a whole-house clean-out takes a full crew.",
  },
  {
    icon: AccessIcon,
    title: "Accessibility",
    color: "#e2483d",
    body: "Curbside is quick. Stairs, no elevator, long hallways, tight turns, or parking a block away all add work.",
  },
  {
    icon: TimeIcon,
    title: "Time",
    color: "#8fd3c1",
    body: "How long the job takes to finish, from the first item out the door to the final sweep.",
  },
];

const INCLUDED = [
  "Loading by our crew, from any room",
  "Hauling it away in our truck",
  "Donation, recycling, and legal disposal",
  "Sweep-up of the space before we leave",
];

const faqs: FaqItem[] = [
  {
    question: "How does Dump Happy price junk removal?",
    answer:
      "Every job is priced on four things: the weight of what's going, how many crew members it takes, how easy it is to get the items out (stairs, distance, parking), and how long the job takes. Call or text (424) 356-4141 with a description or photos and we'll give you a quote.",
  },
  {
    question: "Why don't you list prices online?",
    answer:
      "Because two jobs that look the same rarely are. A garage of empty boxes and a garage of old tile can fill the same truck, but one weighs far more, takes more people, and costs more to dispose of. Quoting each job on its own details keeps the price fair for you.",
  },
  {
    question: "Is the quote free?",
    answer: "Yes. Quotes are free and there's no obligation. Call or text us, and photos help us quote faster.",
  },
  {
    question: "Will I know the price before you start?",
    answer:
      "Yes. You'll have your quote before we begin loading, so there are no surprises when the job is done.",
  },
  {
    question: "What's included in the price?",
    answer:
      "Loading by our crew from any room, hauling, donation and recycling where possible, legal disposal of everything else, and a sweep-up of the space before we leave.",
  },
  {
    question: "How can I keep the cost down?",
    answer:
      "Group everything into one visit, move items to a garage or ground floor if you can do it safely, keep heavy materials like dirt or concrete separate from lighter junk, and send clear photos so we can plan the right crew.",
  },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Pricing", path: "/pricing" },
          ]),
          faqPageJsonLd(faqs),
        ]}
      />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }]} />

      <PageIntro eyebrow="Pricing" title="How Junk Removal Pricing Works">
        <p>
          Every job is different, so every price is too. Dump Happy quotes each
          job on four things: <strong>weight</strong>, <strong>crew size</strong>,{" "}
          <strong>accessibility</strong>, and <strong>time</strong>. Tell us what
          you&apos;ve got and we&apos;ll give you a free quote before we lift a thing.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={`tel:${SITE.phoneRaw}`}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand-orange px-7 font-semibold !text-white shadow-lg shadow-brand-orange/30 transition-colors hover:bg-brand-orange-dark hover:!no-underline"
          >
            <PhoneIcon size={16} />
            Call {SITE.phoneDisplay}
          </a>
          <a
            href="#how-it-adds-up"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/20 px-7 font-semibold !text-white transition hover:bg-white hover:!text-brand-ink hover:!no-underline"
          >
            See how it adds up
          </a>
        </div>
      </PageIntro>

      {/* ───────── The four factors (visual aid) ───────── */}
      <section className="bg-brand-cream">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange-dark">The formula</p>
            <h2 className="mt-3 text-4xl font-extrabold leading-[1.02] text-brand-ink sm:text-5xl">
              Four things set your price
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-brand-charcoal">
              We used to price by how much of the truck you filled. But space
              doesn&apos;t tell the whole story. A load of old clothes and a load of
              broken tile take the same room in the truck and are completely
              different jobs. So now we look at what actually goes into the work.
            </p>
          </Reveal>

          <Reveal delay={100} className="mt-12">
            <ol className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr_auto_0.9fr]">
              {FACTOR_CARDS.map((f, i) => {
                const Icon = f.icon;
                return (
                  <li key={f.title} className="contents">
                    <div className="flex flex-col rounded-3xl border border-black/5 bg-white p-6 shadow-sm">
                      <span
                        className="flex h-12 w-12 items-center justify-center rounded-2xl text-white"
                        style={{ backgroundColor: f.color }}
                      >
                        <Icon size={24} />
                      </span>
                      <h3 className="mt-4 font-display text-xl font-bold text-brand-black">{f.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-brand-slate">{f.body}</p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="hidden items-center justify-center font-display text-3xl font-extrabold text-brand-orange lg:flex"
                    >
                      {i < FACTOR_CARDS.length - 1 ? "+" : "="}
                    </span>
                  </li>
                );
              })}
              <li className="flex flex-col justify-center rounded-3xl bg-brand-night p-6 text-white shadow-xl sm:col-span-2 lg:col-span-1">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange-light">Result</p>
                <p className="mt-2 font-display text-2xl font-extrabold leading-tight">Your quote</p>
                <p className="mt-2 text-sm text-white/65">Free, and given before we start.</p>
              </li>
            </ol>
          </Reveal>
        </div>
      </section>

      {/* ───────── Interactive ───────── */}
      <section id="how-it-adds-up" className="scroll-mt-24 bg-brand-offwhite">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange-dark">Try it</p>
            <h2 className="mt-3 text-4xl font-extrabold leading-[1.02] text-brand-ink sm:text-5xl">
              See how your job adds up
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-brand-charcoal">
              Move the sliders to match your job and watch how each factor
              changes its size. When you&apos;ve got a feel for it, give us a call
              and we&apos;ll turn it into a real number.
            </p>
          </Reveal>
          <div className="mt-12">
            <QuoteBuilder />
          </div>
        </div>
      </section>

      {/* ───────── Getting a quote ───────── */}
      <ProcessSteps
        heading="How to Get Your Quote"
        steps={[
          {
            title: `Call or text ${SITE.phoneDisplay}`,
            body: "Tell us what's going and where it is. Photos by text help us quote fast and accurately.",
          },
          {
            title: "We size up the job",
            body: "We ask about weight, floors and stairs, parking, and timing, then plan the right crew.",
          },
          {
            title: "You get your price",
            body: "You'll have your quote before we start loading. No surprises when the job is done.",
          },
        ]}
      />

      <section className="bg-brand-cream">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
          <Reveal>
            <h2 className="text-3xl font-extrabold leading-[1.05] text-brand-ink sm:text-4xl">
              Every quote includes
            </h2>
            <ul className="mt-6 space-y-3">
              {INCLUDED.map((item) => (
                <li key={item} className="flex items-start gap-3 text-lg text-brand-charcoal">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-orange text-white">
                    <CheckIcon size={14} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100} className="space-y-5">
            <div className="rounded-3xl border border-black/5 bg-white p-7 shadow-sm">
              <h3 className="font-display text-xl font-bold text-brand-black">Moving into storage?</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-brand-slate">
                <Link href="/services/dump-and-store" className="font-semibold text-brand-orange-dark hover:underline">
                  Dump + Store
                </Link>{" "}
                moves your things into a storage unit instead of the dump. Call and
                we&apos;ll quote the move and help you pick a unit size.
              </p>
            </div>
            {PROMO.active && (
              <div className="rounded-3xl bg-[#1f5135] p-7 text-white shadow-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">{PROMO.eyebrow}</p>
                <h3 className="mt-2 font-display text-xl font-bold">{PROMO.title} Special</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/75">
                  One flat rate to get your tree out of the house while the special runs.{" "}
                  <Link href="/specials" className="font-semibold text-white underline">
                    See the special
                  </Link>
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      <section className="bg-brand-offwhite">
        <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange-dark">FAQ</p>
            <h2 className="mt-3 text-4xl font-extrabold leading-[1.02] text-brand-ink sm:text-5xl">
              Pricing Questions
            </h2>
          </Reveal>
          <Reveal delay={100} className="mt-10">
            <FAQAccordion faqs={faqs} />
          </Reveal>
        </div>
      </section>

      <CTABand
        heading="Ready for your quote?"
        subtext={`Call or text ${SITE.phoneDisplay}. Tell us what's going, send a few photos, and we'll give you a price.`}
      />
    </>
  );
}
