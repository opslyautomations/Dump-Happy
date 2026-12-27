import Link from "next/link";
import { SITE } from "@/lib/data/site";

export default function DumpItOrStoreItBody() {
  return (
    <>
      <p>
        Store it only if you&apos;ll use it again and it would cost more to replace than to keep.
        Dump everything else before you move into storage. Storage rent is paid every month for
        as long as you keep the unit. A junk pickup is paid once. Dump Happy&apos;s{" "}
        <Link href="/services/dump-and-store">Dump + Store</Link> service does both in one job.
      </p>
      <p>
        Call or text <a href={`tel:${SITE.phoneRaw}`}>{SITE.phoneDisplay}</a> or{" "}
        <Link href="/contact">get a free quote</Link>.
      </p>

      <h2>What does it really cost to store junk?</h2>
      <p>
        Storage rent never stops. Take the monthly rent on a unit and multiply it by 12. That&apos;s
        what one year of keeping things costs, and most people keep a unit longer than they
        planned.
      </p>
      <p>
        Bigger units cost more every month. If clearing out the junk lets you drop down a unit
        size, you save the difference every month you rent. A one-time haul-away is paid once,
        so over time it can pay for itself.
      </p>

      <h2>A simple test: keep, store, or dump?</h2>
      <ul>
        <li>
          <strong>Keep at home</strong> anything you use weekly.
        </li>
        <li>
          <strong>Store</strong> things you&apos;ll definitely use again that are expensive or
          impossible to replace: good furniture, heirlooms, seasonal gear, business inventory.
        </li>
        <li>
          <strong>Dump or donate</strong> anything broken, worn out, outdated, or cheaper to
          replace than to store for a year. That includes old mattresses, particleboard
          furniture, dead appliances, and boxes you haven&apos;t opened since your last move.
        </li>
      </ul>

      <h2>Where does the dumped stuff go?</h2>
      <p>
        Not straight to a landfill. We donate usable furniture, send mattresses to California
        mattress recyclers, route e-waste to certified recyclers, and recycle metal. Read{" "}
        <Link href="/blog/what-happens-to-junk-after-pickup">what happens to junk after pickup</Link>{" "}
        and our guide to{" "}
        <Link href="/blog/donate-furniture-los-angeles">donating furniture in LA</Link>.
      </p>

      <h2>How do I do both in one day?</h2>
      <p>
        Book <Link href="/services/dump-and-store">Dump + Store</Link>. We sort with you, haul
        the junk as <Link href="/services/junk-removal">junk removal</Link> and move the keepers
        into your unit. Both parts are quoted on weight, crew size, accessibility, and time, and
        you get your quote before we start. See{" "}
        <Link href="/blog/what-size-storage-unit-do-i-need">what size storage unit you need</Link>{" "}
        and <Link href="/pricing">how we price</Link>.
      </p>
    </>
  );
}
