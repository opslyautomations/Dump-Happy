"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/data/site";
import { PhoneIcon } from "@/components/Icons";

// Lets GTM count taps on the bar separately from the other call/quote buttons.
function track(cta: "call" | "quote") {
  const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
  w.dataLayer?.push({ event: "cta_click", cta, cta_location: "mobile_sticky_bar" });
}

// Sticky Call Now / Get a Quote bar for phones. The header hides on scroll down,
// so this keeps a way to reach the business on screen the whole visit.
export function MobileCtaBar() {
  const pathname = usePathname();

  // Already converted: nothing left to ask for.
  if (pathname === "/thank-you") return null;

  // The quote form is already on the contact page, so only offer the call there.
  const showQuote = pathname !== "/contact";

  return (
    <>
      {/* Spacer so the fixed bar never covers the end of the footer. */}
      <div aria-hidden="true" className="h-[calc(4.75rem+env(safe-area-inset-bottom))] md:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-brand-night/95 px-3 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(0,0,0,0.25)] backdrop-blur md:hidden">
        <div className="flex gap-3">
          <a
            href={`tel:${SITE.phoneRaw}`}
            onClick={() => track("call")}
            aria-label={`Call now: ${SITE.phoneDisplay}`}
            className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-brand-orange text-base font-semibold text-white shadow-lg shadow-brand-orange/30 transition-colors active:bg-brand-orange-dark"
          >
            <PhoneIcon size={18} />
            Call Now
          </a>
          {showQuote && (
            <Link
              href="/contact"
              onClick={() => track("quote")}
              className="flex min-h-12 flex-1 items-center justify-center rounded-full border border-white/25 text-base font-semibold text-white transition-colors active:bg-white/10"
            >
              Get a Quote
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
