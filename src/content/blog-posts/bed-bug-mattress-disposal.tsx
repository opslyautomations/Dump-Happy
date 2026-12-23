import { MATTRESS_PICKUP_PRICE, formatPrice } from "@/lib/data/pricing";
import Link from "next/link";

export default function BedBugMattressDisposalBody() {
  return (
    <>
      <p>
        To get rid of a mattress with bed bugs, seal it in plastic, label it, and book Dump Happy
        to carry it out and haul it away, starting at {formatPrice(MATTRESS_PICKUP_PRICE)}. Our crew loads it separately so it
        never sits in a hallway or on the curb, which is how bed bugs spread.
      </p>
      <p>
        Call <a href="tel:+14243564141">(424) 356-4141</a> or{" "}
        <Link href="/contact">get a free quote</Link>, and mention the bed bugs when you book.
        Below are the prep steps that keep the trip from the bedroom to our truck clean.
      </p>

      <h2>First: decide whether it actually has to go</h2>
      <p>
        Not every bed bug problem means throwing out the mattress. Professional treatment combined
        with a sealed, bed-bug-proof encasement can save a mattress that&apos;s otherwise in good
        shape, and throwing it away doesn&apos;t solve an infestation that&apos;s already in the
        frame, carpet, and furniture. If you rent, notify your landlord in writing; California law
        sets out specific landlord responsibilities around bed bug inspections and treatment.
        Talk to a licensed pest control operator before deciding. If the mattress is torn, old, or
        heavily infested, replacing it is often the right call.
      </p>

      <h2>Step 1: Seal it before it moves</h2>
      <p>
        The biggest risk is the trip from the bedroom to the door. Bed bugs and eggs fall off as a
        mattress is dragged through hallways and stairwells. Before pickup day:
      </p>
      <ul>
        <li>
          Wrap the mattress and box spring completely in heavy plastic sheeting or a
          mattress-disposal bag, and tape every seam closed.
        </li>
        <li>
          Vacuum the mattress surface first if you can, then seal the vacuum contents in a bag
          and dispose of them outside right away.
        </li>
        <li>Bag bedding separately and wash and dry it on high heat.</li>
      </ul>

      <h2>Step 2: Label it clearly</h2>
      <p>
        Write “BED BUGS” in large letters on the plastic, on both sides. It tells our crew to keep
        it separate on the truck, and it protects anyone else who might come near it. Some people
        also slash the fabric so it can&apos;t be reused, but only do that after it&apos;s sealed.
        Cutting an unsealed mattress releases bugs.
      </p>

      <h2>Step 3: Book the pickup and tell us about the bed bugs</h2>
      <p>
        When you call or <Link href="/contact">request a quote</Link>, mention the bed bugs so the
        crew can plan to wrap and load the mattress separately. We carry it straight from the room
        to the truck, so it doesn&apos;t sit in a hallway, garage, or on the sidewalk. Infested
        mattresses can&apos;t be reused, so they need to leave your home through a hauler who
        knows what they&apos;re dealing with.
      </p>
      <p>
        If the frame, nightstands, or an old couch are infested too, add them to the same pickup.
        Removing everything at once is usually more effective than piece by piece, and with
        load-based pricing you pay for space, not per item. See our{" "}
        <Link href="/pricing">pricing page</Link>.
      </p>

      <h2>Step 4: Don&apos;t leave it out</h2>
      <p>
        A mattress abandoned on the sidewalk isn&apos;t just a pest problem. Under California Penal
        Code 374.3, dumping waste on any part of a road&apos;s right-of-way is unlawful, with
        mandatory fines, and each day it stays out is a separate violation. People also take
        curbside mattresses home, which carries bed bugs into new households. We break down the
        details in{" "}
        <Link href="/blog/leaving-furniture-on-curb-free-sign">
          our post on curbside furniture and the law
        </Link>
        .
      </p>

      <h2>After it&apos;s gone</h2>
      <p>
        Put your new mattress in a bed-bug-proof encasement from day one, and wait until treatment
        is finished before bringing it into the room. For what happens to mattresses we pick up,
        see{" "}
        <Link href="/blog/mattress-recycling-los-angeles">mattress recycling in Los Angeles</Link>,
        or read{" "}
        <Link href="/blog/how-to-get-rid-of-a-mattress-los-angeles">
          how to get rid of a mattress in LA
        </Link>
        .
      </p>

      <h2>Book bed bug mattress removal</h2>
      <p>
        Our <Link href="/services/mattress-removal">mattress removal service</Link> takes the
        sealed mattress, the frame, and anything else going out in a single trip, across the
        Westside, South Bay, and Central LA, 10am to 8pm daily. Call{" "}
        <a href="tel:+14243564141">(424) 356-4141</a> or{" "}
        <Link href="/contact">get a free quote</Link>.
      </p>
    </>
  );
}
