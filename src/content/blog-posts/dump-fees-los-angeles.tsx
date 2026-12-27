import Link from "next/link";
import { SITE } from "@/lib/data/site";

export default function DumpFeesLosAngelesBody() {
  return (
    <>
      <p>
        Dump fees are what it costs to get a load of junk legally disposed of. With Dump Happy, the
        dump fee is built into one quote that covers the crew, loading, hauling, disposal, and
        cleanup. You don&apos;t pay a landfill separately. The quote is based on weight, crew size,
        accessibility, and time.
      </p>
      <p>
        Call or text <a href={`tel:${SITE.phoneRaw}`}>{SITE.phoneDisplay}</a> or{" "}
        <Link href="/contact">get a free quote</Link>.
      </p>

      <h2>How does Dump Happy price a job?</h2>
      <p>
        There&apos;s no price list. Every job is quoted on its own, based on four things:
      </p>
      <ul>
        <li>
          <strong>Weight.</strong> Facilities charge more for heavy loads, so concrete, dirt,
          roofing, and appliances cost more to dump than furniture and boxes.
        </li>
        <li>
          <strong>Crew size.</strong> Heavy or awkward items like pianos and safes need more
          people.
        </li>
        <li>
          <strong>Accessibility.</strong> Stairs, long carries, and tight parking add work.
        </li>
        <li>
          <strong>Time.</strong> How long it takes to load everything and clean up.
        </li>
      </ul>
      <p>
        Every quote includes loading, haul-away, disposal, and cleanup. See how it works on the{" "}
        <Link href="/pricing">pricing page</Link>.
      </p>

      <h2>What do dump fees cover when you hire a hauler?</h2>
      <ul>
        <li>The crew and the truck</li>
        <li>Carrying items out of any room, including stairs</li>
        <li>Hauling to the right facility: donation, recycler, or transfer station</li>
        <li>Disposal and recycling charges at those facilities</li>
        <li>Sweeping up after the load is out</li>
      </ul>

      <h2>What does it cost to take junk to the dump yourself?</h2>
      <p>
        Self-hauling looks cheaper until you add it up. Transfer stations and landfills charge
        their own gate fees, usually by weight or load, and rates vary by facility. On top of
        that you&apos;re paying for a truck rental, gas, mileage, and your own time loading and
        unloading. Many facilities also turn away mattresses, TVs, appliances with refrigerant,
        and other items that need special handling, so you end up making a second trip.
      </p>
      <p>
        Our guide to the{" "}
        <Link href="/blog/cheapest-way-to-get-rid-of-junk-los-angeles">
          cheapest way to get rid of junk in LA
        </Link>{" "}
        compares the options side by side.
      </p>

      <h2>Which items cost extra to dump?</h2>
      <p>
        Some items can&apos;t go in a regular load at the dump. Fridges need certified refrigerant
        recovery, TVs and computers are e-waste, and mattresses go to state mattress recyclers.
        We handle all of them in the same pickup. See{" "}
        <Link href="/blog/what-junk-haulers-cant-take">what junk haulers can&apos;t take</Link>{" "}
        for the short list of hazardous materials nobody can haul with regular junk.
      </p>

      <h2>How do I keep dump fees down?</h2>
      <ol>
        <li>
          <strong>Do it in one trip.</strong> Combine everything into one load instead of several
          small ones.
        </li>
        <li>
          <strong>Pull out the donations.</strong> Usable furniture often goes to donation
          instead of disposal.
        </li>
        <li>
          <strong>Make access easy.</strong> Move items to the garage or driveway if you can, and
          save a parking spot near the door. Less carrying means less time.
        </li>
      </ol>

      <h2>Get your quote before we load</h2>
      <p>
        Send a few photos and you&apos;ll get your quote before anything is lifted. Book{" "}
        <Link href="/services/junk-removal">junk removal</Link>, or read{" "}
        <Link href="/blog/junk-removal-cost-los-angeles">how much junk removal costs in LA</Link>.
        Keeping some things? <Link href="/services/dump-and-store">Dump + Store</Link> hauls the
        junk and moves the rest into storage.
      </p>
    </>
  );
}
