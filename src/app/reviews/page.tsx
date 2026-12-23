import type { Metadata } from "next";
import { SITE } from "@/lib/data/site";
import { getAggregateRating } from "@/lib/data/reviews";
import { buildMetadata, breadcrumbJsonLd, localBusinessJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ReviewSlot } from "@/components/ReviewSlot";
import { YelpLink } from "@/components/YelpLink";
import { CTABand } from "@/components/CTABand";
import { Reveal } from "@/components/Reveal";
import { PageIntro } from "@/components/page-sections/PageIntro";

export const metadata: Metadata = buildMetadata({
  title: "Reviews | Dump Happy Junk Removal",
  description:
    "Read real Google reviews from Dump Happy customers across Los Angeles — honest pricing, on-time service, and respectful junk removal crews.",
  path: "/reviews",
});

export default function ReviewsPage() {
  const aggregateRating = getAggregateRating();

  return (
    <>
      <JsonLd
        data={[
          localBusinessJsonLd({ aggregateRating }),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Reviews", path: "/reviews" },
          ]),
        ]}
      />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Reviews", path: "/reviews" }]} />

      <PageIntro eyebrow="Reviews" title="What Los Angeles Customers Say About Dump Happy">
        <p>
          Every review below comes straight from our{" "}
          <a href={SITE.gbpUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-orange-light hover:underline">
            Google Business Profile
          </a>
          . We don&apos;t write or edit them — just proud to share what our
          customers have to say. You can also read and leave reviews for us on
          Yelp.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold">
          <a
            href={SITE.gbpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center text-brand-orange-light underline-offset-4 hover:underline"
          >
            See all reviews on Google
          </a>
          <YelpLink className="text-white" label="Dump Happy on Yelp" />
        </div>
      </PageIntro>

      <section className="bg-brand-cream">
        <Reveal className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <ReviewSlot contextKey="general" label="Dump Happy" />
        </Reveal>
      </section>

      <CTABand />
    </>
  );
}
