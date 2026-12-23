import { MATTRESS_PICKUP_PRICE, formatPrice } from "@/lib/data/pricing";
import Link from "next/link";

export default function MattressRecyclingLosAngelesBody() {
  return (
    <>
      <p>
        The easiest way to get a mattress recycled in Los Angeles is to book Dump Happy: we carry
        it out of your home and route it to a California mattress recycler, where its steel, foam,
        fiber, and wood are turned into new products instead of being buried in a landfill. Pickups
        start at {formatPrice(MATTRESS_PICKUP_PRICE)}.
      </p>
      <p>
        Call <a href="tel:+14243564141">(424) 356-4141</a> or{" "}
        <Link href="/contact">get a free quote</Link>. Here&apos;s what actually happens to your old
        mattress once it leaves your bedroom.
      </p>

      <h2>Can you recycle a mattress in Los Angeles?</h2>
      <p>
        Yes. California passed the Used Mattress Recovery and Recycling Act (SB 254) in 2013, which
        created a statewide mattress recycling system. It covers mattresses, box springs, and futon
        mattresses, and it&apos;s why mattresses in California are meant to be recycled rather than
        landfilled.
      </p>

      <h2>Who pays for mattress recycling in California?</h2>
      <p>
        Everyone who buys a mattress or box spring in California pays a small recycling fee at
        checkout. That fee funds the recycling system itself: the facilities that break mattresses
        down and the transport to get them there.
      </p>

      <h2>How does Dump Happy get your mattress to a recycler?</h2>
      <ol>
        <li>You book a pickup and get a firm, load-based price.</li>
        <li>Our crew carries the mattress out from any room, stairs included.</li>
        <li>We keep mattresses and box springs separate from general junk on the truck.</li>
        <li>We deliver them to a California mattress recycler.</li>
      </ol>
      <p>
        At the facility, workers cut mattresses open and separate the materials by hand and
        machine. See our{" "}
        <Link href="/services/mattress-removal">mattress removal in Los Angeles</Link> page for how
        a pickup works.
      </p>

      <h2>What do recycled mattresses become?</h2>
      <p>
        According to the Mattress Recycling Council, up to 75% of a mattress&apos;s components can
        be recycled. Each material has its own second life:
      </p>
      <ul>
        <li>
          <strong>Steel springs:</strong> sold as scrap metal and melted down for new steel
          products, including construction rebar.
        </li>
        <li>
          <strong>Foam:</strong> shredded and rebonded into carpet padding.
        </li>
        <li>
          <strong>Fiber and fabric:</strong> reused in products such as insulation.
        </li>
        <li>
          <strong>Wood:</strong> from box spring frames, chipped into mulch.
        </li>
      </ul>
      <p>
        Using recovered materials means less demand for raw materials, which is the whole point of
        keeping mattresses out of landfills.
      </p>

      <h2>Is mattress recycling the same as mattress donation?</h2>
      <p>
        No. Donation means someone else sleeps on the mattress, and used mattresses are rarely
        reusable for hygiene reasons. Recycling means the mattress is taken apart and its materials
        are reused, so condition matters much less. A stained, sagging, or twenty-year-old mattress
        can usually still be recycled, as long as it&apos;s dry.
      </p>
      <p>
        Bed frames and headboards are different: they&apos;re furniture, so when we pick up a solid
        one in good shape, we donate it when we can.
      </p>

      <h2>Why can&apos;t a mattress just go in the trash?</h2>
      <p>
        Mattresses are bulky, don&apos;t compact well, and take up a lot of landfill space for
        their weight. Their steel coils can also tangle in equipment built for household trash.
        That&apos;s why California built a dedicated recycling system for them. Our{" "}
        <Link href="/blog/mattress-disposal-california">California mattress disposal guide</Link>{" "}
        covers the rules in more detail.
      </p>

      <h2>Which mattresses can&apos;t be recycled?</h2>
      <p>
        Mattresses that are soaked, severely damaged, or heavily soiled may not be recyclable. A
        mattress that sat in the rain in an alley for a week often ends up as trash rather than
        recycling, which is one more reason to keep it indoors until pickup. If yours has bed bugs,
        follow our{" "}
        <Link href="/blog/bed-bug-mattress-disposal">bed bug mattress disposal guide</Link> and tell
        us when you book.
      </p>

      <h2>Is a recycled mattress the same as one that&apos;s been dumped?</h2>
      <p>
        No. An illegally dumped mattress on a curb or alley is a cleanup problem, not a recycling
        one. Abandoning a mattress outside is illegal dumping under California Penal Code 374.3,
        with LA County fines up to $10,000.
      </p>

      <h2>How to make sure your mattress actually gets recycled</h2>
      <ul>
        <li>Keep it dry and indoors until pickup.</li>
        <li>
          Ask your hauler where mattresses go. We&apos;ll tell you plainly: a California mattress
          recycler.
        </li>
        <li>Avoid unlicensed &quot;cash only&quot; haulers who can&apos;t say where it ends up.</li>
      </ul>

      <h2>Book mattress recycling pickup with Dump Happy</h2>
      <p>
        Dump Happy serves the Westside, South Bay, and Central LA, including{" "}
        <Link href="/locations/venice">Venice</Link> and{" "}
        <Link href="/locations/mid-city">Mid-City</Link>, open 10am to 8pm daily. See{" "}
        <Link href="/pricing">pricing</Link>, compare{" "}
        <Link href="/blog/mattress-pickup-los-angeles">mattress pickup timing in LA</Link>, or read
        about{" "}
        <Link href="/blog/box-spring-bed-frame-disposal-los-angeles">
          what happens to your box spring and bed frame
        </Link>
        . Then call <a href="tel:+14243564141">(424) 356-4141</a> or{" "}
        <Link href="/contact">get a free quote</Link>.
      </p>
    </>
  );
}
