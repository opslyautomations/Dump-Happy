import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ENTITY_IDS,
  buildMetadata,
  breadcrumbJsonLd,
  faqPageJsonLd,
  localBusinessJsonLd,
  type FaqItem,
} from "@/lib/seo";
import { SITE } from "@/lib/data/site";
import { PRICING_TIERS, MATTRESS_PICKUP_PRICE, formatPrice } from "@/lib/data/pricing";
import { ART_STUDIO_PHOTO } from "@/lib/data/gallery";
import { FAQAccordion } from "@/components/FAQAccordion";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTABand } from "@/components/CTABand";
import { Callout } from "@/components/Callout";
import { Reveal } from "@/components/Reveal";
import { ReviewSlot } from "@/components/ReviewSlot";
import { YelpLink } from "@/components/YelpLink";
import { ArrowRightIcon } from "@/components/Icons";
import { PageIntro } from "@/components/page-sections/PageIntro";

// The "Our Vision" and "My Story" sections are Jason Thomas's own words
// (Dec 2026), lightly copy-edited. Keep his voice; don't rewrite them.

export const metadata: Metadata = buildMetadata({
  title: "About Dump Happy | Founder Jason Thomas | LA Junk Removal",
  description:
    "Meet Jason Thomas, the Mid-City Los Angeles native behind Dump Happy: a family legacy in hauling, no-judgment clean-outs, and five-star junk removal across LA.",
  path: "/about",
});

const junkFrom = formatPrice(PRICING_TIERS[0].priceFrom);
const junkTo = formatPrice(PRICING_TIERS[PRICING_TIERS.length - 1].priceFrom);

const faqs: FaqItem[] = [
  {
    question: "Who owns Dump Happy?",
    answer:
      "Dump Happy is owned and run by its founder, Jason Thomas. Jason was born and raised in Mid-City Los Angeles and comes from a family of entrepreneurs, including C&M Metals, the downtown LA scrap metal company his great-grandfather started. He launched Dump Happy in 2026.",
  },
  {
    question: "Is Happy Dump the same company as Dump Happy?",
    answer:
      "Yes. People sometimes search for us as \"Happy Dump,\" but the company is Dump Happy, a locally owned junk removal company in Los Angeles. You can reach us at (424) 356-4141 or dumphappy.com.",
  },
  {
    question: "What does Dump Happy do?",
    answer:
      "Dump Happy is a Los Angeles junk removal company. We handle home and estate clean-outs, hoarder homes, commercial spaces like clinics and art studios, mattress removal, green waste hauling, furniture and appliance removal, garage clean-outs, construction debris, and hot tub removal.",
  },
  {
    question: "Does Dump Happy handle hoarder homes discreetly?",
    answer:
      "Yes. Hoarder homes are a regular part of our work, and we treat every one with no judgment and complete discretion. We clear the space at a steady, respectful pace and keep the details private.",
  },
  {
    question: "Does Dump Happy clean up after the job?",
    answer:
      "Yes. We don't just haul it away. Before we leave, we rake, sweep, and blow the space clean, so you're left with a clear, usable room, garage, or yard.",
  },
  {
    question: "Where does Dump Happy operate?",
    answer:
      "We serve the Westside, South Bay, and Central LA, including Santa Monica, Culver City, Beverly Hills, West Hollywood, Marina del Rey, Venice, Sawtelle, Brentwood, Westchester, Mid-City, and Koreatown. We're open 10am to 8pm, 7 days a week.",
  },
  {
    question: "How much does Dump Happy charge?",
    answer: `Pricing is based on how much space your items take in the truck, starting at ${junkFrom} for a quarter load and up to ${junkTo} for a full 16ft trailer. Mattress pickup starts at ${formatPrice(MATTRESS_PICKUP_PRICE)}. You get a firm quote before we start loading, with no hidden fees.`,
  },
];

const AT_A_GLANCE: { term: string; detail: ReactNode }[] = [
  { term: "Founder & owner", detail: SITE.ownerFullName },
  { term: "Hometown", detail: "Mid-City, Los Angeles" },
  { term: "Founded", detail: "2026" },
  { term: "Jobs completed", detail: "About 80 in our first six months" },
  { term: "Service area", detail: "Westside, South Bay, and Central LA" },
  { term: "Hours", detail: SITE.hoursDisplay },
  {
    term: "Reviews",
    detail: (
      <span className="flex flex-wrap items-center gap-x-4">
        <a href={SITE.gbpUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center">
          Five stars on Google
        </a>
        <YelpLink label="Yelp" />
      </span>
    ),
  },
  {
    term: "Call or text",
    detail: <a href={`tel:${SITE.phoneRaw}`}>{SITE.phoneDisplay}</a>,
  },
];

const MILESTONES = [
  { year: "2015", text: "Graduated high school and started my first business." },
  {
    year: "2019",
    text: "Graduated from the University of La Verne after leading operations for a senior-project company that beat nine other teams and gave $5,000 to charity.",
  },
  { year: "2026", text: "Founded Dump Happy in Los Angeles." },
  { year: "6 months in", text: "Around 80 jobs completed across LA, with five-star reviews on Google and Yelp." },
];

const HOW_WE_WORK = [
  {
    title: "No judgment, complete discretion",
    body: "Hoarder homes, a loved one's estate, a garage you've avoided for years: we've seen it, and it stays between us. You get help, not a lecture.",
  },
  {
    title: "We leave it clean",
    body: "We don't just haul it away. We rake, sweep, and blow the space clean before we leave, so what's left is a room you can actually use.",
  },
  {
    title: "Honest, load-based pricing",
    body: "You pay for the space your items take in the truck, and you get a firm quote before we load anything. No hidden fees, no surprises.",
  },
  {
    title: "You deal with the owner",
    body: "Dump Happy is small on purpose. Call or text and you're talking to the people doing the work, not a call center.",
  },
  {
    title: "Respect for your property",
    body: "We show up on time, protect floors and doorways, and treat every home, garage, and job site like it's our own.",
  },
  {
    title: "Legal, responsible disposal",
    body: "Usable items go to donation first; the rest is recycled or disposed of through licensed facilities, never dumped.",
  },
];

const JOB_TYPES = [
  { label: "Home and estate clean-outs", href: "/services/estate-cleanout" },
  { label: "Hoarder homes", href: "/services/hoarding-cleanout" },
  { label: "Clinics, studios, and offices", href: "/services/commercial-junk-removal" },
  { label: "Everyday junk removal", href: "/services/junk-removal" },
  { label: "Furniture removal", href: "/services/furniture-removal" },
  { label: "Mattress removal", href: "/services/mattress-removal" },
];

function StoryChapter({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal>
      <h3 className="font-display text-2xl font-bold tracking-tight text-brand-black sm:text-3xl">{title}</h3>
      <div className="mt-4 space-y-4 text-lg leading-relaxed text-brand-charcoal">{children}</div>
    </Reveal>
  );
}

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          localBusinessJsonLd(),
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "@id": `${SITE.url}/about#webpage`,
            url: `${SITE.url}/about`,
            name: "About Dump Happy",
            about: { "@id": ENTITY_IDS.business },
            mainEntity: { "@id": `${SITE.url}/about#founder` },
          },
          {
            "@context": "https://schema.org",
            "@type": "Person",
            "@id": `${SITE.url}/about#founder`,
            name: SITE.ownerFullName,
            jobTitle: "Founder and Owner",
            worksFor: { "@id": ENTITY_IDS.business },
            homeLocation: { "@type": "Place", name: "Mid-City, Los Angeles, CA" },
            alumniOf: { "@type": "CollegeOrUniversity", name: "University of La Verne" },
            knowsAbout: ["Junk removal", "Estate clean-outs", "Hoarding clean-outs", "Commercial clean-outs"],
            url: `${SITE.url}/about`,
          },
          faqPageJsonLd(faqs),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />

      <PageIntro
        eyebrow="Our story"
        title="About Dump Happy"
        aside={
          <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-7 backdrop-blur sm:p-8">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange-light">
              Dump Happy at a glance
            </h2>
            <dl className="mt-5 divide-y divide-white/10 text-sm">
              {AT_A_GLANCE.map((row) => (
                <div key={row.term} className="grid grid-cols-[8.5rem_1fr] items-center gap-4 py-2.5">
                  <dt className="text-white/50">{row.term}</dt>
                  <dd className="font-semibold text-white [&_a:hover]:underline [&_a]:text-brand-orange-light">
                    {row.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        }
      >
        <p>
          Hi, I&apos;m Jason Thomas, founder of Dump Happy. I was born and
          raised in Mid-City Los Angeles, and hauling runs in my family.
        </p>
        <p className="mt-4 text-base text-white/55">
          Dump Happy is a locally owned junk removal and clean-out company
          serving the Westside, South Bay, and Central LA, for homeowners,
          renters, families, property managers, and businesses.
        </p>
      </PageIntro>

      {/* ───────── Our Vision ───────── */}
      <section className="bg-brand-cream">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16 lg:px-8 lg:py-28">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange-dark">Our vision</p>
            <h2 className="mt-3 text-4xl font-extrabold leading-[1.02] text-brand-ink sm:text-5xl">
              Care and quality come before growth
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-brand-charcoal">
              <p>
                My vision for Dump Happy is to keep giving every customer
                exceptional service, delivered with love and kindness, and with
                complete discretion and trustworthiness. Of course, I want to
                grow, in this business and in everything I do. But I will never
                sacrifice the quality of our service or the care we show our
                customers for profit. That&apos;s where I draw the line.
              </p>
              <p>
                The day growth starts costing us customer care and quality is
                the day we stop growing. We&apos;ll keep showing up the same way,
                with no judgment and no mess left behind, and build something
                that lasts for generations, the way my family&apos;s business has.
              </p>
            </div>
          </Reveal>
          <Reveal variant="scale" delay={120}>
            <figure className="relative overflow-hidden rounded-[2rem] bg-brand-night p-8 text-white shadow-2xl shadow-black/20 sm:p-10">
              <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand-orange/40 blur-3xl" />
              <span aria-hidden="true" className="font-display relative block text-7xl leading-none text-brand-orange">
                &ldquo;
              </span>
              <blockquote className="font-display relative mt-2 text-2xl font-bold leading-snug sm:text-3xl">
                The day growth starts costing us customer care and quality is the
                day we stop growing.
              </blockquote>
              <figcaption className="relative mt-6 text-sm font-semibold text-white/60">
                {SITE.ownerFullName}, founder of Dump Happy
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* ───────── My Story ───────── */}
      <section className="bg-brand-offwhite">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange-dark">My story</p>
            <h2 className="mt-3 max-w-3xl text-4xl font-extrabold leading-[1.02] text-brand-ink sm:text-5xl">
              From Mid-City LA to Dump Happy
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-[1fr_20rem] lg:gap-16">
            <div className="space-y-14">
              <StoryChapter title="Hard, honest work runs in the family">
                <p>
                  My great-grandfather started C&amp;M Metals, a scrap metal
                  company in downtown Los Angeles that two of my older cousins
                  still run today. I worked there as a machine operator and wire
                  sorter, and that&apos;s where I learned what hard, honest work
                  looks like.
                </p>
                <p>
                  My father was an entrepreneur too. He ran his own carpet
                  cleaning business, and I grew up watching him work for himself.
                  He passed away when I was 13. My mother, an immigrant from El
                  Salvador, and my grandparents helped raise my brother and me. My
                  grandfather is George McKenna, once one of the best-known
                  educators in the country, whose story was told in the film{" "}
                  <cite>Hard Lessons</cite>, with Denzel Washington playing him.
                  With him in the family, I always knew college was in my path.
                </p>
              </StoryChapter>

              <StoryChapter title="What school taught me about people">
                <p>
                  I went to Catholic school my whole life, up until college, and
                  missed only two days of school. One was for my dad&apos;s
                  funeral. The other was a day my brother and I talked our
                  grandmother into letting us stay home, and all I could think
                  about was what was going on at school without me.
                </p>
                <p>
                  School taught me that every family is different, and that
                  people think, live and act differently. That lesson matters
                  every time I walk into someone&apos;s home.
                </p>
              </StoryChapter>

              <StoryChapter title="Understanding myself, and everyone else">
                <p>
                  I was baptized Catholic, and I was also baptized in the
                  Pentecostal Christian church, where I always enjoyed the
                  services more. As I&apos;ve grown, I&apos;ve kept searching for
                  what truly resonates with me. Today I&apos;m a member of the
                  Self-Realization Fellowship, where I continue to deepen my
                  understanding of universal truths and of myself.
                </p>
                <p>
                  The better I understand myself, the better I understand all
                  people, and that&apos;s something I bring into every home and
                  every job.
                </p>
              </StoryChapter>

              <StoryChapter title="Always bringing people together">
                <p>
                  I&apos;ve always had a spirit for bringing people together
                  around a common goal. In third grade, I decided to start a band,
                  with me as the lead singer, even though I didn&apos;t know how
                  to sing. I even &ldquo;hired&rdquo; a friend named Hazel as my
                  assistant to write down the names of everyone I recruited. In
                  fourth grade, I started the Friends Club, recruited about half
                  the class to join, and had us making posters to spread the word.
                </p>
                <p>
                  Looking back, I was already doing sales, hiring and marketing
                  before I knew what any of those words meant, and bringing people
                  together is still what I love most about building a business.
                </p>
              </StoryChapter>

              <StoryChapter title="Finding where I shine">
                <p>
                  I&apos;ll be honest: I was never the greatest student. The
                  moment I realized my grandparents didn&apos;t get upset over
                  B&apos;s and C&apos;s, I decided to be a B and C student. But I
                  found where I shine.
                </p>
                <p>
                  At the University of La Verne, where I graduated in 2019, I was
                  director of operations for our senior project: build a company
                  and sell a real product. We sold a 3-in-1 magnetic charger, beat
                  nine other teams, and donated $5,000 in profit to charity in a
                  single semester, the most of any team. That&apos;s where I first
                  learned sales, marketing, operations, and buying and selling a
                  product.
                </p>
              </StoryChapter>

              <StoryChapter title="Ten years of trying, then Dump Happy">
                <p>
                  My journey as an entrepreneur started in 2015, the year I
                  graduated high school. For more than 10 years, through college
                  and after, I threw business after business at the wall, hoping
                  something would stick. I even hosted my own podcast,{" "}
                  <cite>The Lunch Table Series</cite>, on YouTube. But I
                  didn&apos;t make a dime.
                </p>
                <p>
                  Then, in 2026, came Dump Happy, and it took off. In about six
                  months, we&apos;ve completed around 80 jobs across Los Angeles:
                  home clean-outs, hoarder homes, clinics, art studios and
                  everyday junk removal, with five-star reviews on Google and
                  Yelp. We don&apos;t just haul it away. We rake, sweep and blow
                  the space clean before we leave.
                </p>
              </StoryChapter>

              <StoryChapter title="Where I am today">
                <p>
                  Since starting Dump Happy, I&apos;ve been interviewed by
                  UCLA&apos;s MBA program and have become a member of the
                  founders&apos; group of the Elite Deal Makers Network, started
                  by Eric Chen, vice president of CBRE&apos;s multifamily
                  division.
                </p>
                <p>
                  Today I&apos;m a husband and a dad to two little ones, and part
                  of a big Los Angeles family full of entrepreneurs. I&apos;m
                  grateful for the love my family has shown me and for the person
                  I&apos;m becoming.
                </p>
                <p className="font-semibold text-brand-black">
                  Call or text:{" "}
                  <a href={`tel:${SITE.phoneRaw}`} className="text-brand-orange-dark hover:underline">
                    {SITE.phoneDisplay}
                  </a>
                </p>
              </StoryChapter>
            </div>

            {/* sidebar: crew photo + milestones */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <Reveal variant="clip">
                <Image
                  src="/team-photo.webp"
                  alt="The Dump Happy team wearing Dump Happy Junk Removal t-shirts"
                  width={1476}
                  height={1969}
                  sizes="(min-width: 1024px) 320px, 80vw"
                  className="mx-auto w-full max-w-sm rounded-[2rem] object-cover shadow-2xl shadow-black/20"
                />
              </Reveal>
              <Reveal delay={100} className="mt-8 rounded-3xl border border-black/5 bg-white p-6 shadow-sm">
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange-dark">Milestones</h3>
                <ol className="mt-4 space-y-4 border-l-2 border-brand-orange/30 pl-5">
                  {MILESTONES.map((m) => (
                    <li key={m.year} className="relative">
                      <span aria-hidden="true" className="absolute -left-[1.6rem] top-1.5 h-2.5 w-2.5 rounded-full bg-brand-orange" />
                      <p className="font-display text-sm font-bold text-brand-black">{m.year}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-brand-slate">{m.text}</p>
                    </li>
                  ))}
                </ol>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      {/* ───────── How we work ───────── */}
      <section className="bg-brand-cream">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange-dark">What to expect</p>
            <h2 className="mt-3 text-4xl font-extrabold leading-[1.02] text-brand-ink sm:text-5xl">
              What working with Dump Happy looks like
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-brand-charcoal">
              Jason&apos;s values show up on every job the same way. Here&apos;s
              what you can count on when you hire us.
            </p>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HOW_WE_WORK.map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) * 100}>
                <div
                  data-spotlight
                  className="h-full overflow-hidden rounded-3xl border border-black/5 bg-white p-7 shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-xl"
                >
                  <h3 className="relative text-lg font-bold text-brand-black">{item.title}</h3>
                  <p className="relative mt-3 text-[15px] leading-relaxed text-brand-slate">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <Callout title="Illegal dumping is a crime" variant="warning">
              Leaving furniture, mattresses, or debris on a curb, alley, or
              vacant lot violates California Penal Code 374.3, with LA County
              fines up to $10,000 and possible vehicle impoundment. Every
              Dump Happy job is disposed of the legal way.
            </Callout>
          </Reveal>
        </div>
      </section>

      {/* ───────── The jobs we take on ───────── */}
      <section className="bg-brand-offwhite">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-28">
          <Reveal variant="clip" className="order-last lg:order-first">
            <Image
              src={ART_STUDIO_PHOTO.src}
              alt={ART_STUDIO_PHOTO.alt}
              width={ART_STUDIO_PHOTO.width}
              height={ART_STUDIO_PHOTO.height}
              sizes="(min-width: 1024px) 480px, 90vw"
              className="mx-auto aspect-[4/5] w-full max-w-md rounded-[2rem] object-cover shadow-2xl shadow-black/20"
            />
          </Reveal>
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange-dark">The work</p>
            <h2 className="mt-3 text-4xl font-extrabold leading-[1.02] text-brand-ink sm:text-5xl">
              The jobs we take on
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-brand-charcoal">
              From a single couch to a whole house, we&apos;ve cleared homes,
              hoarder homes, clinics, and art studios across Los Angeles. Every
              job gets the same crew, the same care, and the same clean finish.
            </p>
            <ul className="mt-8 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {JOB_TYPES.map((job) => (
                <li key={job.href}>
                  <Link
                    href={job.href}
                    className="group flex min-h-12 items-center justify-between gap-3 rounded-2xl border border-black/5 bg-white px-4 font-semibold text-brand-black shadow-sm transition hover:border-brand-orange/40 hover:text-brand-orange-dark"
                  >
                    {job.label}
                    <ArrowRightIcon size={16} className="shrink-0 transition group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-brand-slate">
              See real results in our{" "}
              <Link href="/gallery" className="font-semibold text-brand-orange-dark hover:underline">
                before &amp; after gallery
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>

      {/* ───────── Reviews ───────── */}
      <section className="bg-brand-cream">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange-dark">In their words</p>
              <h2 className="mt-3 text-4xl font-extrabold leading-[1.02] text-brand-ink sm:text-5xl">
                What customers say about Jason
              </h2>
            </div>
            <Link href="/reviews" className="group inline-flex items-center gap-2 font-semibold text-brand-orange-dark hover:text-brand-ink">
              Read all reviews <ArrowRightIcon size={16} className="transition group-hover:translate-x-1" />
            </Link>
          </Reveal>
          <Reveal delay={100} className="mt-10">
            <ReviewSlot
              contextKey="general"
              label="Dump Happy"
              names={["Leeanna Smith", "Amy Lee", "Jared Burchard"]}
            />
          </Reveal>
        </div>
      </section>

      {/* ───────── Where we work ───────── */}
      <section className="bg-brand-offwhite">
        <Reveal className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <h2 className="text-4xl font-extrabold leading-[1.02] text-brand-ink sm:text-5xl">
            Our Commitment to Southern California
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-brand-charcoal">
            Dump Happy is proud to serve homeowners, renters, contractors,
            property managers, and businesses across the Westside, South Bay,
            and Central LA. As a mobile, service-area business, we bring the
            truck and the crew to you: no storefront, no unnecessary overhead,
            just fast, reliable hauling wherever you are in Los Angeles County.{" "}
            <Link href="/locations" className="font-semibold text-brand-orange-dark hover:underline">
              See the neighborhoods we serve
            </Link>
            .
          </p>
        </Reveal>
      </section>

      {/* ───────── FAQ ───────── */}
      <section className="bg-brand-cream">
        <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-orange-dark">FAQ</p>
            <h2 className="mt-3 text-4xl font-extrabold leading-[1.02] text-brand-ink sm:text-5xl">
              Frequently Asked Questions About Dump Happy
            </h2>
          </Reveal>
          <Reveal delay={100} className="mt-10">
            <FAQAccordion faqs={faqs} />
          </Reveal>
        </div>
      </section>

      <CTABand
        heading="Ready to work with Jason and the crew?"
        subtext={`Call or text ${SITE.phoneDisplay} for a free, no-obligation quote.`}
      />
    </>
  );
}
