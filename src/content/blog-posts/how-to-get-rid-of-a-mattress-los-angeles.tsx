import { MATTRESS_PICKUP_PRICE, formatPrice } from "@/lib/data/pricing";
import Link from "next/link";

export default function HowToGetRidOfAMattressLosAngelesBody() {
  return (
    <>
      <p>
        The easiest way to get rid of an old mattress in Los Angeles is to book Dump Happy: our
        crew carries it out of any room, hauls it away, and routes it to a California mattress
        recycler, starting at {formatPrice(MATTRESS_PICKUP_PRICE)}. You don&apos;t lift anything, and you don&apos;t have to figure
        out where it goes.
      </p>
      <p>
        Call <a href="tel:+14243564141">(424) 356-4141</a> or{" "}
        <Link href="/contact">get a free quote</Link>. We&apos;re open 10am to 8pm, seven days a
        week, across the Westside, South Bay, and Central LA.
      </p>

      <h2>How does mattress disposal in Los Angeles work with Dump Happy?</h2>
      <ol>
        <li>
          <strong>Send a photo or call.</strong> Tell us what&apos;s going (mattress, box spring,
          frame, anything else), the floor, and whether there&apos;s an elevator.
        </li>
        <li>
          <strong>Get a firm price.</strong> We price by how much truck space your items take up,
          and you get the number before anything is lifted.
        </li>
        <li>
          <strong>We carry it out.</strong> The crew takes it from the bedroom, down the stairs,
          and into the truck.
        </li>
        <li>
          <strong>We handle disposal.</strong> Mattresses go to a California mattress recycler, not
          a landfill or an alley.
        </li>
      </ol>
      <p>
        Full details are on our{" "}
        <Link href="/services/mattress-removal">mattress removal in Los Angeles</Link> page.
      </p>

      <h2>What&apos;s included in a mattress pickup?</h2>
      <ul>
        <li>Carrying the mattress out of any room, including upstairs units</li>
        <li>Loading, hauling, and recycling fees</li>
        <li>Room in the same load for a box spring, bed frame, and headboard</li>
        <li>A firm quote before we start</li>
      </ul>
      <p>
        A mattress pickup, from {formatPrice(MATTRESS_PICKUP_PRICE)}, typically covers a mattress plus its box spring and frame.
      </p>

      <h2>What if the mattress is upstairs or there are several?</h2>
      <p>
        Stairs, walk-ups, and tight hallways are part of the job and don&apos;t change the price.
        If you&apos;re clearing several bedrooms, a rental between tenants, or a whole move-out,
        everything goes in one visit and you pay for the space it takes up, not per piece. Bigger
        jobs move up to a quarter load (from $454), half load (from $624), or more. See our{" "}
        <Link href="/pricing">pricing page</Link>.
      </p>
      <p>
        Getting rid of the box spring and frame too? See our{" "}
        <Link href="/blog/box-spring-bed-frame-disposal-los-angeles">
          box spring and bed frame disposal guide
        </Link>
        .
      </p>

      <h2>Do you recycle the mattress?</h2>
      <p>
        Yes, we handle it. Under California&apos;s mattress recycling law (SB 254), mattresses are
        meant to be broken down and recycled, not landfilled. We route every mattress and box
        spring we pick up to a California mattress recycler, where the steel, foam, fiber, and wood
        are separated and reused. Read{" "}
        <Link href="/blog/mattress-recycling-los-angeles">
          where your old mattress actually goes
        </Link>{" "}
        or our{" "}
        <Link href="/blog/mattress-disposal-california">California mattress disposal guide</Link>.
      </p>

      <h2>How soon can you pick up a mattress?</h2>
      <p>
        We offer same-day or next-day pickup when the schedule allows, and scheduled pickups for a
        time that works around a delivery or move-out. Calling earlier in the day gives you the
        best chance at a same-day slot. Compare timing in our{" "}
        <Link href="/blog/mattress-pickup-los-angeles">mattress pickup in Los Angeles</Link> guide.
      </p>

      <h2>How much does it cost to dispose of a mattress in LA?</h2>
      <p>
        Mattress removal with Dump Happy starts at {formatPrice(MATTRESS_PICKUP_PRICE)}. That price includes the
        crew, the haul, and recycling. The full breakdown is in{" "}
        <Link href="/blog/mattress-removal-cost-los-angeles">
          how much mattress removal costs in LA
        </Link>
        .
      </p>

      <h2>Can I leave a mattress on the curb in Los Angeles?</h2>
      <p>
        A mattress abandoned on a curb, sidewalk, or alley counts as illegal dumping under
        California Penal Code 374.3, and LA County fines can reach $10,000. Writing
        &quot;free&quot; on it doesn&apos;t change that; see{" "}
        <Link href="/blog/leaving-furniture-on-curb-free-sign">
          why a &quot;free&quot; sign doesn&apos;t make curbside furniture legal
        </Link>
        . Booking a pickup keeps it off the street entirely.
      </p>

      <h2>What about a mattress with bed bugs?</h2>
      <p>
        We can take it. Seal it in a mattress bag, label it, and tell us when you book so the
        crew can load it separately. Our{" "}
        <Link href="/blog/bed-bug-mattress-disposal">bed bug mattress disposal guide</Link> walks
        through each prep step.
      </p>

      <h2>Book your mattress pickup</h2>
      <p>
        Dump Happy is locally owned and serves the Westside, South Bay, and Central LA, including{" "}
        <Link href="/locations/santa-monica">Santa Monica</Link> and{" "}
        <Link href="/locations/koreatown">Koreatown</Link>. Call{" "}
        <a href="tel:+14243564141">(424) 356-4141</a> or{" "}
        <Link href="/contact">get a free quote</Link>, and we&apos;ll have the old mattress out of
        your home.
      </p>
    </>
  );
}
