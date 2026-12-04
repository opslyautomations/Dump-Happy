import Link from "next/link";

export default function WhatHappensToJunkAfterPickupBody() {
  return (
    <>
      <p>
        Where does junk go after removal? With Dump Happy, it doesn&apos;t all go to the dump. We sort every load
        so usable items get donated, recyclable materials get recycled, and only what&apos;s left
        is disposed of legally. You don&apos;t have to sort anything yourself; that&apos;s our job.
      </p>
      <p>
        Ready to book? Call (424) 356-4141 or <Link href="/contact">get a free quote</Link>.
        Pricing starts at $454 and includes labor, hauling, and disposal.
      </p>

      <h2>Where does junk go after removal?</h2>
      <p>
        Every load gets sorted into three streams, in this order of priority:
      </p>
      <ul>
        <li>
          <strong>Donate:</strong> Furniture, housewares, and other items in good condition go
          to donation, so someone can use them instead of a landfill taking them.
        </li>
        <li>
          <strong>Recycle:</strong> Metal, mattresses, appliances, e-waste, green waste, and
          construction debris each go to the right recycling stream.
        </li>
        <li>
          <strong>Dispose:</strong> Whatever genuinely can&apos;t be donated or recycled goes to a
          licensed disposal facility, as a last resort, not a default.
        </li>
      </ul>

      <h2>Why does the order matter?</h2>
      <p>
        It follows the value. Something usable is worth the most to someone who needs it.
        Something worn out but made of metal, foam, or wood is still worth something as raw
        material. Only what&apos;s neither goes to disposal. That keeps landfill loads as small as
        possible.
      </p>

      {/* [OWNER INPUT: name the donation partners, recyclers, and disposal facilities you actually use, so this post can say where things go] */}

      <h2>What happens to furniture?</h2>
      <p>
        Furniture in usable condition is one of the easiest items to keep out of a landfill. A
        slightly worn but intact sofa, dresser, or table gets routed to donation, while something
        broken or water-damaged moves to recycling or disposal. Our{" "}
        <Link href="/services/furniture-removal">furniture removal service</Link> makes that
        donation-first sort happen automatically. See{" "}
        <Link href="/blog/donate-furniture-los-angeles">how our furniture donation pickup works</Link>
        .
      </p>

      <h2>What happens to mattresses?</h2>
      <p>
        Mattresses usually aren&apos;t donatable on hygiene grounds, so we route them to California
        mattress recyclers, which break them down into steel springs, foam, and fibers that get
        reused in products like carpet padding and insulation. Our{" "}
        <Link href="/services/mattress-removal">mattress removal service</Link> feeds directly into
        that recycling stream. More in{" "}
        <Link href="/blog/mattress-recycling-los-angeles">mattress recycling in Los Angeles</Link>.
      </p>

      <h2>What happens to appliances and electronics?</h2>
      <ul>
        <li>
          <strong>Fridges, freezers, and AC units:</strong> we have the refrigerant recovered
          properly, then the metal is recycled. See{" "}
          <Link href="/blog/refrigerator-disposal-california">refrigerator disposal rules in California</Link>
          .
        </li>
        <li>
          <strong>TVs, computers, and monitors:</strong> we send them to certified e-waste
          recyclers. See <Link href="/blog/tv-disposal-los-angeles">TV disposal in LA</Link>.
        </li>
        <li>
          <strong>Washers, dryers, and stoves:</strong> recycled for their metal. See our{" "}
          <Link href="/services/appliance-removal">appliance removal service</Link>.
        </li>
      </ul>

      <h2>What happens to yard waste and construction debris?</h2>
      <p>
        Green waste goes to organics facilities, in line with California&apos;s SB 1383 organics
        rules, and construction debris like wood, metal, and concrete gets recycled where possible.
        See our <Link href="/services/yard-waste-removal">yard waste removal</Link> and{" "}
        <Link href="/services/construction-debris-removal">construction debris removal</Link>{" "}
        services.
      </p>

      <h2>Why is disposal the last resort?</h2>
      <p>
        Skipping the sort and sending every load straight to the dump would be faster. We
        don&apos;t do it. Usable furniture is worth something to a family that needs it, and metal,
        foam, and springs are worth something to recyclers. Sorting is part of what
        you&apos;re paying for, and it&apos;s also why load composition is part of your quote. See{" "}
        <Link href="/pricing">pricing</Link> for how load tiers work.
      </p>
      {/* [FACT CHECK: "load composition is part of your quote" conflicts with load-size-only pricing used elsewhere on the site. Confirm which is right.] */}

      <h2>Do I need to sort my junk before pickup?</h2>
      <p>
        No. Leave it where it is. Our crew carries everything out and does the sorting. The only
        exception is household hazardous waste like paint and chemicals; see{" "}
        <Link href="/blog/what-junk-haulers-cant-take">what junk haulers can&apos;t take</Link>.
      </p>

      <h2>Book a pickup</h2>
      <p>
        Dump Happy serves the Westside, South Bay, and Central LA, 10am to 8pm, seven days a week.
        Call (424) 356-4141 or <Link href="/contact">get a free quote</Link>.
      </p>
    </>
  );
}
