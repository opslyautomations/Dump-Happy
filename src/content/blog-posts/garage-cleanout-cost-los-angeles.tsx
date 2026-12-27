import Link from "next/link";
import { SITE } from "@/lib/data/site";

export default function GarageCleanoutCostLosAngelesBody() {
  return (
    <>
      <p>
        What a garage clean-out costs in Los Angeles depends on the garage. Dump Happy quotes
        every job on four things: weight, crew size, accessibility, and time. A one-corner
        clear-out is a small job. A packed two-car garage, wall to wall, takes a bigger crew and
        more hours. Sorting, loading, hauling, disposal, and sweep-up are all included, and the
        quote is free.
      </p>
      <p>
        Call or text <a href={`tel:${SITE.phoneRaw}`}>{SITE.phoneDisplay}</a> or{" "}
        <Link href="/contact">get a free quote</Link> for a{" "}
        <Link href="/services/garage-cleanout">garage clean-out</Link>.
      </p>

      <h2>How Dump Happy prices a garage clean-out</h2>
      <p>There&apos;s no price list. Every garage gets its own quote, based on:</p>
      <ul>
        <li>
          <strong>Weight.</strong> Old gym equipment, tools, a dead chest freezer, and leftover
          tile weigh a lot. Boxes of old clothes and holiday decorations don&apos;t.
        </li>
        <li>
          <strong>Crew size.</strong> A workbench, a gun safe, or a garage fridge may need three
          or four people.
        </li>
        <li>
          <strong>Accessibility.</strong> A garage that opens onto the driveway is easy. A
          detached garage down a long driveway, or an alley with no parking, takes more carrying.
        </li>
        <li>
          <strong>Time.</strong> One corner might take under an hour. A full two-car garage with
          sorting can take most of a day.
        </li>
      </ul>
      <p>
        Our <Link href="/pricing">pricing page</Link> walks through each factor.
      </p>

      <h2>What changes the price of a garage clean-out?</h2>
      <ul>
        <li>
          <strong>How full it is.</strong> More stuff means more weight and more time.
        </li>
        <li>
          <strong>Heavy materials.</strong> Concrete, tile, dirt, and roofing are dense and cost
          more to haul and dump. See{" "}
          <Link href="/services/construction-debris-removal">construction debris removal</Link>.
        </li>
        <li>
          <strong>Access.</strong> Clearing a path and saving a parking spot near the garage
          door cuts carrying time.
        </li>
        <li>
          <strong>Hazardous waste.</strong> Paint, oil, and chemicals can&apos;t go in the truck
          and need a household hazardous waste drop-off. We help you set them aside.
        </li>
      </ul>

      <h2>How do I keep the cost down?</h2>
      <ol>
        <li>
          <strong>Decide what stays first.</strong> We sort with you, but knowing your keepers
          saves time. Our{" "}
          <Link href="/blog/how-to-prep-garage-cleanout">garage clean-out prep guide</Link> walks
          through it.
        </li>
        <li>
          <strong>Do it in one visit.</strong> One bigger job costs less than several small
          ones, since the crew only drives out and sets up once.
        </li>
        <li>
          <strong>Let usable items go to donation.</strong> We route them for you.
        </li>
        <li>
          <strong>Store only what you&apos;ll use.</strong> If some of it&apos;s going to a
          storage unit, <Link href="/services/dump-and-store">Dump + Store</Link> hauls the junk
          and moves the keepers in one job.
        </li>
      </ol>

      <h2>What about old appliances in the garage?</h2>
      <p>
        Garage fridges, freezers, washers, and dryers go in the same trip. Refrigerant units go to
        certified recovery. See{" "}
        <Link href="/services/appliance-removal">appliance removal</Link> and{" "}
        <Link href="/blog/washer-dryer-disposal-los-angeles">washer and dryer disposal</Link>.
      </p>

      <h2>Get your garage clean-out quote</h2>
      <p>
        Send a few photos of the garage and you&apos;ll get your quote before anything is
        lifted. We serve LA&apos;s Westside, South Bay, and Central LA, including{" "}
        <Link href="/locations/westchester">Westchester</Link> (see our{" "}
        <Link href="/blog/garage-cleanout-westchester-lax">Westchester garage guide</Link>). Call
        or text <a href={`tel:${SITE.phoneRaw}`}>{SITE.phoneDisplay}</a>.
      </p>
    </>
  );
}
