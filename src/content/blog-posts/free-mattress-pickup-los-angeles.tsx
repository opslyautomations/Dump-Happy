import { MATTRESS_PICKUP_PRICE, formatPrice } from "@/lib/data/pricing";
import Link from "next/link";

export default function FreeMattressPickupLosAngelesBody() {
  return (
    <>
      <p>
        If you&apos;re searching for free mattress pickup in Los Angeles, what you most likely want
        is a mattress gone without hassle. Dump Happy does that: our crew carries it out of any
        room, hauls it away, and recycles it, starting at {formatPrice(MATTRESS_PICKUP_PRICE)} with a firm price
        before we lift anything.
      </p>
      <p>
        Call <a href="tel:+14243564141">(424) 356-4141</a> or{" "}
        <Link href="/contact">get a free quote</Link>. The quote is free and there&apos;s no
        obligation.
      </p>

      <h2>What does mattress pickup in Los Angeles cost?</h2>
      <p>
        Dump Happy prices by how much truck space your items take up, not per piece. A mattress
        pickup usually fits in our quarter-load tier:
      </p>
      <ul>
        <li>
          <strong>Mattress pickup:</strong> from {formatPrice(MATTRESS_PICKUP_PRICE)}
        </li>
        <li>
          <strong>Quarter load:</strong> from $454
        </li>
        <li>
          <strong>Half load:</strong> from $624
        </li>
        <li>
          <strong>3/4 load:</strong> from $794
        </li>
        <li>
          <strong>Full load (16ft trailer):</strong> from $964
        </li>
      </ul>
      <p>
        See our <Link href="/pricing">pricing page</Link> or the deeper breakdown in{" "}
        <Link href="/blog/mattress-removal-cost-los-angeles">what mattress removal costs in LA</Link>
        .
      </p>

      <h2>What&apos;s included in the price?</h2>
      <ul>
        <li>Carrying the mattress out of the bedroom, down any stairs</li>
        <li>Loading and hauling</li>
        <li>Routing it to a California mattress recycler</li>
        <li>Room for a box spring, frame, and other items in the same load</li>
      </ul>
      <p>
        Stairs and walk-ups don&apos;t add to the price. Carrying it out is part of the job.
      </p>

      <h2>How do I book a mattress pickup?</h2>
      <ol>
        <li>
          Call <a href="tel:+14243564141">(424) 356-4141</a> or{" "}
          <Link href="/contact">request a free quote online</Link>.
        </li>
        <li>Send a photo and tell us the floor, elevator access, and parking.</li>
        <li>Get a firm price and pick a time.</li>
        <li>Our crew arrives, carries everything out, and takes it away.</li>
      </ol>
      <p>
        We&apos;re open 10am to 8pm, seven days a week, with same-day or next-day pickup when the
        schedule allows. Compare timing in our{" "}
        <Link href="/blog/mattress-pickup-los-angeles">mattress pickup in Los Angeles</Link> guide.
      </p>

      <h2>Isn&apos;t there a free way to get rid of a mattress?</h2>
      <p>
        On paper, yes. In practice, &quot;free&quot; costs you your time, your back, and some risk:
      </p>
      <ul>
        <li>
          <strong>City bulky item pickup</strong> means booking ahead, waiting for your collection
          day (up to a week, longer if it gets missed), and dragging the mattress down the stairs
          and out to the curb yourself. Only certain addresses qualify.
        </li>
        <li>
          <strong>Drop-off sites</strong> need a truck big enough for a queen or king, a second
          person to lift it, and a drive across town. Many limit how many you can bring, require
          appointments, or turn away mattresses that are wet or stained.
        </li>
        <li>
          <strong>Store take-back</strong> only applies when you&apos;re buying a new mattress with
          delivery, and the store can take up to 30 days to come back for the old one.
        </li>
        <li>
          <strong>The fine risk is yours.</strong> If a city pickup isn&apos;t booked correctly,
          the mattress goes out on the wrong day, or it gets skipped, a mattress on the curb looks
          exactly like illegal dumping, and LA County fines run up to $10,000.
        </li>
      </ul>
      <p>
        With Dump Happy, the mattress goes from your bedroom to our truck in one visit, and
        it&apos;s recycled properly. No waiting, no lifting, no fine risk.
      </p>

      <h2>How can I keep the cost down?</h2>
      <ul>
        <li>
          <strong>Bundle everything at once.</strong> A frame, nightstand, or a few bags can ride
          in the same load instead of a separate job later.
        </li>
        <li>
          <strong>Send clear photos.</strong> An accurate count means an accurate quote.
        </li>
        <li>
          <strong>Group several mattresses.</strong> Property managers clearing multiple units save
          by booking one pickup instead of several.
        </li>
      </ul>

      <h2>What if the mattress has bed bugs?</h2>
      <p>
        We can still take it. Seal it in plastic, label it, and tell us when you book. Read{" "}
        <Link href="/blog/bed-bug-mattress-disposal">our bed bug mattress disposal guide</Link>{" "}
        first.
      </p>

      <h2>Can I just leave it on the curb?</h2>
      <p>
        No. A mattress abandoned on a curb, sidewalk, or alley is illegal dumping under California
        Penal Code 374.3, with LA County fines up to $10,000. See{" "}
        <Link href="/blog/leaving-furniture-on-curb-free-sign">
          why a “free” sign doesn&apos;t make curbside furniture legal
        </Link>
        .
      </p>

      <h2>Book your mattress pickup</h2>
      <p>
        Dump Happy&apos;s{" "}
        <Link href="/services/mattress-removal">mattress removal service</Link> covers the
        Westside, South Bay, and Central LA. For how California handles mattresses, see our{" "}
        <Link href="/blog/mattress-disposal-california">California mattress disposal guide</Link>.
        Ready? Call <a href="tel:+14243564141">(424) 356-4141</a> or{" "}
        <Link href="/contact">get a free quote</Link>.
      </p>
    </>
  );
}
