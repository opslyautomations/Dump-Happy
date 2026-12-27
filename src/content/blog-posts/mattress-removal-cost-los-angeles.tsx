import Link from "next/link";
import { SITE } from "@/lib/data/site";

export default function MattressRemovalCostLosAngelesBody() {
  return (
    <>
      <p>
        Mattress removal in Los Angeles with Dump Happy is quoted job by job. The price depends on
        four things: weight, crew size, accessibility (stairs, distance, parking), and time. The
        quote covers carrying it out of any room, hauling, and recycling, and you get it before we
        lift anything.
      </p>
      <p>
        Call <a href={`tel:${SITE.phoneRaw}`}>{SITE.phoneDisplay}</a> or{" "}
        <Link href="/contact">get a free quote</Link>.
      </p>

      <h2>What does a mattress pickup cost with Dump Happy?</h2>
      <p>
        There&apos;s no single number, because no two pickups are the same. A twin foam mattress
        from a ground-floor bedroom with the truck in the driveway is a quick job. A king hybrid
        and box spring from a third-floor walk-up, with parking down the block, is not. One person
        can&apos;t carry a king down three flights, so that job needs a bigger crew and more time.
      </p>
      <p>
        Every quote covers the crew carrying it out of the bedroom, down any stairs, loading,
        transport, and routing it to a mattress recycler rather than a landfill. Our{" "}
        <Link href="/pricing">pricing page</Link> shows how the four factors work together, and
        the details of how a pickup works are on the{" "}
        <Link href="/services/mattress-removal">mattress removal service page</Link>.
      </p>

      <h2>What changes the price of mattress removal?</h2>
      <ul>
        <li>
          <strong>Weight.</strong> A king hybrid or pillow-top weighs far more than a twin
          memory-foam mattress. Adjustable bases are heavy too, with motors and wiring inside.
        </li>
        <li>
          <strong>Crew size.</strong> Big mattresses, heavy bases, and tight stairwells often take
          two or more people to move safely.
        </li>
        <li>
          <strong>Accessibility.</strong> Stairs, small elevators, long hallways, and how close the
          truck can park all affect the job.
        </li>
        <li>
          <strong>Time.</strong> Everything above adds up to how long the crew is on site. So does
          anything else leaving with the mattress, like a bed frame, headboard, nightstands, or a
          few bags of clutter.
        </li>
      </ul>
      <p>
        If you have more than one mattress, or other items to clear, add them to the same visit
        instead of booking separate jobs later.
      </p>

      <h2>What&apos;s included in the price?</h2>
      <ul>
        <li>Carrying the mattress out from any room</li>
        <li>Loading and hauling</li>
        <li>Recycling at a California mattress recycler</li>
        <li>Same-day or next-day pickup when the schedule allows</li>
      </ul>
      <p>
        Looking for the cheapest way to handle it? Our guide to{" "}
        <Link href="/blog/free-mattress-pickup-los-angeles">
          what mattress pickup really costs in LA
        </Link>{" "}
        covers how to keep the price down.
      </p>

      <h2>Why can a “cheap” hauler cost you more?</h2>
      <p>
        Mattresses are among the most commonly dumped items in LA, and a lot of that dumping
        traces back to low-ball haulers who skip the recycling and leave the mattress in an alley.
        Under California Penal Code 374.3, illegal dumping carries mandatory fines, and each day
        the item stays counts as a separate violation. When you hire someone, ask where the
        mattress goes. We route ours to a mattress recycler and will tell you so plainly. Our guide
        to{" "}
        <Link href="/blog/how-to-choose-junk-removal-company">choosing a junk removal company</Link>{" "}
        covers the other questions worth asking.
      </p>

      <h2>Get a quote on your mattress removal</h2>
      <p>
        Whether it&apos;s one mattress or a whole bedroom, one pickup takes care of it in one
        visit. Read{" "}
        <Link href="/blog/how-to-get-rid-of-a-mattress-los-angeles">
          how to get rid of a mattress in Los Angeles
        </Link>
        , then call <a href={`tel:${SITE.phoneRaw}`}>{SITE.phoneDisplay}</a> or{" "}
        <Link href="/contact">get a free quote</Link>, and we&apos;ll tell you the price before
        we start.
      </p>
    </>
  );
}
