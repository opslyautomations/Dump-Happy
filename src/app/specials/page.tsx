import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Section } from "@/components/page-sections/Section";
import { PageIntro } from "@/components/page-sections/PageIntro";
import { Reveal } from "@/components/Reveal";
import { ProcessSteps } from "@/components/page-sections/ProcessSteps";
import { Callout } from "@/components/Callout";
import { CTABand } from "@/components/CTABand";
import { PROMO } from "@/lib/data/promo";
import { SITE } from "@/lib/data/site";

// Offers here come from Jason and live in src/lib/data/promo.ts — do not invent
// specials, discounts, expiry dates, or terms. When PROMO.active is false this
// page falls back to the "nothing running right now" state below.
export const metadata: Metadata = buildMetadata({
  title: PROMO.active
    ? `${PROMO.title} in Los Angeles: ${PROMO.price} Special | Dump Happy`
    : "Junk Removal Specials in Los Angeles | Dump Happy",
  description: PROMO.active
    ? `${PROMO.title} in Los Angeles for ${PROMO.price}. ${PROMO.pitch} Call or text ${SITE.phoneDisplay}.`
    : "Current junk removal specials and offers from Dump Happy in Los Angeles.",
  path: "/specials",
  // Nothing worth indexing when no offer is running.
  noindex: !PROMO.active,
});

const breadcrumbItems = [
  { name: "Home", path: "/" },
  { name: "Specials", path: "/specials" },
];

function NoActiveSpecials() {
  return (
    <PageIntro eyebrow="Specials" title="Specials">
      <p>
        We don&apos;t have any active specials to share just yet — check back
        soon, or call us directly for the best current price on your job.
      </p>
    </PageIntro>
  );
}

function TreeMark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 80" className={className}>
      <path d="M32 2 8 34h12L4 56h18L0 78h64L42 56h18L44 34h12z" fill="currentColor" />
    </svg>
  );
}

function OfferCard() {
  return (
    <div className="overflow-hidden rounded-3xl border border-black/5 bg-white shadow-2xl shadow-black/10">
      <div className="grain relative overflow-hidden bg-[#1f5135] px-6 py-10 text-center sm:px-10">
        <TreeMark className="pointer-events-none absolute -left-4 bottom-0 h-40 w-auto text-white/10" />
        <TreeMark className="pointer-events-none absolute right-2 bottom-0 h-24 w-auto text-white/10" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-brand-orange/30 blur-3xl" />
        <p className="relative z-[2] text-xs font-semibold uppercase tracking-[0.2em] text-white/85">
          {PROMO.eyebrow}
        </p>
        <h2 className="relative z-[2] mt-3 text-3xl font-extrabold leading-[1.05] text-white sm:text-4xl">
          {PROMO.title}
        </h2>
        <p className="relative z-[2] mt-3 text-lg font-bold text-white">Out of your house, gone for good</p>
      </div>

      <div className="px-6 py-10 text-center sm:px-10">
        <div className="flex items-baseline justify-center gap-3">
          <span className="font-display text-7xl font-extrabold tracking-tight text-brand-ink">{PROMO.price}</span>
          <span className="text-base font-semibold text-brand-slate">{PROMO.priceNote}</span>
        </div>

        <p className="mx-auto mt-6 max-w-xl leading-relaxed text-brand-charcoal">
          {PROMO.pitch} No sawing it into pieces, no dragging it to the curb, no
          waiting for a drop-off day, and no needles all over your car.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href={`tel:${SITE.phoneRaw}`}
            data-magnetic
            className="inline-flex min-h-14 items-center justify-center rounded-full bg-brand-orange px-8 text-base font-semibold text-white shadow-xl shadow-brand-orange/30 transition-colors hover:bg-brand-orange-dark"
          >
            Call {SITE.phoneDisplay}
          </a>
          <Link
            href={PROMO.learnMorePath}
            className="inline-flex min-h-14 items-center justify-center rounded-full border border-black/10 bg-white px-8 text-base font-semibold text-brand-ink transition hover:bg-brand-ink hover:text-white"
          >
            {PROMO.learnMoreLabel}
          </Link>
        </div>

        <p className="mt-6 text-xs text-brand-slate">{PROMO.finePrint}</p>
      </div>
    </div>
  );
}

export default function SpecialsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(breadcrumbItems)} />
      <Breadcrumbs items={breadcrumbItems} />

      {!PROMO.active ? (
        <NoActiveSpecials />
      ) : (
        <>
          <PageIntro eyebrow="Specials" title={`${PROMO.title} in Los Angeles`}>
            <p>
              The holidays are over and the tree is still standing in the living
              room, dropping needles. Call or text us and we&apos;ll take it off
              your hands for a flat {PROMO.price}.
            </p>
          </PageIntro>

          <section className="bg-brand-cream">
            <Reveal variant="scale" className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
              <OfferCard />
            </Reveal>
          </section>

          <ProcessSteps
            heading="How It Works"
            steps={[
              {
                title: `Call or text ${SITE.phoneDisplay}`,
                body: "Tell us where you are in LA, what floor the tree is on, and a good time. We'll lock in your pickup.",
              },
              {
                title: "Take off the lights and ornaments",
                body: "Strip the decorations and leave the tree where it stands. You don't need to cut it up or move it.",
              },
              {
                title: "We carry it out and haul it off",
                body: `We carry it out, clean up the needles we drop on the way, and take it to green waste recycling. ${PROMO.price}, done.`,
              },
            ]}
          />

          <Section>
            <Callout title="A dry tree is a fire hazard" variant="warning">
              A dried-out Christmas tree catches fast and burns hot. In federal
              fire tests, a dry tree was fully in flames within seconds, while a
              well-watered tree wouldn&apos;t stay lit. If your tree is shedding
              needles and the water stand is dry, it&apos;s time for it to go.{" "}
              <Link href={PROMO.learnMorePath} className="font-semibold text-brand-orange-light underline">
                Read more about Christmas tree fire risk
              </Link>
              .
            </Callout>
          </Section>
        </>
      )}

      <CTABand
        heading="Got more than a tree?"
        subtext="Holiday boxes, packaging, an old couch you replaced? Tell us what's piled up and we'll quote it all in one visit."
      />
    </>
  );
}
