import Link from "next/link";
import { SITE } from "@/lib/data/site";

export default function OfficeFurnitureRemovalLosAngelesBody() {
  return (
    <>
      <p>
        For office furniture removal in Los Angeles, book Dump Happy. We clear desks, chairs,
        cubicle panels, filing cabinets, conference tables, and old electronics. Usable pieces go
        to donation, metal goes to recycling, and computers go to certified e-waste recyclers.
        We work around building hours and
        loading docks.
      </p>
      <p>
        Call or text <a href={`tel:${SITE.phoneRaw}`}>{SITE.phoneDisplay}</a> or{" "}
        <Link href="/contact">get a free quote</Link> for{" "}
        <Link href="/services/commercial-junk-removal">commercial junk removal</Link>.
      </p>

      <h2>What office furniture can you remove?</h2>
      <ul>
        <li>Desks, workstations, and cubicle systems (we break them down)</li>
        <li>Office chairs, couches, and break-room furniture</li>
        <li>Filing cabinets and metal shelving</li>
        <li>Conference tables and reception furniture</li>
        <li>Computers, monitors, printers, and other e-waste</li>
        <li>Break-room fridges and appliances</li>
      </ul>

      <h2>How does an office clear-out work?</h2>
      <ol>
        <li>
          <strong>Walkthrough or photos.</strong> We see the space and agree on what goes.
        </li>
        <li>
          <strong>Free quote before we start.</strong> It&apos;s based on weight, crew size,
          access, and time.
        </li>
        <li>
          <strong>Scheduled around your building.</strong> Tell us about freight elevators,
          loading docks, certificates of insurance, and after-hours rules.
        </li>
        <li>
          <strong>We break down, load, and sweep.</strong> The space is left broom-clean.
        </li>
      </ol>

      <h2>What happens to old office computers?</h2>
      <p>
        Computers and monitors are covered e-waste in California and can&apos;t go in a dumpster.
        We route them to certified e-waste recyclers. Wipe or remove hard drives before pickup.
        Read{" "}
        <Link href="/blog/office-cleanout-ewaste-california">office clean-outs and e-waste rules</Link>
        .
      </p>

      <h2>How much does office furniture removal cost?</h2>
      <p>
        Every office job is quoted on its own. Four things set the price:
      </p>
      <ul>
        <li>
          <strong>Weight.</strong> Steel filing cabinets and solid conference tables are heavy.
          Mesh chairs are not.
        </li>
        <li>
          <strong>Crew size.</strong> A whole floor of cubicles needs more people to break down
          and carry out than a few desks.
        </li>
        <li>
          <strong>Accessibility.</strong> Freight elevator access, loading docks, stairs, and
          parking all matter.
        </li>
        <li>
          <strong>Time.</strong> Breakdown, loading, and after-hours windows add up.
        </li>
      </ul>
      <p>
        Loading, haul-away, disposal, and cleanup are included. A few desks and chairs is a
        small job. A whole floor of cubicles is a big one. See how it works on the{" "}
        <Link href="/pricing">pricing page</Link>.
      </p>

      <h2>Can you store some of it instead?</h2>
      <p>
        Yes. Moving offices or downsizing for a while? With{" "}
        <Link href="/services/dump-and-store">Dump + Store</Link> we haul what&apos;s going and
        move the furniture you&apos;re keeping into a storage unit.
        Clearing furniture from a home office instead? See{" "}
        <Link href="/services/furniture-removal">furniture removal</Link>.
      </p>

      <h2>Book your office clear-out</h2>
      <p>
        We serve offices across LA&apos;s Westside, South Bay, and Central LA, including{" "}
        <Link href="/locations/culver-city">Culver City</Link> and{" "}
        <Link href="/locations/santa-monica">Santa Monica</Link>. Call or text{" "}
        <a href={`tel:${SITE.phoneRaw}`}>{SITE.phoneDisplay}</a> or{" "}
        <Link href="/contact">request a free quote</Link>.
      </p>
    </>
  );
}
