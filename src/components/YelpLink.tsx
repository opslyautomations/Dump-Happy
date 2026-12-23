import { SITE } from "@/lib/data/site";

/**
 * Small "⭐ Yelp" badge linking to Dump Happy's Yelp listing. The red star tile
 * echoes Yelp's own rating stars so it reads as Yelp at a glance.
 */
export function YelpLink({
  className = "",
  label = "Yelp",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <a
      href={SITE.yelpUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${SITE.name} on Yelp (opens in a new tab)`}
      className={`group inline-flex min-h-10 w-fit items-center gap-2 ${className}`}
    >
      <span
        aria-hidden="true"
        className="flex h-6 w-6 items-center justify-center rounded-md bg-[#d32323] text-sm leading-none text-white transition group-hover:scale-110"
      >
        ★
      </span>
      <span className="underline-offset-4 group-hover:underline">{label}</span>
    </a>
  );
}
