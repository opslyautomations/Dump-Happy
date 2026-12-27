import type { FaqItem } from "@/lib/seo";
import { PROMO } from "@/lib/data/promo";

export interface BlogPostMeta {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  targetKeyword: string;
  category: string;
  summary: string;
  datePublished: string;
  dateModified: string;
  relatedServices: string[];
  relatedLocations: string[];
  imageAlt: string;
  // 40–60 word direct answer shown at the top of the post — the passage AI
  // Overviews, ChatGPT, and Perplexity are most likely to quote.
  quickAnswer?: string;
  // Rendered as an on-page FAQ section plus FAQPage structured data.
  faqs?: FaqItem[];
}

export const BLOG_POSTS: BlogPostMeta[] = [
  {
    slug: "junk-removal-cost-los-angeles",
    title: "How Much Does Junk Removal Cost in Los Angeles?",
    metaTitle: "Junk Removal Cost in Los Angeles: What Sets the Price | Dump Happy",
    metaDescription:
      "What junk removal costs in Los Angeles depends on weight, crew size, access, and time. How Dump Happy quotes each job and what moves the price.",
    targetKeyword: "junk removal cost los angeles",
    category: "Pricing",
    summary:
      "How LA junk removal is priced (weight, crew size, accessibility, time) and what pushes cost up or down; links Pricing + Junk Removal.",
    datePublished: "2026-04-06",
    dateModified: "2026-12-26",
    relatedServices: ["junk-removal"],
    relatedLocations: [],
    imageAlt: "Junk removal crew loading a truck in Los Angeles",
    quickAnswer:
      "Junk removal in Los Angeles has no single price. At Dump Happy, every job is quoted on four things: how much it weighs, how many crew members it takes, how easy it is to reach, and how long it takes. Labor, hauling, and disposal are included. Call or text (424) 356-4141 for a free quote.",
    faqs: [
      {
        question: "How much is junk removal in Los Angeles?",
        answer:
          "It depends on the job. Dump Happy quotes every job on weight, crew size, accessibility, and time. A few light items by the garage door cost less than a packed house with stairs and a long carry. The quote includes labor, hauling, and disposal, and you get it before loading starts.",
      },
      {
        question: "How much does it cost to remove one item, like a couch?",
        answer:
          "One couch, mattress, or fridge is a small job: not much weight, a small crew, and not much time. Stairs, a tight hallway, or a long walk to the truck add to it. If you have a few more things, add them to the same visit instead of booking a second pickup.",
      },
      {
        question: "Is junk removal priced by the hour?",
        answer:
          "Not by the hour alone. Time is one of four factors, along with weight, crew size, and accessibility. Stairs, long carries, and tough parking all add time, so mention them when you ask for a quote. You get the price before loading starts.",
      },
      {
        question: "Are dump fees included in the junk removal price?",
        answer:
          "Yes. Disposal and recycling fees are part of the quote. The quote you approve before loading is what you pay, unless you add items or the job turns out larger than described, and any change is confirmed with you first.",
      },
    ],
  },
  {
    slug: "what-junk-haulers-cant-take",
    title: "What Junk Haulers Can and Can't Take",
    metaTitle: "What Junk Removal Companies Won't Take | Dump Happy",
    metaDescription:
      "Junk haulers can't take household hazardous waste like paint, chemicals, and batteries. Dump Happy takes almost everything else. See the full list.",
    targetKeyword: "what junk removal wont take",
    category: "Disposal Rules",
    summary:
      "The HHW exception (paint, chemicals, batteries, asbestos) and everything Dump Happy does take; links Garage Clean-Out + Appliance + Junk Removal.",
    datePublished: "2026-04-13",
    dateModified: "2026-12-26",
    relatedServices: ["garage-cleanout", "appliance-removal"],
    relatedLocations: [],
    imageAlt: "Household hazardous waste sorted separately from a junk removal load",
    quickAnswer:
      "The only thing junk haulers can't take is household hazardous waste: paint, chemicals, pesticides, motor oil, batteries, fuel, and asbestos. Those need to go to a household hazardous waste drop-off. Everything else, including furniture, appliances, electronics, mattresses, and yard debris, Dump Happy hauls away. Call or text (424) 356-4141 for a free quote.",
    faqs: [
      {
        question: "What won't junk removal companies take?",
        answer:
          "Household hazardous waste: paint, solvents, pesticides, motor oil, pool chemicals, batteries, fuel, and asbestos. Hazardous materials need to go to a household hazardous waste drop-off; Dump Happy hauls everything else.",
      },
      {
        question: "Can you clear a garage that has old paint in it?",
        answer:
          "Yes. Dump Happy's crew sets any hazardous items aside and clears everything else in the garage: shelving, furniture, boxes, tools, and clutter.",
      },
      {
        question: "Do junk haulers take refrigerators and TVs?",
        answer:
          "Dump Happy does. Fridges get their refrigerant recovered properly before the metal is recycled, and TVs and computers go to certified e-waste recyclers.",
      },
    ],
  },
  {
    slug: "illegal-dumping-los-angeles",
    title: "Is It Legal to Leave Junk on the Curb in LA?",
    metaTitle: "Is Illegal Dumping in LA a Crime? | Dump Happy",
    metaDescription:
      "Leaving junk on a curb in LA can be illegal dumping under Penal Code 374.3, with fines from $250 per violation. How Dump Happy hauls it away legally instead.",
    targetKeyword: "illegal dumping los angeles",
    category: "Disposal Rules",
    summary:
      "PC 374.3 penalties, vehicle impound, contractor exposure; why booking Dump Happy is the legal option; links Junk Removal, Construction Debris, Pricing.",
    datePublished: "2026-04-20",
    dateModified: "2026-12-26",
    relatedServices: ["junk-removal"],
    relatedLocations: [],
    imageAlt: "Illegally dumped furniture on a Los Angeles curbside",
    quickAnswer:
      "No. Leaving furniture or junk on a curb, alley, or vacant lot in Los Angeles without authorization is illegal dumping under California Penal Code 374.3. A first conviction is a $250 to $1,000 fine, each day counts as a new violation, and larger loads can mean up to $10,000 and jail. Book Dump Happy to haul it away legally instead.",
  },
  {
    slug: "what-happens-to-junk-after-pickup",
    title: "What Actually Happens to Your Junk After Pickup",
    metaTitle: "Where Does Your Junk Go After Pickup? | Dump Happy",
    metaDescription:
      "Where does junk go after removal? Dump Happy sorts every load: usable items get donated, materials get recycled, and only the rest is disposed of.",
    targetKeyword: "where does junk go after removal",
    category: "Guides",
    summary:
      "Dump Happy's donate/recycle/dispose flow by item type (furniture, mattresses, appliances, e-waste, green waste, debris); links Furniture + Mattress + Pricing.",
    datePublished: "2026-04-27",
    dateModified: "2026-12-26",
    relatedServices: ["furniture-removal", "mattress-removal"],
    relatedLocations: [],
    imageAlt: "Junk removal load sorted into donation, recycling, and disposal piles",
    quickAnswer:
      "When Dump Happy picks up your junk, it doesn't all go to the dump. We sort every load: usable items get donated, mattresses go to California mattress recyclers, e-waste to certified recyclers, green waste to organics facilities, and only what's left is disposed of legally. You don't have to sort anything yourself. Call or text (424) 356-4141 for a free quote.",
    faqs: [
      {
        question: "Where does junk go after removal?",
        answer:
          "Dump Happy sorts every load into three streams: usable items get donated, recyclable materials like metal, mattresses, and e-waste get recycled, and only what's left goes to a licensed disposal facility.",
      },
      {
        question: "Do I need to sort my junk before pickup?",
        answer:
          "No. Dump Happy's crew carries everything out and does the sorting. The only items to set aside are household hazardous waste like paint and chemicals.",
      },
      {
        question: "What happens to old mattresses and appliances?",
        answer:
          "Dump Happy routes mattresses to California mattress recyclers. Fridges and freezers get their refrigerant recovered properly before the metal is recycled, and TVs and computers go to certified e-waste recyclers.",
      },
    ],
  },
  {
    slug: "mattress-disposal-california",
    title: "How to Dispose of a Mattress in California",
    metaTitle: "Mattress Disposal Rules in California | Dump Happy",
    metaDescription:
      "California requires old mattresses to be recycled. Dump Happy carries yours out in LA and routes it to a mattress recycler. Free quotes.",
    targetKeyword: "mattress disposal california",
    category: "Disposal Rules",
    summary:
      "California's mattress recycling law (SB 254) and how Dump Happy handles disposal and recycling for LA customers; links Mattress Removal, Pricing.",
    datePublished: "2026-05-04",
    dateModified: "2026-12-26",
    relatedServices: ["mattress-removal"],
    relatedLocations: [],
    imageAlt: "Old mattress being loaded for recycling in California",
    quickAnswer:
      "In California, old mattresses are meant to be recycled under the state's mattress recycling law, not landfilled. In Los Angeles, the easiest way to do that is to book Dump Happy: we carry the mattress out of any room and route it to a California mattress recycler, with a free quote up front.",
    faqs: [
      {
        question: "Do mattresses have to be recycled in California?",
        answer:
          "California's Used Mattress Recovery and Recycling Act (SB 254) created a statewide system to recycle mattresses and box springs instead of landfilling them. Dump Happy routes every mattress it picks up to a California mattress recycler.",
      },
      {
        question: "How much does mattress disposal cost in Los Angeles?",
        answer:
          "Dump Happy quotes every job on weight, crew size, accessibility, and time. A single mattress is a small job. Stairs, a long carry, or extra pieces like a box spring and frame can add to it. The quote covers carrying it out, hauling, and recycling.",
      },
      {
        question: "Can Dump Happy take several mattresses at once?",
        answer:
          "Yes. Multi-bedroom homes, rentals between tenants, and short-term rentals are handled in one visit. The quote is based on the whole job, not per piece, so call (424) 356-4141 or request a free quote.",
      },
    ],
  },
  {
    slug: "refrigerator-disposal-california",
    title: "Refrigerator Disposal Rules in California",
    metaTitle: "Refrigerator Disposal Rules in CA | Dump Happy",
    metaDescription:
      "Old fridges hold refrigerant that must be recovered before disposal under federal and California law. Dump Happy hauls them and handles it. Free quotes.",
    targetKeyword: "refrigerator disposal california",
    category: "Disposal Rules",
    summary:
      "EPA 608 / CARB / DTSC refrigerant recovery rules and how Dump Happy hauls fridges with refrigerant handled properly; links Appliance Removal + Pricing.",
    datePublished: "2026-05-11",
    dateModified: "2026-12-26",
    relatedServices: ["appliance-removal"],
    relatedLocations: [],
    imageAlt: "Old refrigerator being removed for certified refrigerant recovery",
    quickAnswer:
      "In California, an old refrigerator's refrigerant must be recovered by a certified technician before the unit is scrapped or disposed of. The easiest way to handle that in Los Angeles is to book Dump Happy: we haul the fridge out, make sure the refrigerant is recovered properly, and recycle the metal.",
    faqs: [
      {
        question: "Can I throw away a refrigerator in California?",
        answer:
          "Not as regular trash. Federal Clean Air Act Section 608 requires refrigerant to be recovered by a certified technician before a fridge is scrapped or disposed of. Dump Happy hauls the fridge and makes sure that's handled properly.",
      },
      {
        question: "Do freezers and AC units have the same rules?",
        answer:
          "Yes. Freezers and window or portable AC units use the same sealed refrigerant systems, so they need the same recovery. Dump Happy removes them along with fridges.",
      },
      {
        question: "How much does refrigerator removal cost in Los Angeles?",
        answer:
          "A fridge is heavy, so weight is a big part of the quote, along with crew size, access, and time. Stairs or a tight kitchen add to it. Labor, hauling, and disposal are included, and adding other appliances to the same pickup saves booking a second visit.",
      },
      {
        question: "Do you take refrigerators that still work?",
        answer:
          "Yes. Dump Happy takes working and non-working fridges alike, carries them out from any room, and handles them the right way.",
      },
    ],
  },
  {
    slug: "how-to-prep-garage-cleanout",
    title: "How to Prep for a Garage Clean-Out",
    metaTitle: "How to Prep for a Garage Clean-Out | Dump Happy",
    metaDescription:
      "Garage clean-out tips: set aside what you're keeping, move chemicals aside, clear a path, and send photos. You don't need to sort it all yourself.",
    targetKeyword: "garage cleanout tips",
    category: "Guides",
    summary:
      "Prep steps before a Dump Happy garage clean-out (keepers, hazardous items set aside, path, photos); links Garage Clean-Out, Appliance Removal, Pricing, Westchester garage post.",
    datePublished: "2026-05-18",
    dateModified: "2026-12-26",
    relatedServices: ["garage-cleanout"],
    relatedLocations: [],
    imageAlt: "Cluttered garage being sorted before a clean-out",
    quickAnswer:
      "To prep for a garage clean-out, set aside anything you're keeping, move paint and chemicals to one side, clear a walking path to the driveway, and send a few photos for a quote. Then book Dump Happy: our crew sorts, donates, recycles, and hauls everything else in one visit.",
  },
  {
    slug: "estate-cleanout-checklist",
    title: "Estate Clean-Out Checklist: Where to Start",
    metaTitle: "Estate Clean-Out Checklist | Dump Happy",
    metaDescription:
      "Estate clean-out checklist for LA executors: secure valuables, choose keepsakes, then book Dump Happy to clear the rest in one visit.",
    targetKeyword: "estate cleanout checklist",
    category: "Guides",
    summary:
      "Executor-focused steps: valuables and documents first, family keepsakes, probate timeline, then one Dump Happy clean-out that sorts, donates, and hauls; links Estate Clean-Out, Pricing, Beverly Hills/Brentwood estate post.",
    datePublished: "2026-05-25",
    dateModified: "2026-12-26",
    relatedServices: ["estate-cleanout"],
    relatedLocations: ["beverly-hills", "brentwood"],
    imageAlt: "Executor sorting boxes during an estate clean-out",
    quickAnswer:
      "Start an estate clean-out by securing documents, cash, jewelry, and photos, then give the family time to choose keepsakes and confirm the probate or escrow timeline. After that, book Dump Happy to clear everything else in one respectful visit: we sort, donate usable items, and haul the rest.",
  },
  {
    slug: "how-hot-tub-removal-works",
    title: "How Hot Tub Removal Works (and Why It's Not DIY)",
    metaTitle: "How Hot Tub Removal Works | Dump Happy",
    metaDescription:
      "A dead hot tub is heavier and riskier to remove than it looks. How hot tub removal works step by step, and how Dump Happy handles all of it.",
    targetKeyword: "hot tub removal process",
    category: "Guides",
    summary:
      "Drain/disconnect/cut/haul, weight, timing, disposal routing; why to book Dump Happy; links Hot Tub Removal, Yard Waste, Pricing.",
    datePublished: "2026-06-01",
    dateModified: "2026-12-26",
    relatedServices: ["hot-tub-removal"],
    relatedLocations: [],
    imageAlt: "Hot tub being cut down into sections for removal",
    quickAnswer:
      "Hot tub removal works in five steps: shut off and verify power at the breaker, drain the water away from foundations and storm drains, cap the plumbing, cut the shell into sections, and haul them out. Book Dump Happy and our crew handles every step plus recycling, and you get your quote before we start.",
  },
  {
    slug: "construction-debris-recycling-los-angeles",
    title: "LA's Construction Debris Recycling Rules for Contractors",
    metaTitle: "LA Construction Debris Recycling Rules | Dump Happy",
    metaDescription:
      "LA County requires most construction debris to be recycled, and it can affect your Certificate of Occupancy. Dump Happy hauls it to certified facilities.",
    targetKeyword: "construction debris recycling los angeles",
    category: "Disposal Rules",
    summary:
      "C&D 70% rule + CalGreen + Certificate of Occupancy angle; Dump Happy routes debris to certified facilities; links Construction Debris, Pricing.",
    datePublished: "2026-06-08",
    dateModified: "2026-12-26",
    relatedServices: ["construction-debris-removal"],
    relatedLocations: ["culver-city", "brentwood"],
    imageAlt: "Construction debris sorted for recycling at a Los Angeles job site",
    quickAnswer:
      "LA County requires most construction and demolition debris on covered projects to be recycled at 70% or more, and 100% of soil, through certified facilities. The easiest way to comply is to book Dump Happy, which hauls job-site debris to certified C&D recyclers. Call or text (424) 356-4141 for a free quote.",
  },
  {
    slug: "sb-1383-yard-waste-los-angeles",
    title: "SB 1383 and Your Yard Waste: What LA Homeowners Should Know",
    metaTitle: "SB 1383 Yard Waste Rules in LA | Dump Happy",
    metaDescription:
      "California's SB 1383 requires yard trimmings to be diverted from landfills. What it means for LA homeowners, and how Dump Happy handles it for you.",
    targetKeyword: "yard waste rules los angeles",
    category: "Disposal Rules",
    summary:
      "SB 1383 organics diversion explained, what counts, mixed piles, how Dump Happy routes yard waste; links Yard Waste, Construction Debris, Pricing, yard-waste + pillar posts.",
    datePublished: "2026-06-15",
    dateModified: "2026-12-26",
    relatedServices: ["yard-waste-removal"],
    relatedLocations: [],
    imageAlt: "Yard trimmings and green waste piled for organics recycling",
    quickAnswer:
      "SB 1383 is California's law requiring organic waste, including yard trimmings, to be diverted from landfills to composting and mulching. Its penalties target cities and haulers, not individual homeowners. The simplest way to comply is to book Dump Happy, which hauls your yard waste to an organics facility.",
  },
  {
    slug: "junk-removal-vs-dumpster-rental",
    title: "Junk Removal vs. Dumpster Rental: Why a Crew Beats a Bin in LA",
    metaTitle: "Junk Removal vs Dumpster Rental | Dump Happy",
    metaDescription:
      "Junk removal vs dumpster rental in LA: Dump Happy does the lifting, needs no parking spot, and clears it in one visit. See the comparison.",
    targetKeyword: "junk removal vs dumpster rental",
    category: "Guides",
    summary:
      "Side-by-side comparison of a junk removal crew and a dumpster on cost, labor, space, and timing, showing why Dump Happy wins; links Junk Removal, Construction Debris, Pricing.",
    datePublished: "2026-06-22",
    dateModified: "2026-12-26",
    relatedServices: ["junk-removal", "construction-debris-removal"],
    relatedLocations: [],
    imageAlt: "Dump Happy crew loading debris into a truck instead of a dumpster in Los Angeles",
    quickAnswer:
      "For most Los Angeles clean-outs and remodel debris, booking Dump Happy beats renting a dumpster. Our crew does all the lifting, needs no parking spot or permit, and clears the job in one visit. Your quote is based on weight, crew size, access, and time, with hauling and disposal included, instead of paying for a container you load yourself.",
    faqs: [
      {
        question: "Is junk removal cheaper than a dumpster?",
        answer:
          "It often is once you count your own time and labor. Dump Happy quotes the job on weight, crew size, access, and time, with labor and disposal included. A dumpster costs the same whether it's full or not, and you do all the loading.",
      },
      {
        question: "Do I have to load a dumpster myself?",
        answer:
          "Yes. A dumpster only removes the hauling step. With Dump Happy, the crew carries everything out from any room or floor, loads it, and sweeps up after.",
      },
      {
        question: "What if I have no room for a dumpster?",
        answer:
          "That's no problem with Dump Happy. Our crew loads into a truck and leaves the same visit, so you don't need a driveway, street spot, or permit for a container.",
      },
      {
        question: "Can Dump Happy haul remodel and construction debris?",
        answer:
          "Yes. We haul drywall, flooring, cabinets, tile, and other renovation debris, and recycle construction and demolition material wherever possible. Book a pickup when the demo is done or at key stages of the project.",
      },
    ],
  },
  {
    slug: "helping-a-loved-one-with-hoarding",
    title: "How to Help a Loved One Facing Hoarding",
    metaTitle: "Helping a Loved One With Hoarding | Dump Happy",
    metaDescription:
      "Helping someone with hoarding takes patience and a plan. A compassionate guide for families, and how Dump Happy's crew helps when they're ready.",
    targetKeyword: "hoarding cleanup help",
    category: "Guides",
    summary:
      "Compassionate guide: no judgment, let them set the pace, keepsakes, biohazard flagging, setbacks, timing; Dump Happy hoarding clean-out when ready; links Hoarding, Estate, Pricing.",
    datePublished: "2026-06-29",
    dateModified: "2026-12-26",
    relatedServices: ["hoarding-cleanout"],
    relatedLocations: [],
    imageAlt: "A supportive family member helping sort belongings",
    quickAnswer:
      "To help a loved one facing hoarding, start without judgment, let them make decisions and set the pace, and protect keepsakes like photos and documents. When they're ready, book Dump Happy for a discreet hoarding clean-out: our crew sorts, protects what matters, and hauls the clutter.",
  },
  {
    slug: "office-cleanout-ewaste-california",
    title: "Office Clean-Outs: E-Waste and Data Rules in California",
    metaTitle: "Office E-Waste Rules in California | Dump Happy",
    metaDescription:
      "Old office computers count as covered e-waste in California. Dump Happy clears offices and sends electronics to certified e-waste recyclers. Free quotes.",
    targetKeyword: "office e-waste disposal california",
    category: "Disposal Rules",
    summary:
      "Covered e-waste rules for businesses and how Dump Happy clears offices, routing electronics to certified recyclers; data destruction note; links Commercial.",
    datePublished: "2026-07-06",
    dateModified: "2026-12-26",
    relatedServices: ["commercial-junk-removal"],
    relatedLocations: ["culver-city", "koreatown"],
    imageAlt: "Old office computers and monitors staged for e-waste recycling",
    quickAnswer:
      "Old office computers and monitors count as covered e-waste in California and can't go in a dumpster. The easiest way to clear an office in Los Angeles is to book Dump Happy: we haul the furniture and junk and send electronics to certified e-waste recyclers, all in one pickup. Call or text (424) 356-4141 for a free quote.",
    faqs: [
      {
        question: "Can office computers go in a dumpster in California?",
        answer:
          "No. Computers, monitors, and most business electronics are covered e-waste in California and can't legally go in a dumpster or general trash load. Dump Happy routes them to certified e-waste recyclers.",
      },
      {
        question: "Do you handle data destruction?",
        answer:
          "Dump Happy handles hauling and certified e-waste routing. If your compliance team needs a data destruction certificate, have drives wiped or pulled before pickup, and we'll take the hardware from there.",
      },
      {
        question: "How much does an office clean-out cost?",
        answer:
          "Dump Happy quotes office jobs on weight, crew size, accessibility, and time. Freight elevators, loading docks, and building hours all affect access and time. Furniture, junk, and e-waste go in the same pickup.",
      },
    ],
  },
  {
    slug: "junk-removal-santa-monica-apartment-moveout",
    title: "Coastal Apartment Move-Outs: Junk Removal in Santa Monica",
    metaTitle: "Santa Monica Apartment Move-Out Junk | Dump Happy",
    metaDescription:
      "Santa Monica renter turnover means move-out junk piles up fast. Dump Happy clears furniture and mattresses from the unit on your lease timeline.",
    targetKeyword: "junk removal santa monica",
    category: "Local Guides",
    summary:
      "Renter-turnover angle; parking and building access handled by Dump Happy, timeline pressure; links Santa Monica, Furniture, Junk, Construction Debris, Pricing, tenant-property post.",
    datePublished: "2026-07-13",
    dateModified: "2026-12-26",
    relatedServices: ["furniture-removal"],
    relatedLocations: ["santa-monica"],
    imageAlt: "Furniture being moved out of a Santa Monica apartment building",
    quickAnswer:
      "For junk removal in Santa Monica after an apartment move-out, book Dump Happy. Our crew works around permit parking and building access, loads furniture, mattresses, and leftover clutter straight from the unit, and clears it on your lease timeline. Same-day or next-day service is available when the schedule allows.",
  },
  {
    slug: "estate-cleanout-beverly-hills-brentwood",
    title: "Estate Clean-Outs in Beverly Hills & Brentwood",
    metaTitle: "Estate Clean-Outs in Beverly Hills & Brentwood | Dump Happy",
    metaDescription:
      "Estate clean-outs in Beverly Hills and Brentwood mean scale, discretion, and canyon access. How Dump Happy handles large homes.",
    targetKeyword: "estate cleanout beverly hills",
    category: "Local Guides",
    summary:
      "Large-home/executor guide: scale, canyon access, discretion, valuables, coordination; Dump Happy as the crew; links Beverly Hills, Brentwood, Estate, Pricing, checklist post.",
    datePublished: "2026-07-20",
    dateModified: "2026-12-26",
    relatedServices: ["estate-cleanout"],
    relatedLocations: ["beverly-hills", "brentwood"],
    imageAlt: "Large estate home being cleared out in Beverly Hills",
    quickAnswer:
      "For an estate clean-out in Beverly Hills or Brentwood, book Dump Happy. Our crew plans around large homes, long driveways, canyon access, and the discretion these jobs need, then sorts, donates quality furnishings, and hauls the rest in a coordinated visit. Every job is quoted on weight, crew size, access, and time.",
  },
  {
    slug: "apartment-junk-removal-koreatown-weho",
    title: "Apartment Junk Removal in Koreatown & West Hollywood",
    metaTitle: "Apartment Junk Removal: Koreatown & WeHo | Dump Happy",
    metaDescription:
      "Apartment junk removal in Koreatown and West Hollywood: elevators, tight corridors, single items. Dump Happy carries it out. Free quotes.",
    targetKeyword: "apartment junk removal koreatown",
    category: "Local Guides",
    summary:
      "High-density small-load angle; Dump Happy handles elevators, walk-ups, single items; links Koreatown, West Hollywood, Junk + Furniture Removal, Pricing.",
    datePublished: "2026-07-27",
    dateModified: "2026-12-26",
    relatedServices: ["junk-removal", "furniture-removal"],
    relatedLocations: ["koreatown", "west-hollywood"],
    imageAlt: "High-rise apartment building in Koreatown, Los Angeles",
    quickAnswer:
      "For apartment junk removal in Koreatown or West Hollywood, book Dump Happy. Our crew carries couches, mattresses, and appliances out of your unit, down the stairs or elevator, and hauls them away. We're open 10am to 8pm, seven days a week.",
  },
  {
    slug: "garage-cleanout-westchester-lax",
    title: "Garage Clean-Outs Near LAX: A Westchester Guide",
    metaTitle: "Garage Clean-Outs Near LAX in Westchester | Dump Happy",
    metaDescription:
      "Westchester garages near LAX and LMU fill up fast. How a Dump Happy garage clean-out works there: sort, donate, recycle, and haul in one visit.",
    targetKeyword: "garage cleanout westchester",
    category: "Local Guides",
    summary:
      "LAX/LMU-adjacent single-family angle; Dump Happy sorts and hauls in one visit, timing tips; links Westchester, Garage Clean-Out, Estate, Pricing, prep post.",
    datePublished: "2026-07-29",
    dateModified: "2026-12-26",
    relatedServices: ["garage-cleanout"],
    relatedLocations: ["westchester"],
    imageAlt: "Single-family home garage near LAX in Westchester, Los Angeles",
    quickAnswer:
      "For a garage clean-out in Westchester, book Dump Happy. Our crew sorts as we load, donating usable items, recycling metal and cardboard, and hauling the rest, and most single garages are done in one visit. Booking outside the spring LMU move-out rush usually makes scheduling easier.",
  },
  {
    slug: "mattress-removal-cost-los-angeles",
    title: "How Much Does Mattress Removal Cost in Los Angeles?",
    metaTitle: "Mattress Removal Cost in Los Angeles | Dump Happy",
    metaDescription:
      "What mattress removal costs in Los Angeles depends on weight, crew size, access, and time. What Dump Happy includes and what changes the price.",
    targetKeyword: "mattress removal cost los angeles",
    category: "Pricing",
    summary:
      "How Dump Happy quotes mattress removal (weight, crew size, accessibility, time), what's included, and what changes the price; links Mattress Removal + Pricing.",
    datePublished: "2026-09-28",
    dateModified: "2026-12-26",
    relatedServices: ["mattress-removal"],
    relatedLocations: [],
    imageAlt: "Queen mattress and box spring loaded into a junk removal truck in Los Angeles",
    quickAnswer:
      "Mattress removal in Los Angeles with Dump Happy is quoted per job, based on weight, crew size, accessibility, and time. One mattress on the ground floor is a small job. Stairs, a long carry, or extra pieces add to it. Carry-out, hauling, and recycling are included. Call or text (424) 356-4141 for a free quote.",
    faqs: [
      {
        question: "How much does it cost to get a mattress picked up in Los Angeles?",
        answer:
          "It depends on the job. A single mattress near the door is quick and light. A mattress, box spring, and frame from a third-floor walk-up takes more time and effort. Either way, the quote covers the carry-out, the haul, and routing it to a mattress recycler, and you get it before anything is lifted.",
      },
      {
        question: "Do stairs or a walk-up cost extra?",
        answer:
          "They can. Accessibility is one of the four things a quote is based on, so stairs, a walk-up, or a long walk to the truck add time. Mention your floor and any elevator when you ask for a quote so the price is right from the start.",
      },
      {
        question: "Does a box spring cost extra?",
        answer:
          "It adds some weight and a little time, so it can add to the quote. Most people get rid of the mattress, box spring, and frame in the same visit, which is easier than booking them separately.",
      },
    ],
  },
  {
    slug: "free-mattress-pickup-los-angeles",
    title: "Free Mattress Pickup in Los Angeles? What Mattress Pickup Costs and How to Book It",
    metaTitle: "Free Mattress Pickup in LA? Real Costs | Dump Happy",
    metaDescription:
      "Looking for free mattress pickup in Los Angeles? How Dump Happy prices mattress pickup, what's included, and how to get a free quote.",
    targetKeyword: "free mattress pickup los angeles",
    category: "Guides",
    summary:
      "What mattress pickup in LA really costs, what's included, how to book with Dump Happy, and how to keep the price down; links Mattress Removal, Pricing.",
    datePublished: "2026-09-28",
    dateModified: "2026-12-26",
    relatedServices: ["mattress-removal"],
    relatedLocations: [],
    imageAlt: "Junk removal crew carrying an old mattress out of a Los Angeles home",
    quickAnswer:
      "Free mattress pickup in Los Angeles usually means the city's curbside program, where you do the carrying. Dump Happy takes it from any room and recycles it. The price depends on weight, crew size, accessibility, and time, and the quote is free. Call or text (424) 356-4141 and you'll know the price before anything is lifted.",
    faqs: [
      {
        question: "Is there really free mattress pickup in Los Angeles?",
        answer:
          "Technically, through the city, but you have to book ahead, wait for your collection day, and drag the mattress to the curb yourself. If it's missed or set out on the wrong day, a mattress on the curb can be treated as illegal dumping, with fines up to $10,000. Dump Happy takes it straight from your bedroom instead.",
      },
      {
        question: "How much does mattress pickup cost in Los Angeles?",
        answer:
          "Dump Happy quotes every pickup on weight, crew size, accessibility, and time. A single mattress near the front door is a small job. A mattress, box spring, and frame from an upstairs bedroom takes more. The quote includes carry-out, hauling, and recycling.",
      },
      {
        question: "Is the quote free?",
        answer:
          "Yes. Send a photo with your quote request, and Dump Happy gives you a price before anything is lifted, with no obligation.",
      },
      {
        question: "How can I keep the cost of mattress pickup down?",
        answer:
          "Bundle everything into one pickup, send clear photos and mention stairs or elevators so the quote is accurate, and group several mattresses into one visit. One trip for everything saves the crew time.",
      },
      {
        question: "I live in an upstairs apartment. Do I need to bring the mattress down?",
        answer:
          "No. Dump Happy's crew carries the mattress from any room, down the stairs, and out to the truck. Stairs add some time, so mention your floor when you ask for a quote.",
      },
    ],
  },
  {
    slug: "bed-bug-mattress-disposal",
    title: "How to Get Rid of a Mattress With Bed Bugs (Without Spreading Them)",
    metaTitle: "How to Dispose of a Mattress With Bed Bugs | Dump Happy",
    metaDescription:
      "How to dispose of a mattress with bed bugs: seal it, label it, and book Dump Happy to carry it out without spreading the infestation.",
    targetKeyword: "dispose of mattress with bed bugs",
    category: "Disposal Rules",
    summary:
      "Bed bug mattress prep steps (sealing, labeling) before a Dump Happy pickup; links Mattress Removal, Pricing.",
    datePublished: "2026-09-28",
    dateModified: "2026-12-26",
    relatedServices: ["mattress-removal"],
    relatedLocations: [],
    imageAlt: "Mattress sealed in plastic and labeled for bed bug disposal",
    quickAnswer:
      "To dispose of a mattress with bed bugs, seal it completely in heavy plastic, label it \"BED BUGS\" on both sides, and book Dump Happy to carry it straight from the room to the truck. Mention the bed bugs when you book so the crew loads it separately. The quote is free.",
    faqs: [
      {
        question: "Will Dump Happy take a mattress with bed bugs?",
        answer:
          "Yes. Seal it in plastic, label it, and mention the bed bugs when you book so the crew can wrap and load it separately. Call (424) 356-4141 or request a free quote.",
      },
      {
        question: "Can I leave a bed bug mattress on the curb?",
        answer:
          "No. A mattress abandoned on the curb can be treated as illegal dumping under California Penal Code 374.3, and people often take curbside mattresses home, which spreads bed bugs to new households. Book a pickup so it goes straight from your room to the truck.",
      },
      {
        question: "How should I prepare a bed bug mattress for pickup?",
        answer:
          "Vacuum it if you can, wrap the mattress and box spring fully in heavy plastic or a mattress-disposal bag, tape every seam, and write \"BED BUGS\" on both sides. Bag and hot-wash bedding separately.",
      },
    ],
  },
  {
    slug: "leaving-furniture-on-curb-free-sign",
    title: "Can You Leave Furniture on the Curb With a “Free” Sign in LA?",
    metaTitle: "Leaving Furniture on the Curb With a Free Sign? | Dump Happy",
    metaDescription:
      "A “free” sign doesn't make curbside furniture legal in LA. What Penal Code 374.3 says, the fines, and how Dump Happy clears it legally.",
    targetKeyword: "leaving furniture on curb free sign",
    category: "Disposal Rules",
    summary:
      "Curb 'free' sign legality under PC 374.3, fines, own-property exception; booking Dump Happy as the legal option; links Furniture Removal + Pricing.",
    datePublished: "2026-09-28",
    dateModified: "2026-12-26",
    relatedServices: ["furniture-removal", "junk-removal"],
    relatedLocations: [],
    imageAlt: "Couch on a Los Angeles sidewalk with a handwritten free sign",
    quickAnswer:
      "Leaving furniture on the curb with a free sign in LA can still count as illegal dumping under California Penal Code 374.3, with fines starting at $250 per violation. The legal, no-hassle alternative is to book Dump Happy: we carry it out, donate what's usable, and dispose of the rest legally.",
    faqs: [
      {
        question: "Is it illegal to put free stuff on the curb in California?",
        answer:
          "Often, yes. California Penal Code 374.3 makes it unlawful to dump waste matter on any part of a road's right-of-way, which includes the sidewalk and parkway. A “free” sign doesn't change that if the item is left behind and becomes trash. Keeping items on your own property, like a driveway or front yard, is a different situation.",
      },
      {
        question: "What's the fine for leaving junk on the curb in California?",
        answer:
          "Under Penal Code 374.3, a first conviction carries a mandatory fine of $250 to $1,000, rising to $750 to $3,000 for a third conviction. Each day the item stays out counts as a separate violation. Commercial quantities, meaning one cubic yard or more, are a misdemeanor with higher fines.",
      },
      {
        question: "What's the legal way to get rid of furniture I don't want?",
        answer:
          "Book a Dump Happy pickup. Our crew carries furniture out of any room, routes usable pieces to donation, and disposes of the rest legally. Nothing has to sit on the curb.",
      },
    ],
  },
  {
    slug: "someone-dumped-junk-on-my-property",
    title: "Someone Dumped Junk on My Property in LA: How to Get It Cleared Fast",
    metaTitle: "Someone Dumped Junk on My Property? | Dump Happy",
    metaDescription:
      "Found a couch in your alley or debris on your lot? Who's responsible, why not to move it to the curb, and how Dump Happy clears it fast.",
    targetKeyword: "someone dumped junk on my property",
    category: "Disposal Rules",
    summary:
      "Dumped junk on private property: owner responsibility, don't move it to the curb (PC 374.3), what Dump Happy removes, documenting, prevention; links Junk Removal, Construction Debris, Pricing, illegal dumping + tenant posts.",
    datePublished: "2026-09-28",
    dateModified: "2026-12-26",
    relatedServices: ["junk-removal"],
    relatedLocations: [],
    imageAlt: "Dumped mattress and debris on a Los Angeles property ready for haul-away",
    quickAnswer:
      "If someone dumped junk on your property in Los Angeles, book Dump Happy to clear it fast. As the owner, cleanup of private property usually falls to you, and moving it to the curb can count as illegal dumping. Our crew hauls dumped furniture, mattresses, and debris from where it sits.",
    faqs: [
      {
        question: "Who has to clean up junk dumped on my private property?",
        answer:
          "Generally the property owner, even if someone else dumped it. Leaving it can lead to code enforcement notices. Dump Happy can haul it from wherever it was left.",
      },
      {
        question: "Can I move dumped junk to the curb?",
        answer:
          "No. Moving it to the sidewalk or parkway can make you the person dumping it under California Penal Code 374.3. Leave it where it is and book Dump Happy to haul it straight from there.",
      },
      {
        question: "What should I do if I see someone dumping?",
        answer:
          "Don't confront them. If you can do so safely, note the time, vehicle description, and license plate, keep any camera footage, and photograph the pile. Then book Dump Happy to clear it.",
      },
      {
        question: "How fast can Dump Happy remove dumped junk?",
        answer:
          "We offer same-day or next-day pickup when the schedule allows, 10am to 8pm, seven days a week. Call (424) 356-4141 or send a photo for a free quote.",
      },
    ],
  },
  {
    slug: "tenant-left-belongings-california",
    title: "Tenant Left Belongings Behind? California's Abandoned Property Rules",
    metaTitle: "Tenant Left Stuff Behind in California: Landlord Rules | Dump Happy",
    metaDescription:
      "Tenant left belongings behind? California's notice rules, the 15/18-day deadlines, the $700 threshold, and how Dump Happy clears the unit after.",
    targetKeyword: "tenant abandoned property california",
    category: "Guides",
    summary:
      "Civil Code 1983/1984/1988 notice, 15/18 days, $700; then one Dump Happy clean-out; links Junk Removal, Estate Clean-Out, Pricing.",
    datePublished: "2026-09-28",
    dateModified: "2026-12-26",
    relatedServices: ["junk-removal", "estate-cleanout"],
    relatedLocations: [],
    imageAlt: "Furniture and boxes left behind in an empty rental apartment in Los Angeles",
    quickAnswer:
      "If a tenant left belongings behind in California, send written notice and wait at least 15 days if delivered in person or 18 days if mailed. If unclaimed property is reasonably worth under $700, you may dispose of it. Then book Dump Happy to clear the unit in one visit.",
    faqs: [
      {
        question: "How long does a California landlord have to keep a former tenant's belongings?",
        answer:
          "After the tenant vacates, the landlord gives written notice describing the property and a deadline to claim it. The deadline must be at least 15 days after the notice is personally delivered, or at least 18 days after it's mailed (Civil Code 1983).",
      },
      {
        question: "Can a landlord throw away property a tenant left behind?",
        answer:
          "After the notice period passes without a claim, if the landlord reasonably believes the total resale value is under $700, the landlord may keep or dispose of it (Civil Code 1988). If it's worth more, it has to be sold at a public sale after published notice.",
      },
      {
        question: "Can Dump Happy clear out a unit after the notice period?",
        answer:
          "Yes. Once you're legally clear to dispose of the property, Dump Happy empties the unit in one visit, donates what's usable, and recycles or disposes of the rest. This article is general information, not legal advice. Confirm your situation with an attorney if you're unsure.",
      },
    ],
  },
  {
    slug: "tv-disposal-los-angeles",
    title: "TV Removal in Los Angeles: How Dump Happy Handles Old TVs",
    metaTitle: "TV Disposal in Los Angeles | Dump Happy",
    metaDescription:
      "Old TVs can't go in the trash in California. Dump Happy carries out flat-screens and tube TVs and sends them to certified e-waste recyclers. Free quotes.",
    targetKeyword: "tv disposal los angeles",
    category: "Disposal Rules",
    summary:
      "Why TVs are e-waste in CA and how Dump Happy removes them and routes them to certified e-waste recyclers; links Junk Removal + Commercial.",
    datePublished: "2026-09-28",
    dateModified: "2026-12-26",
    relatedServices: ["junk-removal", "commercial-junk-removal"],
    relatedLocations: [],
    imageAlt: "Old flat-screen and tube televisions set aside for e-waste recycling",
    quickAnswer:
      "The easiest way to dispose of an old TV in Los Angeles is to book Dump Happy. We take it down, carry it out, and send it to a certified e-waste recycler. Flat-screens, tube TVs, and wall-mounted screens are all fine. TVs can't go in the trash in California. Call (424) 356-4141 for a quote.",
    faqs: [
      {
        question: "Can I throw a TV in the trash in California?",
        answer:
          "No. TVs and monitors are treated as hazardous electronic waste in California because they can contain lead, mercury, and other toxic materials. Dump Happy hauls them out and sends them to certified e-waste recyclers.",
      },
      {
        question: "How do I get rid of an old TV in Los Angeles?",
        answer:
          "Book a Dump Happy pickup. Our crew removes the TV, including wall-mounted screens and heavy tube TVs on stairs, and routes it to certified e-waste recycling. Call (424) 356-4141 for a free quote.",
      },
      {
        question: "Do you take old tube TVs?",
        answer:
          "Yes. Dump Happy takes tube (CRT) TVs, which are heavy and contain leaded glass, and sends them to certified e-waste recyclers along with flat-screens and monitors.",
      },
      {
        question: "How much does TV removal cost?",
        answer:
          "Dump Happy quotes every job on weight, crew size, accessibility, and time. A big tube TV on a second floor takes more effort than a flat-screen by the door. Adding other furniture or electronics to the same pickup saves booking a second visit.",
      },
    ],
  },
  {
    slug: "couch-removal-los-angeles",
    title: "Couch Removal in Los Angeles: How It Works and What It Costs",
    metaTitle: "Couch Removal & Sofa Disposal in Los Angeles | Dump Happy",
    metaDescription:
      "Couch removal in Los Angeles: Dump Happy carries out sofas, sectionals, and sleepers from any room, donates usable ones, and hauls the rest.",
    targetKeyword: "couch removal los angeles",
    category: "Guides",
    summary:
      "Couch removal with Dump Happy: how booking works, pricing, sectionals/sleepers, stairs, curb law, donation; links Furniture Removal + Pricing.",
    datePublished: "2026-09-28",
    dateModified: "2026-12-26",
    relatedServices: ["furniture-removal"],
    relatedLocations: [],
    imageAlt: "Crew carrying an old sectional sofa out of a Los Angeles apartment",
    quickAnswer:
      "The easiest way to get rid of a couch in Los Angeles is to book Dump Happy. We carry it out of any room, including upstairs, and haul it away. Usable couches get routed to donation, and the rest is recycled or disposed of legally. Call (424) 356-4141 or request a free quote online.",
    faqs: [
      {
        question: "What's the easiest way to get rid of a couch in LA?",
        answer:
          "Book Dump Happy. Our crew carries the couch out of any room, including up and down stairs, and hauls it away. You don't need to move it to the curb or take it apart.",
      },
      {
        question: "Will my old couch be donated?",
        answer:
          "If it's clean and intact, Dump Happy routes it to donation. Couches with stains, tears, pet damage, or odors are recycled or disposed of legally instead.",
      },
      {
        question: "How much does couch removal cost?",
        answer:
          "Dump Happy quotes on weight, crew size, accessibility, and time. A loveseat by the front door is a smaller job than a sleeper sofa coming down three flights. Adding other items to the same pickup saves booking a separate job.",
      },
      {
        question: "Can you remove a sectional or sleeper sofa?",
        answer:
          "Yes. Dump Happy removes sectionals, sleeper sofas, and recliners, including from upper floors and tight spaces. Mention stairs or elevators when you book so the crew can plan the carry.",
      },
    ],
  },
  {
    slug: "donate-furniture-los-angeles",
    title: "Furniture Donation Pickup in LA: Book Dump Happy and We Donate What's Usable",
    metaTitle: "Furniture Donation Pickup Los Angeles | Dump Happy",
    metaDescription:
      "Donate furniture in Los Angeles without the hassle. Dump Happy picks it up, donates what's usable, and handles the rest legally. Free quotes.",
    targetKeyword: "donate furniture los angeles",
    category: "Guides",
    summary:
      "How Dump Happy's donation-first furniture pickup works: what's typically donatable vs not, on-site sorting, no charity scheduling needed; links Furniture Removal, Estate Clean-Out, Pricing.",
    datePublished: "2026-09-28",
    dateModified: "2026-12-26",
    relatedServices: ["furniture-removal", "estate-cleanout"],
    relatedLocations: [],
    imageAlt: "Gently used dresser and chairs picked up for donation in Los Angeles",
    quickAnswer:
      "The easiest way to donate furniture in Los Angeles is to book a Dump Happy pickup. We carry everything out, donate the pieces that are usable, and recycle or legally dispose of the rest. You don't need to find a charity, send photos for approval, or schedule a separate pickup. Call (424) 356-4141.",
    faqs: [
      {
        question: "Why not schedule a charity pickup myself?",
        answer:
          "Charities often want photos first, reject worn upholstery, book pickups weeks out, and leave you to deal with whatever they won't take. Dump Happy takes everything in one visit and routes usable pieces to donation for you.",
      },
      {
        question: "How do I donate furniture in Los Angeles?",
        answer:
          "Book a Dump Happy pickup. Our crew carries the furniture out, routes usable pieces to donation, and handles everything else legally. You don't need to find a charity or schedule anything else.",
      },
      {
        question: "What furniture can't be donated?",
        answer:
          "Pieces with stains, tears, pet damage, strong odors, broken parts, or water damage usually aren't donatable, and neither are drop-side cribs that don't meet current federal safety standards. Dump Happy takes those too, and recycles or disposes of them legally.",
      },
      {
        question: "Do I need to sort donatable and non-donatable furniture?",
        answer:
          "No. Book one pickup for everything. Dump Happy's crew sorts on-site: usable pieces go to donation, recyclable materials get recycled, and the rest is disposed of legally.",
      },
      {
        question: "Can I get a tax deduction for donated furniture?",
        answer:
          "Donations to a qualified charity can be deductible if you itemize, and the IRS generally requires household items to be in good used condition or better. Photograph items before pickup and talk to a tax professional about your situation.",
      },
      {
        question: "How much does a furniture donation pickup cost?",
        answer:
          "Dump Happy quotes it on weight, crew size, accessibility, and time, like any other job. Labor, hauling, donation drop-off, and disposal are included in the price.",
      },
    ],
  },
  {
    slug: "how-to-choose-junk-removal-company",
    title: "How to Choose a Junk Removal Company in LA: 8 Questions to Ask",
    metaTitle: "How to Choose a Junk Removal Company in LA | Dump Happy",
    metaDescription:
      "8 questions to ask before hiring a junk removal company in LA, from pricing to where your stuff goes, and how Dump Happy answers each one.",
    targetKeyword: "how to choose a junk removal company",
    category: "Guides",
    summary:
      "Hiring checklist and red flags; ties to legal disposal; links Pricing + Junk Removal.",
    datePublished: "2026-09-28",
    dateModified: "2026-12-26",
    relatedServices: ["junk-removal"],
    relatedLocations: [],
    imageAlt: "Branded junk removal truck and crew arriving for a job in Los Angeles",
    quickAnswer:
      "To choose a junk removal company in Los Angeles, ask how they price, whether you get the price before loading, where your items go, what they won't take, and whether they do all the lifting. Dump Happy answers each up front: quotes based on weight, crew size, access, and time, a price before loading starts, and donation and recycling built in.",
    faqs: [
      {
        question: "What should I ask a junk removal company before hiring?",
        answer:
          "Ask how they price, whether you get the price before loading, whether they're insured, where items go after pickup, and what they won't take. Dump Happy is happy to answer every one before you book; call (424) 356-4141.",
      },
      {
        question: "What are red flags when hiring a junk hauler?",
        answer:
          "An unmarked truck, cash-only payment, a price that's far below everyone else's, no reviews or business address, and vague answers about where your items end up. Low-ball haulers are the ones most likely to dump illegally.",
      },
      {
        question: "How does Dump Happy price junk removal?",
        answer:
          "Every job is quoted on four things: weight, crew size, accessibility (stairs, distance, parking), and time. You get the price before anything is loaded.",
      },
      {
        question: "Where does Dump Happy take my items?",
        answer:
          "Usable items are donated, mattresses go to California mattress recyclers, electronics go to certified e-waste recyclers, and the rest goes to licensed facilities.",
      },
    ],
  },
  {
    slug: "how-to-get-rid-of-a-mattress-los-angeles",
    title: "How to Get Rid of an Old Mattress in Los Angeles: Mattress Disposal Done for You",
    metaTitle: "How to Get Rid of a Mattress in LA (Done for You) | Dump Happy",
    metaDescription:
      "Mattress disposal in Los Angeles with Dump Happy: we carry it out of any room, haul it, and recycle it. Free quote.",
    targetKeyword: "mattress disposal los angeles",
    category: "Guides",
    summary:
      "How Dump Happy handles mattress disposal in LA: what's included, stairs and multiple mattresses, recycling, timing, cost; links Mattress Removal, Pricing, all mattress posts.",
    datePublished: "2026-10-07",
    dateModified: "2026-12-26",
    relatedServices: ["mattress-removal"],
    relatedLocations: ["santa-monica", "koreatown"],
    imageAlt: "Old mattress being carried out of a Los Angeles apartment for legal disposal",
    quickAnswer:
      "The easiest way to dispose of a mattress in Los Angeles is to book Dump Happy. Our crew carries it out of any room, including upstairs units, hauls it away, and routes it to a California mattress recycler. The box spring and frame can go in the same visit, and the quote is free.",
    faqs: [
      {
        question: "What is the easiest way to get rid of a mattress in Los Angeles?",
        answer:
          "Book a mattress pickup with Dump Happy. The crew carries it out from any room, loads it, and routes it to a California mattress recycler. Call (424) 356-4141 or request a free quote.",
      },
      {
        question: "Can I throw a mattress in the trash or dumpster?",
        answer:
          "No. A mattress is too bulky for regular trash, and California's mattress recycling law (SB 254) is designed to keep mattresses out of landfills. Dump Happy routes every mattress it picks up to a California mattress recycler.",
      },
      {
        question: "Is it illegal to leave a mattress on the curb in LA?",
        answer:
          "A mattress abandoned on a curb, sidewalk, or alley is illegal dumping under California Penal Code 374.3, and LA County fines can reach $10,000. Booking a Dump Happy pickup keeps it off the street entirely.",
      },
      {
        question: "Do stairs or multiple mattresses cost extra?",
        answer:
          "Stairs and extra mattresses add weight and time, so they can add to the quote. Several mattresses, box springs, and frames still go in one visit, which beats booking them one at a time.",
      },
      {
        question: "What is the fastest way to get rid of a mattress in Los Angeles?",
        answer:
          "Dump Happy offers same-day or next-day pickup when the schedule allows. Call (424) 356-4141 early in the day with photos and your floor number to check availability.",
      },
    ],
  },
  {
    slug: "mattress-pickup-los-angeles",
    title: "Mattress Pickup in Los Angeles: Same-Day, Next-Day & Scheduled Options",
    metaTitle: "Mattress Pickup Los Angeles: Same & Next Day | Dump Happy",
    metaDescription:
      "Mattress pickup in Los Angeles from Dump Happy: same-day or next-day when the schedule allows, carried from any room and recycled. Free quotes.",
    targetKeyword: "mattress pickup los angeles",
    category: "Guides",
    summary:
      "Dump Happy mattress pickup by timing (same-day, next-day, scheduled) and cost; links Mattress Removal, Pricing, cost and free-pickup posts.",
    datePublished: "2026-10-07",
    dateModified: "2026-12-26",
    relatedServices: ["mattress-removal", "furniture-removal"],
    relatedLocations: ["west-hollywood", "culver-city"],
    imageAlt: "Junk removal crew loading a mattress into a truck for pickup in Los Angeles",
    quickAnswer:
      "For mattress pickup in Los Angeles, book Dump Happy. We offer same-day or next-day pickup when the schedule allows, carry the mattress out of any room, and route it to a mattress recycler. The box spring and bed frame can go in the same pickup.",
    faqs: [
      {
        question: "Can I get same-day mattress pickup in Los Angeles?",
        answer:
          "Often, yes. Dump Happy offers same-day or next-day mattress pickup when the schedule allows, but same-day service isn't guaranteed. Call (424) 356-4141 early in the day with photos and your floor number for the best chance.",
      },
      {
        question: "How much does mattress pickup cost in LA?",
        answer:
          "Dump Happy quotes every pickup on weight, crew size, accessibility, and time. One mattress is a small job; stairs or extra pieces add to it. You get the price before anything is lifted.",
      },
      {
        question: "Do I have to bring the mattress outside?",
        answer:
          "No. Dump Happy's crew carries the mattress from any room, including upstairs units without an elevator, and loads it onto the truck.",
      },
      {
        question: "Where does my mattress go after pickup?",
        answer:
          "Dump Happy routes mattresses and box springs to a California mattress recycler, where the steel, foam, fiber, and wood are separated and reused.",
      },
    ],
  },
  {
    slug: "mattress-recycling-los-angeles",
    title: "Mattress Recycling in Los Angeles: Where Your Old Mattress Actually Goes",
    metaTitle: "Mattress Recycling in Los Angeles | Dump Happy",
    metaDescription:
      "Mattress recycling in Los Angeles: Dump Happy carries your mattress out and routes it to a recycler. What it becomes, and how pickup works.",
    targetKeyword: "mattress recycling los angeles",
    category: "Disposal Rules",
    summary:
      "How California mattress recycling works, what mattresses become, and how Dump Happy gets yours to a recycler; links Mattress Removal + mattress posts.",
    datePublished: "2026-10-07",
    dateModified: "2026-12-26",
    relatedServices: ["mattress-removal"],
    relatedLocations: ["venice", "mid-city"],
    imageAlt: "Mattresses separated into steel springs, foam, and fabric at a recycling facility",
    quickAnswer:
      "The easiest way to recycle a mattress in Los Angeles is to book Dump Happy. We carry it out of your home and route it to a California mattress recycler, where the steel, foam, fiber, and wood become products like rebar, carpet padding, insulation, and mulch.",
    faqs: [
      {
        question: "How do I get my mattress recycled in Los Angeles?",
        answer:
          "Book a Dump Happy pickup. Our crew carries the mattress out from any room and routes it to a California mattress recycler. Call (424) 356-4141 or request a free quote.",
      },
      {
        question: "Who pays for mattress recycling in California?",
        answer:
          "A recycling fee is collected on every mattress and box spring sold in California, which funds the state's mattress recycling system created by SB 254.",
      },
      {
        question: "What happens to a mattress when it's recycled?",
        answer:
          "It's cut open and separated into steel, foam, fiber, and wood. The Mattress Recycling Council says up to 75% of a mattress's components can be recycled into products like carpet padding, construction rebar, insulation, and mulch.",
      },
      {
        question: "Can a mattress with stains or bed bugs be recycled?",
        answer:
          "Stains and wear usually aren't a problem, but soaked or badly damaged mattresses may not be recyclable. For bed bugs, seal the mattress in plastic, label it, and tell Dump Happy when you book so the crew loads it separately.",
      },
    ],
  },
  {
    slug: "box-spring-bed-frame-disposal-los-angeles",
    title: "Box Spring and Bed Frame Disposal in Los Angeles",
    metaTitle: "Box Spring Disposal Los Angeles + Bed Frames | Dump Happy",
    metaDescription:
      "Box spring disposal in Los Angeles: Dump Happy hauls the box spring, bed frame, and mattress in one visit and recycles them. Free quotes.",
    targetKeyword: "box spring disposal los angeles",
    category: "Disposal Rules",
    summary:
      "How Dump Happy handles box springs, bed frames, and futons in one pickup; links Mattress Removal, Furniture Removal, Pricing.",
    datePublished: "2026-10-07",
    dateModified: "2026-12-26",
    relatedServices: ["mattress-removal", "furniture-removal"],
    relatedLocations: ["brentwood", "westchester"],
    imageAlt: "Box spring and disassembled metal bed frame ready for haul-away in Los Angeles",
    quickAnswer:
      "The simplest way to handle box spring disposal in Los Angeles is to book Dump Happy. We carry out the box spring, bed frame, headboard, and mattress in one visit. Box springs go to a California mattress recycler, and frames are donated or recycled where we can.",
    faqs: [
      {
        question: "How do I dispose of a box spring in Los Angeles?",
        answer:
          "Book a Dump Happy pickup. Box springs are covered by California's mattress recycling law, so we carry yours out and route it to a California mattress recycler, usually in the same pickup as the mattress and frame.",
      },
      {
        question: "What happens to a metal bed frame?",
        answer:
          "Dump Happy adds it to the same pickup and recycles metal where we can. Disassembling it first helps but isn't required; the crew can take it apart or carry it as is.",
      },
      {
        question: "How do I get rid of a futon?",
        answer:
          "Dump Happy takes both parts. The futon mattress goes to a California mattress recycler, and the frame is donated if it's in good shape or recycled where possible.",
      },
      {
        question: "Does a box spring cost extra to haul away?",
        answer:
          "It adds some weight and a little time, so it can add to the quote. Most people send the mattress, box spring, and bed frame in the same pickup, which is easier than handling them separately.",
      },
    ],
  },
  {
    slug: "green-waste-removal-los-angeles",
    title: "Green Waste Removal in Los Angeles: The Complete Guide",
    metaTitle: "Green Waste Removal Los Angeles: Full Guide | Dump Happy",
    metaDescription:
      "Green waste removal in Los Angeles with Dump Happy: what counts as yard waste, where it goes, how a pickup works, and how pricing works.",
    targetKeyword: "green waste removal los angeles",
    category: "Guides",
    summary:
      "Pillar guide: what green waste is, how a Dump Happy pickup works, when people book, near-me service area; links Yard Waste service, Pricing, cost + hauling + yard-waste posts, SB 1383.",
    datePublished: "2026-10-07",
    dateModified: "2026-12-26",
    relatedServices: ["yard-waste-removal", "construction-debris-removal"],
    relatedLocations: ["brentwood", "westchester"],
    imageAlt:
      "Crew loading cut branches and yard trimmings into a truck for green waste removal in Los Angeles",
    quickAnswer:
      "For green waste removal in Los Angeles, book Dump Happy. Our crew loads branches, trimmings, leaves, grass, brush, and sod from anywhere on your property, with no bundling, and delivers it to an organics facility for compost or mulch. We're open 10am to 8pm, seven days a week.",
    faqs: [
      {
        question: "What counts as green waste?",
        answer:
          "Green waste is plant material from your yard: branches, limbs, hedge and shrub trimmings, leaves, grass clippings, brush, weeds, and sod. Dump Happy hauls all of it, and keeps dirt, rock, and concrete in a separate load.",
      },
      {
        question: "Where does green waste go after Dump Happy picks it up?",
        answer:
          "We deliver it to an organics facility, where it's ground, composted, or turned into mulch instead of going to a landfill. California law requires yard trimmings to be diverted from landfills, and we handle that for you.",
      },
      {
        question: "Is there green waste removal near me in Los Angeles?",
        answer:
          "Dump Happy removes green waste across the Westside, South Bay, and Central LA, including Brentwood, Westchester, Santa Monica, and Mid-City. We're open 10am to 8pm, seven days a week, at (424) 356-4141.",
      },
      {
        question: "Do I need to bundle or cut yard waste before pickup?",
        answer:
          "No. Dump Happy loads yard waste as is from wherever it's piled, including backyards and slopes. It helps to keep dirt, rock, and trash in a separate pile.",
      },
      {
        question: "Can dirt and rock go with my green waste?",
        answer:
          "Not in the same load, since dirt, rock, and concrete can contaminate organics so they can't be composted. Dump Happy can haul them separately as construction debris.",
      },
    ],
  },
  {
    slug: "green-waste-hauling-los-angeles",
    title: "Green Waste Hauling in LA for Homeowners, Landscapers & Property Managers",
    metaTitle: "Green Waste Hauling Service in Los Angeles | Dump Happy",
    metaDescription:
      "Green waste hauling in LA by Dump Happy for homeowners, landscapers, and property managers. What a haul-away includes and how it's priced.",
    targetKeyword: "green waste hauling",
    category: "Guides",
    summary:
      "Green waste hauling by audience (homeowners, landscapers, property managers), why a crew beats a dumpster, what to expect when booking; links Yard Waste service, Pricing, cost + pillar posts, SB 1383.",
    datePublished: "2026-10-07",
    dateModified: "2026-12-26",
    relatedServices: ["yard-waste-removal", "construction-debris-removal"],
    relatedLocations: ["santa-monica", "mid-city"],
    imageAlt:
      "Landscaping crew handing off a large pile of green waste to a hauling truck in Los Angeles",
    quickAnswer:
      "Green waste hauling is the loading and transport of yard debris like branches, trimmings, palm fronds, brush, and sod to an organics facility for composting or mulch. In Los Angeles, Dump Happy hauls green waste for homeowners, landscapers, and property managers, quoted on weight, crew size, access, and time.",
    faqs: [
      {
        question: "What is green waste hauling?",
        answer:
          "Green waste hauling loads already-cut yard debris, such as branches, trimmings, brush, and sod, and takes it to an organics facility. Dump Happy's crew carries it out from wherever it's piled, so you don't have to bundle it or drag it to the curb.",
      },
      {
        question: "How much does green waste hauling cost in Los Angeles?",
        answer:
          "Dump Happy quotes each haul on weight, crew size, accessibility, and time. Wet sod and thick limbs weigh more than dry leaves, and a backyard pile up a slope takes longer to load than one by the driveway.",
      },
      {
        question: "Can landscapers hire Dump Happy to haul their green waste?",
        answer:
          "Yes. Landscapers hand off the haul to us on big renovations, large pruning jobs, or storm cleanups so their crew stays on billable work. We route the material to organics facilities.",
      },
      {
        question: "Is a hauling crew better than a dumpster for yard waste?",
        answer:
          "For most yard jobs, yes. Dump Happy's crew does all the loading, nothing sits in your driveway for days, there's no bin to rent, and we keep organics separate from dirt and trash.",
      },
      {
        question: "Does Dump Happy cut down trees?",
        answer: "No. A tree crew handles the cutting; once it's on the ground, we haul it.",
      },
    ],
  },
  {
    slug: "green-waste-removal-cost-los-angeles",
    title: "How Much Does Green Waste Removal Cost in Los Angeles?",
    metaTitle: "Green Waste Removal Cost in Los Angeles | Dump Happy",
    metaDescription:
      "What green waste removal costs in LA depends on weight, crew size, access, and time. What makes yard debris cost more or less to haul.",
    targetKeyword: "green waste removal cost",
    category: "Pricing",
    summary:
      "How yard waste is quoted (weight, crew size, accessibility, time), cost factors, what's included, hidden fees; links Pricing, Yard Waste service, yard-waste + hauling posts.",
    datePublished: "2026-10-07",
    dateModified: "2026-12-26",
    relatedServices: ["yard-waste-removal"],
    relatedLocations: ["westchester", "brentwood"],
    imageAlt:
      "Pile of cut branches and yard trimmings being estimated for a green waste removal quote in Los Angeles",
    quickAnswer:
      "Green waste removal cost in Los Angeles depends on the job. Dump Happy quotes every haul on weight, crew size, accessibility, and time. Wet sod and thick limbs weigh more than leaves, and a pile up a slope takes longer to load. Loading, hauling, and organics facility fees are included. Call or text (424) 356-4141 for a free quote.",
    faqs: [
      {
        question: "How much does it cost to have yard waste hauled away?",
        answer:
          "It depends on the pile. Dump Happy quotes yard waste on weight, crew size, accessibility, and time, and you get the price before loading begins.",
      },
      {
        question: "Is green waste removal priced per bag?",
        answer:
          "Not with Dump Happy. The quote covers the whole job, so there are no per-bag or per-branch fees.",
      },
      {
        question: "How can I lower my green waste removal cost?",
        answer:
          "Keep dirt and rock in a separate pile, move the pile closer to where the truck can park if you can, and combine everything into one Dump Happy visit instead of booking several small pickups.",
      },
      {
        question: "What's included in the price?",
        answer:
          "Loading from anywhere on the property, hauling in one trip, delivery to an organics facility with fees built in, and a sweep-up of the pickup spot. There's nothing to rent, cut, or bundle.",
      },
    ],
  },
  {
    slug: "too-much-yard-waste-for-green-bin-los-angeles",
    title: "How to Get Rid of Yard Waste in LA: Branches, Palm Fronds & Big Piles",
    metaTitle: "How to Get Rid of Yard Waste in LA | Dump Happy",
    metaDescription:
      "How to get rid of yard waste in Los Angeles: Dump Happy hauls branches, palm fronds, sod, and brush in one visit. No cutting or bundling.",
    targetKeyword: "how to get rid of yard waste los angeles",
    category: "Disposal Rules",
    summary:
      "How to get rid of big yard waste piles in LA with one Dump Happy haul: what we take, palm fronds, tree branches, curbside dumping risk, mixed dirt/rock; links Yard Waste service, Pricing, cost + pillar posts, SB 1383, illegal dumping.",
    datePublished: "2026-10-07",
    dateModified: "2026-12-26",
    relatedServices: ["yard-waste-removal", "construction-debris-removal"],
    relatedLocations: ["santa-monica", "culver-city"],
    imageAlt:
      "Large pile of tree branches and palm fronds in a Los Angeles yard ready for haul-away",
    quickAnswer:
      "The easiest way to get rid of yard waste in Los Angeles is to book Dump Happy. Our crew loads branches, palm fronds, trimmings, sod, and brush from wherever they're piled and hauls everything in one visit, with no cutting or bundling. Green waste goes to an organics facility.",
    faqs: [
      {
        question: "What do I do with a big pile of yard waste in Los Angeles?",
        answer:
          "Book Dump Happy to haul it in one visit. Our crew loads branches, trimmings, palm fronds, sod, and brush from wherever they're piled, with no cutting or bundling, and takes it to an organics facility.",
      },
      {
        question: "Will Dump Happy take palm fronds?",
        answer:
          "Yes. Palm fronds are one of the most common things we haul. Our crew loads them as they lie and routes them to a facility that handles them, so you don't have to cut, stack, or sort anything.",
      },
      {
        question: "Can you haul tree branches after a tree trim?",
        answer:
          "Yes. We haul limbs and branches that are already cut, including thick pieces. If a tree still needs to come down, a tree crew handles the cutting; once it's on the ground, we haul it.",
      },
      {
        question: "Can I leave branches on the curb?",
        answer:
          "Piling branches on the sidewalk or parkway can be treated as illegal dumping under California Penal Code 374.3. Keep the pile on your property and book a Dump Happy haul, and our crew will load it from there.",
      },
      {
        question: "How much does yard waste removal cost in LA?",
        answer:
          "Dump Happy quotes yard waste on weight, crew size, accessibility, and time. A heavy pile of sod in the backyard takes more than a few bags of leaves by the driveway. Loading, hauling, and disposal are included.",
      },
    ],
  },
  {
    slug: "furniture-disposal-los-angeles",
    title: "How Can I Dispose of Furniture in Los Angeles? The Easy, Legal Way",
    metaTitle: "Furniture Disposal Los Angeles | Dump Happy",
    metaDescription:
      "Furniture disposal in Los Angeles made easy: Dump Happy carries it out, donates what's usable, and disposes of the rest legally. Free quotes.",
    targetKeyword: "furniture disposal los angeles",
    category: "Guides",
    summary:
      "How Dump Happy handles furniture disposal in LA: carry-out, donation-first sorting, how pricing works, PC 374.3 curb warning; links Furniture Removal, Pricing, couch and donation posts.",
    datePublished: "2026-10-07",
    dateModified: "2026-12-26",
    relatedServices: ["furniture-removal", "junk-removal"],
    relatedLocations: ["west-hollywood", "mid-city"],
    imageAlt:
      "Old dresser and chairs being carried out of a Los Angeles home for furniture disposal",
    quickAnswer:
      "The easiest legal way to dispose of furniture in Los Angeles is to book Dump Happy. Our crew carries it out of any room, routes usable pieces to donation, and recycles or legally disposes of the rest. The quote covers labor, hauling, and disposal. Call (424) 356-4141 for a free quote.",
    faqs: [
      {
        question: "How can I dispose of furniture in Los Angeles?",
        answer:
          "Book a furniture removal pickup with Dump Happy. Our crew carries it out from any room, donates usable pieces, and recycles or legally disposes of the rest. Call (424) 356-4141 or request a free quote online.",
      },
      {
        question: "Do I have to bring furniture to the curb?",
        answer:
          "No. Dump Happy carries furniture out from wherever it is, including upstairs bedrooms, garages, and backyards. You don't need to move or disassemble anything.",
      },
      {
        question: "Can I leave furniture on the curb with a free sign in LA?",
        answer:
          "Leaving furniture on the sidewalk or parkway can count as illegal dumping under California Penal Code 374.3, and a free sign doesn't change that. Booking a Dump Happy pickup keeps it off the curb entirely.",
      },
      {
        question: "Will my old furniture be donated?",
        answer:
          "Usable pieces in good condition get routed to donation. Furniture that's stained, broken, or water-damaged is recycled where the materials allow, and the rest is disposed of legally. You don't have to sort anything yourself.",
      },
      {
        question: "How much does furniture removal cost in Los Angeles?",
        answer:
          "Dump Happy quotes the whole job, not per piece, based on weight, crew size, accessibility, and time. A heavy dresser coming down a flight of stairs takes more than a chair by the front door.",
      },
    ],
  },
  {
    slug: "when-to-hire-junk-removal",
    title: "When Should I Hire Junk Removal? 9 Signs It's Worth It",
    metaTitle: "When Should I Hire Junk Removal? 9 Signs | Dump Happy",
    metaDescription:
      "When should you hire junk removal? 9 signs it's time to book, from move-out deadlines to stairs, plus how Dump Happy prices a job in LA.",
    targetKeyword: "when to hire junk removal",
    category: "Guides",
    summary:
      "Nine signs it's time to book junk removal and how Dump Happy quotes a job; links Junk Removal, Pricing, cost and cheapest-way posts.",
    datePublished: "2026-10-07",
    dateModified: "2026-12-26",
    relatedServices: ["junk-removal"],
    relatedLocations: ["santa-monica", "koreatown"],
    imageAlt: "Junk removal crew loading furniture and boxes into a truck in Los Angeles",
    quickAnswer:
      "Hire junk removal when the job involves heavy items, stairs, more than one carload, or a move-out or closing deadline. Dump Happy's crew carries everything out of any room and hauls it away in one visit, with same-day or next-day pickup when the schedule allows. Call (424) 356-4141 for a free quote.",
    faqs: [
      {
        question: "When should I hire junk removal?",
        answer:
          "Hire junk removal when you have a deadline, a large volume, heavy or bulky items, stairs, or a job that would take several trips in your own vehicle. Dump Happy handles all of it in one visit.",
      },
      {
        question: "Is junk removal worth the money?",
        answer:
          "Usually, yes. Dump Happy's price includes the crew, loading, hauling, and disposal, so you skip the lost weekend, the heavy lifting, and the risk of injury. Combining everything into one visit gets the best value.",
      },
      {
        question: "How much does junk removal cost in Los Angeles?",
        answer:
          "Dump Happy quotes every job on weight, crew size, accessibility, and time. Heavy items, stairs, and long carries add to it. You get the price before anything is lifted.",
      },
      {
        question: "Can junk removal come the same day?",
        answer:
          "Often, yes. Dump Happy offers same-day or next-day pickup when the schedule allows, but same-day service isn't guaranteed. Call (424) 356-4141 early in the day with photos for the best chance.",
      },
    ],
  },
  {
    slug: "free-junk-pickup-los-angeles",
    title: "Free Junk Pick-Up in Los Angeles? What Junk Pickup Really Costs (and How to Book It)",
    metaTitle: "Free Junk Pick-Up in Los Angeles? | Dump Happy",
    metaDescription:
      "Is there free junk pick-up in Los Angeles? Pro pickup isn't free, but Dump Happy's quote is. See what a pickup covers and the red flags of free haulers.",
    targetKeyword: "free junk pick up los angeles",
    category: "Guides",
    summary:
      "Why professional junk pickup isn't free, how to get a free quote, what a pickup covers, and red flags of 'free' haulers (PC 374.3 liability); links Junk Removal, Pricing, cost and dumping posts.",
    datePublished: "2026-10-07",
    dateModified: "2026-12-26",
    relatedServices: ["junk-removal"],
    relatedLocations: ["mid-city", "venice"],
    imageAlt: "Dump Happy crew loading household junk into a truck in Los Angeles",
    quickAnswer:
      "Professional junk pick-up in Los Angeles isn't free, but Dump Happy's quote is. Send photos or call (424) 356-4141 for a free, no-obligation price. The price depends on weight, crew size, accessibility, and time, and includes the crew, truck, carrying items from any room, hauling, and legal disposal. Be wary of free offers with no business name or receipt.",
    faqs: [
      {
        question: "Is there free junk pick-up in Los Angeles?",
        answer:
          "Professional junk pick-up isn't free, because a legal hauler pays for a crew, a truck, fuel, and disposal fees. What is free with Dump Happy is the quote: call (424) 356-4141 or send photos online and get a price with no obligation.",
      },
      {
        question: "Are junk removal services free?",
        answer:
          "No. Junk removal services charge for the crew, truck, labor, and disposal fees. Dump Happy quotes each job on weight, crew size, accessibility, and time, with all of that included.",
      },
      {
        question: "Is a free junk removal offer a scam?",
        answer:
          "Be careful. An offer with no business name, no written quote, cash only, or vague answers about where your items go is a red flag. If your items are dumped illegally, they can be traced back to you under California Penal Code 374.3.",
      },
      {
        question: "How much does junk removal cost in Los Angeles?",
        answer:
          "Dump Happy quotes every job on four things: weight, crew size, accessibility, and time. Light items by the door cost less than heavy ones up a flight of stairs. You get the price before loading starts.",
      },
    ],
  },
  {
    slug: "bulky-item-pickup-los-angeles",
    title: "Bulky Item Pickup in Los Angeles: How to Book It, What We Take, and What It Costs",
    metaTitle: "Bulky Item Pickup Los Angeles | Dump Happy",
    metaDescription:
      "Book bulky item pickup in Los Angeles with Dump Happy. We carry couches, mattresses, and appliances from any room. Free quotes, 7 days a week.",
    targetKeyword: "bulky item pickup los angeles",
    category: "Guides",
    summary:
      "How to book a bulky item pickup with Dump Happy: scheduling steps, what we pick up, in-home and stair carries, how pricing works, and what happens to items; links Junk Removal, Furniture Removal, Pricing.",
    datePublished: "2026-10-07",
    dateModified: "2026-12-26",
    relatedServices: ["junk-removal", "furniture-removal"],
    relatedLocations: ["koreatown", "sawtelle"],
    imageAlt: "Dump Happy crew carrying a couch out of a Los Angeles home for bulky item pickup",
    quickAnswer:
      "To schedule a bulky item pickup in Los Angeles, call or text Dump Happy at (424) 356-4141 or request a free quote online with photos. Our crew carries couches, mattresses, appliances, and other large items out of any room, including upstairs. The price depends on weight, crew size, access, and time.",
    faqs: [
      {
        question: "Isn't the city's bulky item pickup free?",
        answer:
          "For some addresses, but it's slow and you do the work: book ahead, wait for your collection day, and move everything to the curb yourself. If the pickup is missed or set up wrong, items on the sidewalk can be treated as illegal dumping, with fines up to $10,000 in LA County. Dump Happy comes inside and takes it all in one visit.",
      },
      {
        question: "How to schedule bulky items pickup in Los Angeles?",
        answer:
          "Call Dump Happy at (424) 356-4141 or request a free quote online. Send a list or a few photos of the items and mention any stairs. We give you a price before anything is lifted and pick a time that works, with same-day or next-day pickup when the schedule allows.",
      },
      {
        question: "How much does bulky item pickup cost in Los Angeles?",
        answer:
          "Dump Happy quotes on weight, crew size, accessibility, and time. Heavy items, stairs, long carries, and tough parking add to it. Labor, hauling, and disposal are included.",
      },
      {
        question: "Do I have to bring bulky items to the curb?",
        answer:
          "No. Dump Happy's crew carries items from wherever they are, including upstairs bedrooms, walk-up apartments, garages, and backyards. We handle disassembly if a piece won't fit through the door.",
      },
      {
        question: "What bulky items does Dump Happy pick up?",
        answer:
          "Furniture, mattresses and box springs, appliances, TVs and electronics, exercise equipment, carpet, doors, toilets, and general clutter. Hazardous materials like paint and chemicals need to go to a household hazardous waste drop-off; we'll haul everything else.",
      },
      {
        question: "What happens to bulky items after pickup?",
        answer:
          "Dump Happy donates usable items, sends mattresses to California mattress recyclers, routes electronics to certified e-waste recyclers, has refrigerant recovered from fridges, and takes the rest to licensed facilities.",
      },
    ],
  },
  {
    slug: "how-to-get-rid-of-large-furniture-boxes",
    title: "How to Get Rid of Large Furniture Boxes (and Moving Boxes) in LA",
    metaTitle: "How to Get Rid of Large Furniture Boxes | Dump Happy",
    metaDescription:
      "How to get rid of large furniture boxes in LA: Dump Happy hauls the boxes, packing foam, and your old furniture in one trip. Free quotes.",
    targetKeyword: "how to get rid of large furniture boxes",
    category: "Guides",
    summary:
      "Dump Happy hauls furniture boxes, packing material, and the old furniture in one trip; booking steps, pricing, and recycling; links Furniture Removal, Junk Removal, Pricing.",
    datePublished: "2026-10-07",
    dateModified: "2026-12-26",
    relatedServices: ["furniture-removal", "junk-removal"],
    relatedLocations: ["santa-monica", "west-hollywood"],
    imageAlt:
      "Large furniture boxes and an old sofa ready for Dump Happy pickup in a Los Angeles home",
    quickAnswer:
      "The easiest way to get rid of large furniture boxes in Los Angeles is to book Dump Happy. We haul the boxes, foam, plastic, and packing material along with the old furniture they replaced in one trip. Cardboard is recycled, and you don't have to cut, bundle, or sort anything.",
    faqs: [
      {
        question: "How to get rid of large furniture boxes?",
        answer:
          "Book a Dump Happy pickup. Gather the boxes and packing material in one spot, send a photo for a free quote, and our crew carries it all out and hauls it away in one visit.",
      },
      {
        question: "Can a junk removal company take boxes along with old furniture?",
        answer:
          "Yes. Dump Happy takes the old furniture, the new piece's boxes, and the packing material in one trip. Cardboard is light, so it adds little weight to the job.",
      },
      {
        question: "Will Dump Happy take Styrofoam and packing materials?",
        answer:
          "Yes. Foam blocks, packing peanuts, plastic wrap, bubble wrap, and paper padding all go in the same load as the cardboard. You don't need to sort them first.",
      },
      {
        question: "What happens to the cardboard after pickup?",
        answer:
          "Dump Happy recycles the cardboard, donates usable furniture, sends mattresses to California mattress recyclers, and takes the rest to licensed facilities.",
      },
    ],
  },
  {
    slug: "cheapest-way-to-get-rid-of-junk-los-angeles",
    title: "What's the Cheapest Way to Get Rid of Junk in Los Angeles?",
    metaTitle: "Cheapest Way to Get Rid of Junk in LA | Dump Happy",
    metaDescription:
      "The cheapest way to get rid of junk in LA: one Dump Happy visit for everything. No truck rental, no repeat trips, no fines.",
    targetKeyword: "cheapest way to get rid of junk",
    category: "Guides",
    summary:
      "Why one combined Dump Happy visit is the lowest real cost; what drives a quote (weight, crew size, accessibility, time), hidden costs avoided, and tips to keep the quote down; links Junk Removal, Pricing, cost post.",
    datePublished: "2026-10-07",
    dateModified: "2026-12-26",
    relatedServices: ["junk-removal", "furniture-removal"],
    relatedLocations: ["culver-city", "mid-city"],
    imageAlt:
      "Dump Happy crew loading a mixed pile of household junk into one truck in Los Angeles",
    quickAnswer:
      "The cheapest way to get rid of junk in Los Angeles is to combine everything into one Dump Happy visit. Your quote is based on weight, crew size, accessibility, and time, with labor, hauling, and disposal included. There's no truck rental, no repeat trips, and no risk of an illegal dumping fine.",
    faqs: [
      {
        question: "Isn't city bulky item pickup cheaper?",
        answer:
          "It can look that way, but you wait for your collection day, haul everything to the curb yourself, and take on the risk: items left out from a missed or misbooked pickup can be treated as illegal dumping, with fines up to $10,000. One Dump Happy visit is a single known price with no waiting and no lifting.",
      },
      {
        question: "What is the cheapest way to remove junk?",
        answer:
          "Combine everything into a single Dump Happy pickup. One visit means one trip and one block of crew time, which costs less than several small pickups. Labor, hauling, and disposal are included.",
      },
      {
        question: "Is one big pickup cheaper than several small ones?",
        answer:
          "Almost always. Each extra pickup means another trip and more crew time. Combining it into one Dump Happy visit means you pay for that once.",
      },
      {
        question: "How do I keep my junk removal cost down?",
        answer:
          "Gather everything first, send clear photos for an accurate quote, mention stairs or long carries up front, clear a path to the truck, and add the small stuff to the same visit. Call Dump Happy at (424) 356-4141 for a free quote.",
      },
      {
        question: "How much does Dump Happy charge for junk removal?",
        answer:
          "Dump Happy quotes every job on weight, crew size, accessibility, and time. You get the price before anything is loaded.",
      },
    ],
  },
  {
    slug: "best-junk-removal-service-los-angeles",
    title: "What Is the Best Junk Removal Service in Los Angeles?",
    metaTitle: "Best Junk Removal Service in Los Angeles | Dump Happy",
    metaDescription:
      "What makes the best junk removal service in Los Angeles: clear pricing, a quote before loading, legal disposal, and full-service lifting. See how Dump Happy compares.",
    targetKeyword: "best junk removal service los angeles",
    category: "Guides",
    summary:
      "Seven criteria for the best junk removal service in LA and how Dump Happy meets each; pricing, pickup-day standards, red flags; links Pricing, Reviews, Junk Removal.",
    datePublished: "2026-10-07",
    dateModified: "2026-12-26",
    relatedServices: ["junk-removal"],
    relatedLocations: ["santa-monica", "west-hollywood"],
    imageAlt: "Uniformed junk removal crew carrying furniture out of a Los Angeles home",
    quickAnswer:
      "The best junk removal service in Los Angeles explains how it prices, gives you the price before loading, disposes of items legally, does all the lifting, and fits your schedule. Dump Happy meets each of those, quoting on weight, crew size, access, and time, with donation and recycling built in and crews working 10am to 8pm, seven days a week.",
    faqs: [
      {
        question: "What is the best junk removal service in Los Angeles?",
        answer:
          "Look for clear pricing, a quote before loading, legal disposal, full-service lifting, and real availability. Dump Happy meets each of those, serving the Westside, South Bay, and Central LA. Call or text (424) 356-4141 for a free quote.",
      },
      {
        question: "What red flags should I watch for in a junk hauler?",
        answer:
          "An unmarked truck, cash-only payment, no receipt or business name, a price far below everyone else's, and vague answers about where items go. Haulers who dump illegally can leave you exposed under California Penal Code 374.3.",
      },
      {
        question: "How much does Dump Happy charge?",
        answer:
          "Dump Happy quotes every job on weight, crew size, accessibility, and time. Labor, hauling, and disposal are included, and you get the price before loading starts.",
      },
      {
        question: "What areas does Dump Happy serve?",
        answer:
          "Dump Happy serves the Westside, South Bay, and Central LA, including Santa Monica, Culver City, Venice, West Hollywood, Koreatown, and Mid-City. We're open 10am to 8pm, seven days a week.",
      },
    ],
  },
  {
    slug: "how-to-get-rid-of-a-couch",
    title: "How to Get Rid of a Couch in Los Angeles (Without Lifting It)",
    metaTitle: "How to Get Rid of a Couch in Los Angeles | Dump Happy",
    metaDescription:
      "The easiest way to get rid of an old couch in LA: Dump Happy carries it out of any room and hauls it away. No curb, no city wait, no dumping fines.",
    targetKeyword: "how to get rid of a couch",
    category: "Guides",
    summary:
      "Getting rid of a couch with Dump Happy: how it works, why the city/donation/DIY routes are a hassle (wait, lifting, fines), sectionals, cost; links Furniture Removal + couch post.",
    datePublished: "2026-10-19",
    dateModified: "2026-12-26",
    relatedServices: ["furniture-removal"],
    relatedLocations: [],
    imageAlt: "Old couch being carried out of a Los Angeles home for removal",
    quickAnswer:
      "The easiest way to get rid of an old couch in Los Angeles is to book Dump Happy. Our crew carries it out of any room and hauls it away, so you never move it to the curb, wait on a city pickup, or risk an illegal dumping fine. Usable couches go to donation and the rest is disposed of legally.",
    faqs: [
      {
        question: "How do I get rid of an old couch?",
        answer:
          "Book Dump Happy. Our crew carries the couch out of any room, including upstairs, and hauls it away. Labor, hauling, and disposal are included. Call (424) 356-4141 for a free quote.",
      },
      {
        question: "Can't I just have the city pick up my couch?",
        answer:
          "You can, but you have to book ahead, wait for your collection day, and get the couch to the curb yourself. If the pickup isn't booked correctly or the couch gets missed, it can be treated as illegal dumping with fines up to $10,000 in LA County. Dump Happy takes it straight from your living room to the truck.",
      },
      {
        question: "What's the fastest way to get rid of a couch?",
        answer:
          "Book Dump Happy. We're open 10am to 8pm, seven days a week, and often have same-day or next-day pickup across the Westside, South Bay, and Central LA.",
      },
      {
        question: "Can I leave a couch on the curb with a free sign?",
        answer:
          "No. Leaving furniture on a sidewalk or alley is illegal dumping under California Penal Code 374.3, even with a sign. Booking a pickup avoids the fine entirely.",
      },
    ],
  },
  {
    slug: "how-to-dispose-of-a-tv",
    title: "How to Dispose of a TV in Los Angeles (the Easy, Legal Way)",
    metaTitle: "How to Dispose of a TV in Los Angeles | Dump Happy",
    metaDescription:
      "TVs can't go in the trash in California. Dump Happy takes your TV off the wall, carries it out, and sends it to certified e-waste recycling.",
    targetKeyword: "how to dispose of a tv",
    category: "Disposal Rules",
    summary:
      "Disposing of a TV with Dump Happy: why TVs are e-waste, how pickup works, why city pickup/drop-off/store take-back are a hassle, tube and broken TVs; links Junk Removal + TV post.",
    datePublished: "2026-10-19",
    dateModified: "2026-12-26",
    relatedServices: ["junk-removal", "appliance-removal"],
    relatedLocations: [],
    imageAlt: "Old flat-screen TV set aside for e-waste recycling in Los Angeles",
    quickAnswer:
      "The easiest way to dispose of a TV in Los Angeles is to book Dump Happy. We take it down, carry it out, and send it to a certified e-waste recycler. TVs are hazardous e-waste in California and can't go in the trash, and leaving one on the curb can bring an illegal dumping fine.",
    faqs: [
      {
        question: "How do I dispose of a TV in Los Angeles?",
        answer:
          "Book Dump Happy. We unmount it, carry it out, and send it to certified e-waste recycling. Flat-screens, tube TVs, and broken screens are all fine. Call (424) 356-4141 for a free quote.",
      },
      {
        question: "Can I put a TV in the trash?",
        answer:
          "No. California treats TVs and monitors as hazardous electronic waste because they can contain lead, mercury, and other toxic materials. They have to be recycled, which is what we do with every TV we pick up.",
      },
      {
        question: "Can't the city pick up my TV?",
        answer:
          "Sometimes, but you have to schedule ahead, wait for your collection day, and carry the TV to the curb yourself. A TV left out without a properly booked pickup is illegal dumping. Dump Happy takes it straight from your wall to the truck.",
      },
      {
        question: "How do I get rid of an old tube TV?",
        answer:
          "Book a crew. Tube TVs often weigh over 100 pounds and fewer places accept them. Don't break one apart; the glass contains lead. Dump Happy carries them out and sends them to certified e-waste recyclers.",
      },
    ],
  },
  {
    slug: "where-to-get-rid-of-a-mattress",
    title: "Where to Get Rid of a Mattress in Los Angeles (and Where You Can't Dump One)",
    metaTitle: "Where to Get Rid of a Mattress in Los Angeles | Dump Happy",
    metaDescription:
      "Where can I get rid of a mattress in LA? Right from your bedroom. Dump Happy carries it out and recycles it. No truck, no city wait, no dumping fines.",
    targetKeyword: "where to get rid of mattress",
    category: "Guides",
    summary:
      "Where to get rid of a mattress in LA: Dump Happy pickup, why dumping/drop-off/city/store routes are a hassle (truck, wait, fines), same-day, bed bugs, recycling; links Mattress Removal + mattress posts.",
    datePublished: "2026-10-19",
    dateModified: "2026-12-26",
    relatedServices: ["mattress-removal"],
    relatedLocations: [],
    imageAlt: "Used mattress being carried out of a Los Angeles apartment for recycling",
    quickAnswer:
      "The easiest place to get rid of a mattress in Los Angeles is right where it is. Book Dump Happy and our crew carries it out of any room and routes it to a California mattress recycler. You don't need a truck, a drop-off site, or a city appointment, and you avoid illegal dumping fines of up to $10,000.",
    faqs: [
      {
        question: "Where can I get rid of a mattress in Los Angeles?",
        answer:
          "From your bedroom. Book Dump Happy and our crew carries the mattress out, hauls it away, and routes it to a California mattress recycler. Call (424) 356-4141 for a free quote.",
      },
      {
        question: "Where can I dump a mattress?",
        answer:
          "Not on the sidewalk, in an alley, or beside a dumpster. That's illegal dumping under California Penal Code 374.3, with fines up to $10,000 in LA County. Sites that legally accept mattresses require you to bring it yourself in a truck. Dump Happy brings the truck to you.",
      },
      {
        question: "Can't the city pick up my mattress?",
        answer:
          "You can request it, but you have to book ahead, wait for your collection day, and get the mattress to the curb yourself. If it's missed or put out on the wrong day, the fine risk is yours. Dump Happy takes it straight from your room.",
      },
      {
        question: "Can I get rid of a mattress the same day?",
        answer:
          "Often, yes. Dump Happy is open 10am to 8pm, seven days a week, with same-day or next-day mattress pickup across the Westside, South Bay, and Central LA when the schedule allows.",
      },
    ],
  },
  {
    slug: "who-hauls-away-old-refrigerators",
    title: "Who Hauls Away Old Refrigerators in Los Angeles?",
    metaTitle: "Who Hauls Away Old Refrigerators in LA? | Dump Happy",
    metaDescription:
      "Dump Happy hauls away old refrigerators in Los Angeles, working or dead, from any room, with legal refrigerant recovery and recycling. Free quote.",
    targetKeyword: "who hauls away old refrigerators",
    category: "Guides",
    summary:
      "Dump Happy hauls old fridges: how it works, refrigerant law, why city pickup/store haul-away/utility programs/scrap yards fall short, prep checklist; links Appliance Removal + fridge rules post.",
    datePublished: "2026-10-19",
    dateModified: "2026-12-26",
    relatedServices: ["appliance-removal"],
    relatedLocations: [],
    imageAlt: "Crew hauling an old refrigerator out of a Los Angeles garage",
    quickAnswer:
      "Dump Happy hauls away old refrigerators across Los Angeles, working or dead, from the kitchen, garage, or upstairs. We carry it out and make sure the refrigerant is recovered by certified handlers and the metal is recycled, as federal and California law require. No curbside wait and no dumping fine risk.",
    faqs: [
      {
        question: "Who will haul away an old refrigerator?",
        answer:
          "Dump Happy. We pick up fridges from any room, working or not, and route them to certified refrigerant recovery and metal recycling. Call (424) 356-4141 for a free quote.",
      },
      {
        question: "Can't the city pick up my old fridge?",
        answer:
          "You'd have to book ahead, wait for your collection day, and move a 250-pound appliance to the curb yourself. A fridge left out without a properly booked pickup is illegal dumping, with fines up to $10,000 in LA County. We take it straight from your kitchen or garage.",
      },
      {
        question: "Will the store take my old fridge?",
        answer:
          "Usually only if you're buying a new one from them, added haul-away when you ordered, and the old unit is in the same spot as the new one, often for an extra fee. Dump Happy takes any fridge, whether or not you're replacing it.",
      },
      {
        question: "Can I put an old refrigerator on the curb?",
        answer:
          "Not without a scheduled pickup. Otherwise it's illegal dumping under California Penal Code 374.3, and federal law requires the refrigerant to be recovered by a certified technician before the fridge is scrapped.",
      },
    ],
  },
  {
    slug: "moving-into-storage-unit-los-angeles",
    title: "How to Move Into a Storage Unit in Los Angeles",
    metaTitle: "Movers to a Storage Unit in Los Angeles | Dump Happy",
    metaDescription: "Dump Happy moves you into your storage unit in LA and hauls away the junk in the same job. How it works and how the move is quoted.",
    targetKeyword: "movers to storage unit los angeles",
    category: "Guides",
    summary:
      "Dump + Store explainer: how it works, how the move is quoted, storage units, DIY comparison, use cases; links Dump + Store, Junk Removal, Estate, Garage, storage-size + dump-or-store posts.",
    datePublished: "2026-11-25",
    dateModified: "2026-12-26",
    relatedServices: ["dump-and-store", "junk-removal"],
    relatedLocations: [],
    imageAlt: "Dump Happy crew moving furniture into a storage unit in Los Angeles",
    quickAnswer: "The easiest way to move into a storage unit in Los Angeles is Dump Happy's Dump + Store service. Our crew loads what you're keeping, moves it into your unit, and hauls away anything you're not keeping in the same job. The move is quoted on weight, crew size, accessibility, and time.",
    faqs: [
      {
        question: "How much do movers charge to move into a storage unit?",
        answer: "Dump Happy quotes the move on weight, crew size, accessibility, and time, like any other job. Storage rent is billed monthly on top. Call or text (424) 356-4141 for a free quote.",
      },
      {
        question: "Can you haul away junk at the same time?",
        answer: "Yes. Anything you're not storing is hauled as junk removal in the same visit, with loading, haul-away, disposal, and cleanup included.",
      },
      {
        question: "How much is a storage unit?",
        answer: "It depends on the size you need. Units run from 10×10 up to 10×29, and rates change, so ask for current pricing when you get your quote.",
      },
    ],
  },
  {
    slug: "what-size-storage-unit-do-i-need",
    title: "What Size Storage Unit Do I Need?",
    metaTitle: "What Size Storage Unit Do I Need? | Dump Happy",
    metaDescription: "Storage unit sizes from 10×10 to 10×29 and what typically fits in each. Dump Happy recommends a size and moves you in with Dump + Store.",
    targetKeyword: "what size storage unit do i need",
    category: "Guides",
    summary:
      "Unit-size guide 10×10–10×29 with rule-of-thumb fits; how to choose; how the move is quoted; links Dump + Store, Mattress Removal, TV post, dump-or-store + moving posts.",
    datePublished: "2026-11-25",
    dateModified: "2026-12-26",
    relatedServices: ["dump-and-store"],
    relatedLocations: [],
    imageAlt: "Row of storage units in different sizes",
    quickAnswer:
      "Most people need a 10×10 storage unit for a one-bedroom apartment, a 10×15 for one to two bedrooms, and a 10×20 or larger for a house. Send Dump Happy a few photos and we'll recommend a unit size and quote the move before you book, then move you in with Dump + Store.",
    faqs: [
      {
        question: "What fits in a 10×10 storage unit?",
        answer:
          "As a rule of thumb, the furniture and boxes from a studio or one-bedroom apartment. Large sectionals and how tightly it's packed change what fits.",
      },
      {
        question: "How much is a 10×10 storage unit?",
        answer: "Rates change, so ask for the current monthly rate when you call or text (424) 356-4141. Rent is billed monthly, separate from the move.",
      },
      {
        question: "Is the storage unit included in the moving fee?",
        answer:
          "No. The move is quoted separately, based on weight, crew size, accessibility, and time. Storage rent is billed monthly.",
      },
    ],
  },
  {
    slug: "dump-it-or-store-it",
    title: "Dump It or Store It? How to Decide Before Moving Into Storage",
    metaTitle: "Dump It or Store It? Storage vs. Junk Removal | Dump Happy",
    metaDescription: "Storage rent adds up every month. How to decide what's worth storing and what to haul away, and how Dump Happy's Dump + Store does both in one job.",
    targetKeyword: "is it worth paying for storage",
    category: "Guides",
    summary:
      "Storage-vs-dump math, keep/store/dump test, where dumped items go; links Dump + Store, Junk Removal, donation + after-pickup + storage-size posts.",
    datePublished: "2026-11-25",
    dateModified: "2026-12-26",
    relatedServices: ["dump-and-store", "junk-removal"],
    relatedLocations: [],
    imageAlt: "Boxes sorted into keep and discard piles before a move into storage",
    quickAnswer: "Store it only if you'll use it again and it would cost more to replace than to keep. Dump everything else first. Storage rent is paid every month, while a haul-away is paid once, so add up a year of rent before storing anything cheap to replace. Dump Happy's Dump + Store does both in one job.",
    faqs: [
      {
        question: "Is it worth paying for a storage unit?",
        answer:
          "For things you'll use again that are expensive or impossible to replace, yes. For broken, worn-out, or cheap-to-replace items, a one-time haul-away usually costs less than a few months of rent.",
      },
      {
        question: "Can you haul junk and move me into storage the same day?",
        answer:
          "Yes. That's Dump + Store: we haul the junk and move the keepers into your unit in one job, quoted on weight, crew size, accessibility, and time.",
      },
    ],
  },
  {
    slug: "dump-fees-los-angeles",
    title: "Dump Fees in Los Angeles: What You Actually Pay",
    metaTitle: "Dump Fees in Los Angeles: What You Actually Pay | Dump Happy",
    metaDescription: "What dump fees look like in LA when you haul it yourself, and how Dump Happy's quote covers loading, haul-away, disposal, and cleanup in one price.",
    targetKeyword: "dump fees los angeles",
    category: "Pricing",
    summary:
      "How Dump Happy quotes a haul (weight, crew size, accessibility, time) with disposal included, DIY dump costs, special-handling items, ways to save; links Pricing, Junk Removal, Dump + Store, cost + cheapest + can't-take posts.",
    datePublished: "2026-11-25",
    dateModified: "2026-12-26",
    relatedServices: ["junk-removal"],
    relatedLocations: [],
    imageAlt: "Junk removal truck unloading at a Los Angeles transfer station",
    quickAnswer: "With Dump Happy, you don't pay dump fees separately. Disposal is part of one quote that covers the crew, loading, hauling, and cleanup. The price depends on weight, crew size, accessibility, and time, and heavy loads like dirt or drywall cost more to dump. Call or text (424) 356-4141 for a free quote.",
    faqs: [
      {
        question: "How much are dump fees in Los Angeles?",
        answer: "If you haul it yourself, landfills and transfer stations charge their own gate fees, often by weight. With Dump Happy, disposal is built into the quote, which is based on weight, crew size, accessibility, and time. Every job includes loading, haul-away, disposal, and cleanup.",
      },
      {
        question: "Is it cheaper to take junk to the dump myself?",
        answer:
          "Sometimes, for a small load you can lift alone. Once you add gate fees, truck rental, gas, your time, and second trips for items the dump won't take, a hauler is often close to the same cost or cheaper.",
      },
      {
        question: "Does a bigger job cost more?",
        answer:
          "Usually, since it means more weight and more time. Doing it all in one visit still beats several small pickups, because the crew only makes one trip.",
      },
    ],
  },
  {
    slug: "move-out-junk-removal-los-angeles",
    title: "Move-Out Junk Removal in Los Angeles: Checklist and Costs",
    metaTitle: "Move-Out Junk Removal in Los Angeles | Dump Happy",
    metaDescription: "Move-out junk removal in LA: when to book, a room-by-room checklist, building rules, and how to send keepers to storage instead.",
    targetKeyword: "move out junk removal los angeles",
    category: "Guides",
    summary:
      "When to book, move-out checklist, how jobs are quoted, building rules, donation; links Junk Removal, Furniture, Dump + Store, Koreatown/WeHo/Santa Monica + related posts.",
    datePublished: "2026-11-25",
    dateModified: "2026-12-26",
    relatedServices: ["junk-removal", "furniture-removal", "dump-and-store"],
    relatedLocations: ["santa-monica", "koreatown", "west-hollywood"],
    imageAlt: "Crew carrying furniture out of a Los Angeles apartment on move-out day",
    quickAnswer: "For move-out junk removal in Los Angeles, book Dump Happy two to five days before you hand back the keys. Our crew carries out everything you're leaving behind and hauls it away in one visit. Keeping some of it? Dump + Store moves it into a storage unit in the same job.",
    faqs: [
      {
        question: "How far ahead should I book move-out junk removal?",
        answer:
          "Two to five days before your move-out date. Same-day or next-day pickup is often available when the schedule allows, but end-of-month weekends fill up first.",
      },
      {
        question: "How much does move-out junk removal cost?",
        answer: "It's quoted on weight, crew size, accessibility, and time. A studio with an elevator is a smaller job than a house with stairs and a long walk to the truck. Mention your floor and parking when you ask for a quote.",
      },
      {
        question: "Can I leave furniture on the curb when I move out?",
        answer:
          "No. Without a scheduled city pickup that's illegal dumping under California Penal Code 374.3. We carry it out of the unit instead.",
      },
    ],
  },
  {
    slug: "washer-dryer-disposal-los-angeles",
    title: "How to Get Rid of an Old Washer and Dryer in Los Angeles",
    metaTitle: "Washer and Dryer Disposal in Los Angeles | Dump Happy",
    metaDescription: "Get rid of an old washer and dryer in LA. Dump Happy carries them out and sends them to appliance recyclers. Prep steps and curbside rules.",
    targetKeyword: "washer and dryer disposal los angeles",
    category: "Disposal Rules",
    summary:
      "Washer/dryer removal: curbside rules, why special handling, prep (gas dryers), cost; links Appliance Removal, Garage Clean-Out, fridge + bulky-item posts.",
    datePublished: "2026-11-25",
    dateModified: "2026-12-26",
    relatedServices: ["appliance-removal"],
    relatedLocations: [],
    imageAlt: "Old washer and dryer being carried out of a laundry room",
    quickAnswer: "The easiest way to get rid of an old washer and dryer in Los Angeles is to book Dump Happy. We carry both machines out of the laundry room, garage, or upstairs closet and send them to appliance and metal recyclers. Working or dead doesn't matter, and the quote is free.",
    faqs: [
      {
        question: "Will you take a washer and dryer that don't work?",
        answer: "Yes. Working or dead, we haul them and send them to recyclers.",
      },
      {
        question: "Do you disconnect gas dryers?",
        answer:
          "Gas lines should be shut off and capped by a qualified person before pickup. We unplug electric units and carry everything out.",
      },
      {
        question: "Can I put my old washer on the curb?",
        answer:
          "Only with a scheduled city bulky item pickup. Otherwise it's illegal dumping under California Penal Code 374.3.",
      },
    ],
  },
  {
    slug: "garage-cleanout-cost-los-angeles",
    title: "How Much Does a Garage Clean-Out Cost in Los Angeles?",
    metaTitle: "Garage Clean-Out Cost in Los Angeles | Dump Happy",
    metaDescription: "What a garage clean-out costs in LA depends on weight, crew size, access, and time. What changes the price with Dump Happy, and how to keep it down.",
    targetKeyword: "garage cleanout cost los angeles",
    category: "Pricing",
    summary:
      "How garage clean-outs are quoted, with typical garage jobs, cost factors, savings tips; links Garage Clean-Out, Construction Debris, Appliance, Dump + Store, Westchester + prep + washer posts.",
    datePublished: "2026-11-25",
    dateModified: "2026-12-26",
    relatedServices: ["garage-cleanout", "junk-removal"],
    relatedLocations: ["westchester"],
    imageAlt: "Cluttered two-car garage before a clean-out in Los Angeles",
    quickAnswer: "A garage clean-out in Los Angeles is quoted per job. Dump Happy looks at weight, crew size, accessibility, and time. A one-corner clear-out by the driveway is a small job. A packed two-car garage full of tools, old appliances, and boxes takes more people and more hours. Sorting, loading, hauling, and sweep-up are included.",
    faqs: [
      {
        question: "How much does it cost to clean out a two-car garage?",
        answer: "It depends on what's in it. Heavy items like old appliances, exercise equipment, and tools add weight, and a packed garage takes more crew and more time. Send photos or call or text (424) 356-4141 for a free quote.",
      },
      {
        question: "Do you take paint and chemicals from the garage?",
        answer:
          "No. Paint, oil, and chemicals are household hazardous waste and go to a county drop-off. We help you set them aside.",
      },
      {
        question: "Can some of it go to a storage unit instead?",
        answer:
          "Yes. With Dump + Store we haul the junk and move the keepers into a storage unit in the same job.",
      },
    ],
  },
  {
    slug: "drywall-disposal-los-angeles",
    title: "How to Dispose of Drywall in Los Angeles",
    metaTitle: "Drywall Disposal in Los Angeles | Dump Happy",
    metaDescription: "Drywall can't go in your trash cart. Dump Happy hauls drywall and remodel debris across LA to C&D recyclers. Prep tips and how pricing works.",
    targetKeyword: "drywall disposal los angeles",
    category: "Disposal Rules",
    summary:
      "Drywall disposal: trash rules, recycling, prep, pricing by weight and access, mixed remodel loads; links Construction Debris, Garage, Dump + Store, C&D recycling + dumpster posts.",
    datePublished: "2026-11-25",
    dateModified: "2026-12-26",
    relatedServices: ["construction-debris-removal", "junk-removal"],
    relatedLocations: [],
    imageAlt: "Pile of broken drywall from a home remodel ready for pickup",
    quickAnswer: "The easiest way to dispose of drywall in Los Angeles is to book Dump Happy. We load the broken sheets, scraps, and other remodel debris and route it to construction and demolition recycling facilities. Drywall doesn't belong in a trash cart, and bags left at the curb count as illegal dumping.",
    faqs: [
      {
        question: "Can I put drywall in my trash bin in LA?",
        answer:
          "Not in real quantities. Remodel drywall is construction and demolition waste and needs to go to a facility that accepts it.",
      },
      {
        question: "Is drywall recyclable?",
        answer:
          "Clean gypsum drywall often is. C&D facilities sort it from wood, metal, and other debris.",
      },
      {
        question: "How much does drywall removal cost?",
        answer: "Drywall is heavy, so weight is a big part of the quote, along with crew size, accessibility, and time. Scraps piled by the driveway take less effort to haul than full sheets from an upstairs room.",
      },
    ],
  },
  {
    slug: "office-furniture-removal-los-angeles",
    title: "Office Furniture Removal in Los Angeles",
    metaTitle: "Office Furniture Removal in Los Angeles | Dump Happy",
    metaDescription: "Desks, cubicles, chairs, and e-waste cleared from LA offices. Donation and recycling first, scheduled around your building.",
    targetKeyword: "office furniture removal los angeles",
    category: "Guides",
    summary:
      "Office furniture removal: what we take, process, e-waste, how pricing works, storage option; links Commercial, Furniture, Dump + Store, Culver City/Santa Monica, office e-waste post.",
    datePublished: "2026-11-25",
    dateModified: "2026-12-26",
    relatedServices: ["commercial-junk-removal", "furniture-removal"],
    relatedLocations: ["culver-city", "santa-monica"],
    imageAlt: "Crew removing desks and office chairs from a Los Angeles office",
    quickAnswer: "For office furniture removal in Los Angeles, book Dump Happy. We clear desks, chairs, cubicles, filing cabinets, and old electronics, donate usable pieces, recycle metal, and send computers to certified e-waste recyclers. We schedule around building hours and loading docks.",
    faqs: [
      {
        question: "Do you break down cubicles?",
        answer: "Yes. We disassemble cubicle systems and workstations on site and haul them out.",
      },
      {
        question: "What happens to old office computers?",
        answer:
          "They go to certified e-waste recyclers. Computers and monitors are covered e-waste in California. Wipe or remove hard drives before pickup.",
      },
      {
        question: "Can you work after hours?",
        answer:
          "Tell us your building's rules when you book. We open 10am to 8pm, seven days a week, and plan around freight elevators and loading docks.",
      },
    ],
  },
  {
    slug: "christmas-tree-removal-los-angeles",
    title: "Still Have a Christmas Tree in the House? Why It Needs to Go Now",
    metaTitle: "Christmas Tree Removal in Los Angeles | Dump Happy",
    metaDescription: `A dry Christmas tree is a fire hazard and a mess. Why it shouldn't wait, what LA's city pickup requires, and how Dump Happy hauls it away for ${PROMO.price}.`,
    targetKeyword: "christmas tree removal los angeles",
    category: "Seasonal",
    summary:
      "Christmas tree removal: needles and mess, NFPA/NIST fire risk of dry trees, LA Sanitation pickup rules and drop-off hassle, $65 holiday special; links Specials, Yard Waste, Junk Removal, illegal dumping + boxes posts.",
    datePublished: "2026-12-26",
    dateModified: "2026-12-26",
    relatedServices: ["yard-waste-removal", "junk-removal"],
    relatedLocations: [],
    imageAlt: "Dried-out Christmas tree dropping needles in a Los Angeles living room after the holidays",
    quickAnswer: `Get your Christmas tree out of the house once it starts drying out. A dry tree can be fully in flames within seconds in fire tests, and U.S. fire departments respond to about 143 home Christmas tree fires a year. In Los Angeles, Dump Happy carries the tree out and hauls it to green waste recycling for a flat ${PROMO.price}.`,
    faqs: [
      {
        question: "How much does Christmas tree removal cost in Los Angeles?",
        answer: `Dump Happy's holiday special is a flat ${PROMO.price} per tree. We carry it out of the house, clean up the needles we drop, and haul it to green waste recycling. Call or text (424) 356-4141 to book.`,
      },
      {
        question: "How long can I keep a real Christmas tree inside?",
        answer:
          "Only as long as it stays fresh and watered. Once the stand runs dry, needles drop easily, or branches snap instead of bend, the tree is dry and should come down. Unplug the lights and get it out of the house.",
      },
      {
        question: "Why is a dry Christmas tree a fire hazard?",
        answer:
          "Dry needles and branches ignite easily and burn very fast. In NIST burn tests, a dry tree caught on the first try and reached its peak fire size about 31 seconds after ignition, while a watered tree would not stay lit. A fire that size can cause flashover in a normal room.",
      },
      {
        question: "Does the City of LA pick up Christmas trees?",
        answer:
          "Yes. For the 2026–27 season, LA Sanitation collects trees on your regular collection day through January 31, 2027. Lights, ornaments, tinsel, and the stand must come off, and larger trees usually need to be cut down to size. Check LA Sanitation's Christmas tree page for current rules and drop-off sites.",
      },
      {
        question: "Can I leave my Christmas tree in the alley?",
        answer:
          "No. Leaving a tree in an alley, on a sidewalk, or next to a dumpster outside the city's program counts as illegal dumping. Use the city's pickup or book a removal.",
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPostMeta | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

// Posts that cover a service, best matches first (the service is the post's
// primary topic, then a secondary one), newest first within each group.
export function getPostsForService(serviceSlug: string, limit = 6): BlogPostMeta[] {
  return BLOG_POSTS.filter((p) => p.relatedServices.includes(serviceSlug))
    .map((p) => ({ p, rank: p.relatedServices.indexOf(serviceSlug) }))
    .sort((a, b) => a.rank - b.rank || b.p.datePublished.localeCompare(a.p.datePublished))
    .slice(0, limit)
    .map(({ p }) => p);
}

// Other posts most related to this one: shared services (weighted toward the
// primary service), then shared locations, then same category.
export function getRelatedPosts(slug: string, limit = 4): BlogPostMeta[] {
  const post = getBlogPostBySlug(slug);
  if (!post) return [];
  return BLOG_POSTS.filter((p) => p.slug !== slug)
    .map((p) => {
      let score = 0;
      post.relatedServices.forEach((s, i) => {
        const j = p.relatedServices.indexOf(s);
        if (j !== -1) score += (i === 0 ? 4 : 2) + (j === 0 ? 1 : 0);
      });
      score += p.relatedLocations.filter((l) => post.relatedLocations.includes(l)).length * 2;
      if (p.category === post.category) score += 1;
      return { p, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || b.p.datePublished.localeCompare(a.p.datePublished))
    .slice(0, limit)
    .map(({ p }) => p);
}
