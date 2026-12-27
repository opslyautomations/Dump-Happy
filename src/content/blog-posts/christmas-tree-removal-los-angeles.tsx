import Link from "next/link";
import { PROMO } from "@/lib/data/promo";
import { SITE } from "@/lib/data/site";

// Fire figures: NFPA (home Christmas tree fires, 2016–2020 and 2020–2024
// averages) and NIST burn tests (Technical Note 2131 and earlier NIST/USFA
// Scotch pine and Fraser fir videos). City pickup: LA Sanitation's Christmas
// tree recycling program, 2026–27 season. Re-check these each December.

export default function ChristmasTreeRemovalLosAngelesBody() {
  return (
    <>
      <p>
        If the holidays are over and your Christmas tree is still standing in the living room,
        you&apos;re not alone. Taking it down is the worst part of the season. But a tree that has
        been inside for a few weeks is no longer just a decoration. It&apos;s a pile of dry fuel
        next to your couch, and it gets drier every day.
      </p>
      <p>
        Dump Happy will carry it out and haul it to green waste recycling for a flat{" "}
        {PROMO.price}. Call or text <a href={`tel:${SITE.phoneRaw}`}>{SITE.phoneDisplay}</a>, or see
        the <Link href="/specials">Christmas tree removal special</Link>.
      </p>

      <h2>The tree that won&apos;t leave</h2>
      <p>
        Every year it goes the same way. The presents are open, the relatives go home, and the tree
        stays. A week later it&apos;s still there, a little browner. The water stand dried out days
        ago and nobody refilled it. Now every time someone brushes past, a shower of needles hits
        the floor.
      </p>
      <p>A tree that overstays its welcome brings a few problems with it:</p>
      <ul>
        <li>
          <strong>Needles everywhere.</strong> They get in the rug, under the couch, in the cracks of
          hardwood floors, and in your socks. Vacuums choke on them. You&apos;ll still be finding
          them in March.
        </li>
        <li>
          <strong>Sap.</strong> It sticks to hands, carpet, door frames, and anything the tree
          touches on the way out.
        </li>
        <li>
          <strong>Lost space.</strong> The tree took over a corner of the room for the holidays.
          Once the holidays are over, you want your living room back.
        </li>
        <li>
          <strong>It only gets worse.</strong> The longer it stands, the drier it gets, and the more
          needles it drops when you finally move it.
        </li>
      </ul>

      <h2>A dry Christmas tree is a real fire hazard</h2>
      <p>
        This is the part most people don&apos;t think about. A fresh, watered tree is hard to
        light. A dried-out tree burns like kindling.
      </p>
      <p>
        The National Institute of Standards and Technology (NIST) has burn-tested both. In one test,
        a well-watered Douglas fir would not stay lit after three tries. A dry tree caught on the
        first try and hit its peak fire size about 31 seconds after ignition. In earlier NIST tests,
        a dry Scotch pine was fully in flames in under 10 seconds. A fire that size can push a
        normal living room to flashover, the point where everything in the room ignites at once.
        Read NIST&apos;s{" "}
        <a
          href="https://www.nist.gov/news-events/news/2010/12/fiery-video-shows-moisture-main-ingredient-safe-christmas-tree"
          target="_blank"
          rel="noopener noreferrer"
        >
          Christmas tree fire research
        </a>{" "}
        to see the test videos.
      </p>
      <p>
        These fires aren&apos;t common, but they happen every year. According to the{" "}
        <a
          href="https://www.nfpa.org/education-and-research/research/nfpa-research/fire-statistical-reports/christmas-tree-fires"
          target="_blank"
          rel="noopener noreferrer"
        >
          National Fire Protection Association
        </a>
        , U.S. fire departments responded to an average of 143 home fires a year that started with
        a Christmas tree from 2020 to 2024. From 2016 to 2020, those fires caused an average of two
        deaths, 11 injuries, and $12 million in property damage each year. When a tree fire does
        start, it spreads fast, because the whole tree is fuel.
      </p>
      <h3>What makes an old tree more dangerous</h3>
      <ul>
        <li>
          <strong>It&apos;s been out of water.</strong> Once a cut tree stops drinking, it dries out
          quickly, especially indoors with the heat running.
        </li>
        <li>
          <strong>The lights are still on it.</strong> Electrical problems and lights are behind many
          tree fires. Old strands, damaged cords, and overloaded outlets are all risks.
        </li>
        <li>
          <strong>It&apos;s near heat.</strong> A heater, fireplace, radiator, or candle too close to
          a dry tree is how a lot of these fires start.
        </li>
      </ul>
      <p>
        How do you know it&apos;s too dry? Run your hand along a branch. If needles fall off easily,
        or the branches snap instead of bend, the tree is dry. If it&apos;s brown and shedding,
        unplug the lights and get it out of the house.
      </p>
      <p>
        The Los Angeles Fire Department says the same thing every year:{" "}
        <a
          href="https://lafd.org/news/firefighters-say-remove-and-recycle-your-christmas-tree"
          target="_blank"
          rel="noopener noreferrer"
        >
          take the tree down and recycle it
        </a>{" "}
        once it starts drying out.
      </p>

      <h2>Why getting rid of it is such a hassle</h2>
      <p>
        Most people know the tree needs to go. The problem is that getting it out is a real chore.
      </p>
      <h3>Getting it out of the house</h3>
      <p>
        A six- or seven-foot tree doesn&apos;t want to fit through a doorway on the way out. It
        scrapes the walls and frames, and every bump drops more needles across the floor. In an
        apartment, you&apos;re dragging it down a hallway, into an elevator or down the stairs, and
        through the lobby. Some people wrap it in an old sheet or a tree bag first. Most end up
        vacuuming a trail from the living room to the front door.
      </p>
      <h3>The city pickup rules</h3>
      <p>
        LA Sanitation does collect Christmas trees. For the 2026–27 season, residents can set trees
        out on their regular collection day through January 31, 2027. But you have to strip every
        light, ornament, bit of tinsel, and the stand, and larger trees usually need to be cut down
        to size first. Then you have to wait for your pickup day and get the tree to the curb
        yourself. Check{" "}
        <a
          href="https://sanitation.lacity.gov/services/christmas-tree-recycling"
          target="_blank"
          rel="noopener noreferrer"
        >
          LA Sanitation&apos;s Christmas tree page
        </a>{" "}
        for this year&apos;s rules.
      </p>
      <h3>Drop-off sites</h3>
      <p>
        The city also runs tree drop-off sites after the holidays. Some are open for only one day,
        others for a few weeks in January. Either way, you need a vehicle that can carry a tree,
        which means sap and needles in your car or truck bed, and a trip across town on the right
        day.
      </p>
      <h3>Don&apos;t just leave it out</h3>
      <p>
        Leaving a tree in an alley, on a sidewalk, or next to a dumpster outside the city&apos;s
        program counts as illegal dumping. It&apos;s the same rule that covers couches and
        mattresses. Read{" "}
        <Link href="/blog/illegal-dumping-los-angeles">is it legal to leave junk on the curb in LA</Link>{" "}
        for the details.
      </p>

      <h2>The easy way: we take it for {PROMO.price}</h2>
      <p>
        For a flat {PROMO.price}, Dump Happy comes to you, carries the tree out of the house, cleans
        up the needles we drop on the way out, and hauls it to green waste recycling. Trees go to
        organics facilities to become mulch and compost, the same way we handle{" "}
        <Link href="/services/yard-waste-removal">yard and green waste</Link>.
      </p>
      <ul>
        <li>No sawing it into pieces.</li>
        <li>No dragging it down the stairs or to the curb.</li>
        <li>No waiting for a collection day or finding a drop-off site.</li>
        <li>No needles and sap in your car.</li>
      </ul>
      <p>
        All you do is take off the lights and ornaments. We do the rest.
      </p>

      <h2>Got more to clear out?</h2>
      <p>
        The holidays leave more than a tree behind. Empty boxes, packaging, the old TV you replaced,
        a couch that came out to make room for the new one: we can take it all in the same visit.
        See <Link href="/blog/how-to-get-rid-of-large-furniture-boxes">how to get rid of large boxes</Link>{" "}
        or our <Link href="/services/junk-removal">junk removal service</Link>, and ask about the
        rest of the load when you call.
      </p>

      <h2>Book your tree pickup</h2>
      <p>
        We&apos;re open 10am to 8pm, seven days a week, across the Westside, South Bay, and Central
        LA. Call or text <a href={`tel:${SITE.phoneRaw}`}>{SITE.phoneDisplay}</a> to book your{" "}
        {PROMO.price} Christmas tree removal, or see the{" "}
        <Link href="/specials">holiday special</Link>.
      </p>
    </>
  );
}
