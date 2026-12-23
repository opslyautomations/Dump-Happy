import { MATTRESS_PICKUP_PRICE, formatPrice } from "@/lib/data/pricing";
import Link from "next/link";

export default function MattressPickupLosAngelesBody() {
  return (
    <>
      <p>
        For mattress pickup in Los Angeles, book Dump Happy: we offer same-day or next-day pickup
        when the schedule allows, carry the mattress out of any room, and recycle it, starting at
        {formatPrice(MATTRESS_PICKUP_PRICE)}. Scheduled pickups are available for a time that suits you.
      </p>
      <p>
        Call <a href="tel:+14243564141">(424) 356-4141</a> or{" "}
        <Link href="/contact">get a free quote</Link>. We&apos;re open 10am to 8pm, seven days a
        week.
      </p>

      <h2>How fast can I get a mattress picked up in Los Angeles?</h2>
      <p>
        Often the same day or next day, when the schedule allows. Calling earlier in the day with
        photos and your floor number gives you the best chance at a same-day slot. Same-day
        service depends on the crew&apos;s schedule and your location, so it isn&apos;t guaranteed.
      </p>

      <h2>Mattress pickup options with Dump Happy</h2>
      <table>
        <thead>
          <tr>
            <th>Option</th>
            <th>Best for</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Same-day pickup (when the schedule allows)</td>
            <td>Move-out inspections, a new mattress arriving tomorrow, urgent clear-outs</td>
          </tr>
          <tr>
            <td>Next-day pickup</td>
            <td>Getting it gone quickly with a little flexibility</td>
          </tr>
          <tr>
            <td>Scheduled pickup</td>
            <td>Working around a delivery, elevator reservation, or apartment turnover</td>
          </tr>
        </tbody>
      </table>

      <h2>Same-day mattress pickup</h2>
      <p>
        Same-day pickup makes sense when you&apos;re facing a move-out inspection, a new mattress
        arriving tomorrow, or a mattress that needs to leave the apartment before it ends up in the
        hallway. Call in the morning with photos and the floor number to speed things up.
      </p>

      <h2>Next-day and scheduled mattress pickup</h2>
      <p>
        If you have a little flexibility, booking a next-day or scheduled pickup lets you pick a
        window that works around work, a delivery, or building elevator reservations. Scheduled
        pickups are also the right choice for apartment turnovers or clearing several bedrooms at
        once.
      </p>

      <h2>How much does mattress pickup cost in LA?</h2>
      <p>
        Dump Happy prices by load size, not per item. A single mattress pickup
        starts at {formatPrice(MATTRESS_PICKUP_PRICE)} and usually covers the box spring and bed frame too. Bigger jobs move up
        the load tiers:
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
          <strong>Full load:</strong> from $964
        </li>
      </ul>
      <p>
        You get a firm price before anything is lifted. See the{" "}
        <Link href="/pricing">full pricing page</Link> or{" "}
        <Link href="/blog/mattress-removal-cost-los-angeles">mattress removal costs in LA</Link>.
        Searching for a free option? Our guide to{" "}
        <Link href="/blog/free-mattress-pickup-los-angeles">
          what mattress pickup really costs in LA
        </Link>{" "}
        explains how to keep the price down.
      </p>

      <h2>Do I have to bring the mattress outside?</h2>
      <p>
        No. Our crew carries it from the bedroom, down the stairs, and out to the truck. That
        matters most for upstairs units, walk-up buildings, and king or California king mattresses
        that are hard for one person to move.
      </p>

      <h2>Mattress pickup for apartments, move-outs, and rentals</h2>
      <p>
        Apartment mattress removal comes with its own hurdles: narrow stairwells, small elevators,
        limited parking, and building rules about when large items can move. A mattress left in a
        hallway or garage after move-out can also cut into a security deposit.
      </p>
      <p>
        For move-outs, book the pickup for a day or two before your inspection so there&apos;s a
        buffer if anything shifts. Property managers clearing several units can group the
        mattresses into one scheduled pickup, which usually costs less than separate trips because
        pricing is based on load size. If you&apos;re in a high-rise, let us know whether the
        elevator needs to be reserved or padded.
      </p>

      <h2>How to get ready for a mattress pickup</h2>
      <ol>
        <li>Strip the bedding and pull the mattress off the frame if you can do it safely.</li>
        <li>
          Count everything going: mattress, box spring, frame, headboard, and anything else, so
          the quote matches the load.
        </li>
        <li>Tell us the floor, whether there&apos;s an elevator, and where to park.</li>
        <li>
          Mention bed bugs upfront and bag the mattress; see our{" "}
          <Link href="/blog/bed-bug-mattress-disposal">bed bug mattress disposal steps</Link>.
        </li>
        <li>Clear a path from the bedroom to the door.</li>
      </ol>

      <h2>Where does my mattress go after pickup?</h2>
      <p>
        We route mattresses and box springs to a California mattress recycler, where the steel,
        foam, fiber, and wood are separated and reused. We explain each step in{" "}
        <Link href="/blog/mattress-recycling-los-angeles">mattress recycling in Los Angeles</Link>.
        If you&apos;re also clearing the box spring and frame, read our{" "}
        <Link href="/blog/box-spring-bed-frame-disposal-los-angeles">
          box spring and bed frame disposal guide
        </Link>
        .
      </p>

      <h2>Where Dump Happy picks up mattresses</h2>
      <p>
        Dump Happy offers{" "}
        <Link href="/services/mattress-removal">mattress removal in Los Angeles</Link> across the
        Westside, South Bay, and Central LA, including{" "}
        <Link href="/locations/west-hollywood">West Hollywood</Link>,{" "}
        <Link href="/locations/culver-city">Culver City</Link>, and nearby neighborhoods. For the
        full picture, read{" "}
        <Link href="/blog/how-to-get-rid-of-a-mattress-los-angeles">
          how to get rid of a mattress in LA
        </Link>
        , then call <a href="tel:+14243564141">(424) 356-4141</a> or{" "}
        <Link href="/contact">get a free quote</Link> to check pickup availability.
      </p>
    </>
  );
}
