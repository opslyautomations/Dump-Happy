import { MATTRESS_PICKUP_PRICE, formatPrice } from "@/lib/data/pricing";
import Link from "next/link";

export default function WhereToGetRidOfAMattressBody() {
  return (
    <>
      <p>
        The easiest place to get rid of a mattress in Los Angeles is right where it is: book Dump
        Happy and our crew carries it out of your bedroom, hauls it away, and routes it to a
        California mattress recycler, starting at {formatPrice(MATTRESS_PICKUP_PRICE)}. No truck, no drop-off site, no waiting on
        the city, and no risk of an illegal dumping fine.
      </p>
      <p>
        Call <a href="tel:+14243564141">(424) 356-4141</a> or{" "}
        <Link href="/contact">get a free quote</Link>. We&apos;re open 10am to 8pm, seven days a
        week.
      </p>

      <h2>How does mattress pickup with Dump Happy work?</h2>
      <ol>
        <li>
          <strong>Send a photo or call.</strong> Tell us what&apos;s going (mattress, box spring,
          frame), the floor, and whether there&apos;s an elevator.
        </li>
        <li>
          <strong>Get a firm price.</strong> A mattress pickup, from {formatPrice(MATTRESS_PICKUP_PRICE)}, usually covers a mattress,
          box spring, and frame together.
        </li>
        <li>
          <strong>We carry it out.</strong> From any room, up or down any stairs.
        </li>
        <li>
          <strong>We recycle it.</strong> Every mattress goes to a California mattress recycler,
          where the steel, foam, and fiber are recovered.
        </li>
      </ol>
      <p>
        See our <Link href="/services/mattress-removal">mattress removal service</Link> for more.
      </p>

      <h2>Where can I dump a mattress?</h2>
      <p>
        Not on the sidewalk, in an alley, or next to an apartment dumpster. That&apos;s illegal
        dumping under California Penal Code 374.3, and LA County fines can reach $10,000 plus
        cleanup costs. Your regular trash bin won&apos;t take it either.
      </p>
      <p>
        The places that legally accept mattresses, like recycling drop-off sites and transfer
        stations, all need you to show up with a truck big enough to fit a queen or king, a second
        person to lift it, and time to drive across town. Many limit how many you can bring,
        require appointments, or turn away mattresses that are wet or stained. Skip all of it and
        let us bring the truck to you.
      </p>

      <h2>Can&apos;t I just call the city?</h2>
      <p>
        You can, but here&apos;s what you&apos;re signing up for:
      </p>
      <ul>
        <li>
          <strong>You do the heavy lifting.</strong> The city only picks up from the curb. Getting
          a floppy king-size mattress down a stairwell is on you.
        </li>
        <li>
          <strong>You wait for their day.</strong> Bulky item pickup has to be booked ahead and
          only runs on your collection day. That can mean up to a week of your mattress sitting
          outside, longer if it gets missed.
        </li>
        <li>
          <strong>You carry the risk.</strong> A mattress on the curb that wasn&apos;t booked
          correctly, went out on the wrong day, or got skipped looks exactly like illegal dumping,
          and the fine lands on you.
        </li>
        <li>
          <strong>Rules vary by where you live.</strong> Service depends on your city and who
          collects your trash, and many apartment buildings work differently.
        </li>
      </ul>

      <h2>Won&apos;t the store take my old mattress?</h2>
      <p>
        Only if you&apos;re buying a new one with delivery, and even then the store can take up to
        30 days to come back for it, may still charge delivery fees, and can refuse a mattress it
        considers a health risk. If you&apos;re moving out, downsizing, or just want it gone, that
        doesn&apos;t help.
      </p>

      <h2>Where can I get rid of a mattress the same day?</h2>
      <p>
        With us. Dump Happy is open 10am to 8pm, seven days a week, and same-day or next-day
        mattress pickup is often available across the Westside, South Bay, and Central LA. See{" "}
        <Link href="/blog/mattress-pickup-los-angeles">mattress pickup in Los Angeles</Link> and{" "}
        <Link href="/blog/mattress-removal-cost-los-angeles">what mattress removal costs</Link>.
      </p>

      <h2>Can you take several mattresses at once?</h2>
      <p>
        Yes. Move-outs, rentals between tenants, and multi-bedroom clear-outs all go in one visit,
        and you pay for the truck space it takes up, not per piece.
      </p>

      <h2>What about a mattress with bed bugs?</h2>
      <p>
        Most drop-off sites and stores won&apos;t accept one. Seal it in a mattress disposal bag
        and tell us when you book. Read our guide to{" "}
        <Link href="/blog/bed-bug-mattress-disposal">disposing of a mattress with bed bugs</Link>.
      </p>

      <h2>Where does my mattress go after pickup?</h2>
      <p>
        To a California mattress recycler. Steel springs go to scrap metal, foam becomes carpet
        padding, and fibers and wood are turned into insulation and mulch. Learn more in{" "}
        <Link href="/blog/mattress-recycling-los-angeles">mattress recycling in Los Angeles</Link>
        .
      </p>

      <h2>Book mattress pickup in Los Angeles</h2>
      <p>
        Call <a href="tel:+14243564141">(424) 356-4141</a> or{" "}
        <Link href="/contact">request a free quote</Link>.
      </p>
    </>
  );
}
