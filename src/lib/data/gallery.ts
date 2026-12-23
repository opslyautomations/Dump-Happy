export interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  // Where the job was, at city/neighborhood level only (never an address or
  // coordinates). Comes from the original photo's GPS, reverse-geocoded.
  location?: { neighborhood: string; city: string };
  // ISO date the photo was taken (Los Angeles time).
  dateTaken?: string;
}

export interface BeforeAfterPair {
  key: string;
  title: string;
  // Short name for the slider's job tabs.
  label: string;
  // The older job photos have BEFORE / AFTER printed on them; the slider only
  // overlays its own labels on photos that don't.
  labeledInPhoto?: boolean;
  before: GalleryImage;
  after: GalleryImage;
}

// Real Dump Happy jobs, photographed on site (Dec 2026 batch: /public/jobs,
// converted from the iPhone originals). Exact GPS was removed from the files;
// each JPEG instead carries EXIF/XMP title, description, keywords, date, and
// city/neighborhood.
const photo = (
  name: string,
  alt: string,
  location: GalleryImage["location"],
  dateTaken: string,
): GalleryImage => ({
  src: `/jobs/${name}.jpg`,
  alt,
  width: 1200,
  height: 1600,
  location,
  dateTaken,
});

const WLA = { neighborhood: "West Los Angeles", city: "Los Angeles" };
const SM = { neighborhood: "Santa Monica", city: "Santa Monica" };
const PDR = { neighborhood: "Playa del Rey", city: "Los Angeles" };
const WH = { neighborhood: "Woodland Hills", city: "Los Angeles" };
const SO = { neighborhood: "Sherman Oaks", city: "Los Angeles" };
const WEHO = { neighborhood: "West Hollywood", city: "West Hollywood" };

const NEW_PAIRS: BeforeAfterPair[] = [
  {
    key: "hoarder-room",
    title: "Hoarding Clean-Out in Sherman Oaks",
    label: "Hoarder room",
    before: photo(
      "hoarder-room-cleanout-sherman-oaks-before",
      "Sherman Oaks bedroom buried in clothes, bottles, shoes, and trash before a Dump Happy hoarding clean-out",
      SO,
      "2026-10-25",
    ),
    after: photo(
      "hoarder-room-cleanout-sherman-oaks-after",
      "The same Sherman Oaks bedroom emptied down to the carpet after Dump Happy's hoarding clean-out",
      SO,
      "2026-10-25",
    ),
  },
  {
    key: "living-room",
    title: "Living Room Clean-Out in West Los Angeles",
    label: "Living room",
    before: photo(
      "living-room-cleanout-west-los-angeles-before",
      "West Los Angeles living room packed wall to wall with boxes, a couch, and household items before a Dump Happy clean-out",
      WLA,
      "2026-08-09",
    ),
    after: photo(
      "living-room-cleanout-west-los-angeles-after",
      "The same West Los Angeles living room completely empty after Dump Happy cleared every box and piece of furniture",
      WLA,
      "2026-08-09",
    ),
  },
  {
    key: "kitchen",
    title: "Kitchen Clean-Out in Santa Monica",
    label: "Kitchen",
    before: photo(
      "kitchen-cleanout-santa-monica-before",
      "Santa Monica kitchen filled with large black trash bags and clutter before a Dump Happy clean-out",
      SM,
      "2026-08-25",
    ),
    after: photo(
      "kitchen-cleanout-santa-monica-after",
      "The same Santa Monica kitchen cleared of bags and junk, cabinets emptied, after Dump Happy's clean-out",
      SM,
      "2026-08-25",
    ),
  },
  {
    key: "commercial-boxes",
    title: "Commercial Box Clean-Out in Playa del Rey",
    label: "Commercial",
    before: photo(
      "commercial-box-cleanout-playa-del-rey-before",
      "Commercial room in Playa del Rey stacked with hundreds of cardboard boxes before a Dump Happy commercial junk removal job",
      PDR,
      "2026-09-03",
    ),
    after: photo(
      "commercial-box-cleanout-playa-del-rey-after",
      "The same Playa del Rey commercial room with the box piles removed and the floor clear after Dump Happy's clean-out",
      PDR,
      "2026-09-03",
    ),
  },
  {
    key: "bedroom",
    title: "Bedroom Clean-Out in Woodland Hills",
    label: "Bedroom",
    before: photo(
      "bedroom-cleanout-woodland-hills-before",
      "Woodland Hills bedroom with a bed, dresser, desk, and scattered debris before a Dump Happy property clean-out",
      WH,
      "2026-09-17",
    ),
    after: photo(
      "bedroom-cleanout-woodland-hills-after",
      "The same Woodland Hills bedroom empty with the furniture and debris removed after Dump Happy's clean-out",
      WH,
      "2026-09-17",
    ),
  },
  {
    key: "futon",
    title: "Futon and Furniture Removal in West Hollywood",
    label: "Furniture",
    before: photo(
      "furniture-removal-west-hollywood-before",
      "Futon piled with bedding and pillows next to a floor lamp in a West Hollywood home before Dump Happy furniture removal",
      WEHO,
      "2026-11-12",
    ),
    after: photo(
      "furniture-removal-west-hollywood-after",
      "The same West Hollywood room with the futon, bedding, and lamp removed and the hardwood floor swept by Dump Happy",
      WEHO,
      "2026-11-12",
    ),
  },
];

// The homepage slider shows the most dramatic recent jobs.
export const FEATURED_BEFORE_AFTER: BeforeAfterPair[] = NEW_PAIRS.slice(0, 3);

export const BEFORE_AFTER_PAIRS: BeforeAfterPair[] = [
  ...NEW_PAIRS,
  {
    key: "yard-cleanout",
    title: "Overgrown Yard & Green Waste Clean-Out",
    label: "Yard",
    labeledInPhoto: true,
    before: {
      src: "/IMG_7381.jpg",
      alt: "Overgrown tree branches and yard debris piled against a house before a Dump Happy yard waste clean-out",
      width: 1080,
      height: 1350,
    },
    after: {
      src: "/IMG_7382.jpg",
      alt: "Clear walkway and trash bins after Dump Happy removed the yard waste and green debris",
      width: 1080,
      height: 1350,
    },
  },
  {
    key: "garage-cleanout",
    title: "Cluttered Garage Clean-Out",
    label: "Garage",
    labeledInPhoto: true,
    before: {
      src: "/IMG_7383.jpg",
      alt: "Garage packed with boxes, furniture, and clutter before a Dump Happy garage clean-out",
      width: 1080,
      height: 1350,
    },
    after: {
      src: "/IMG_7384.jpg",
      alt: "Empty, swept garage floor after Dump Happy's garage clean-out service",
      width: 1080,
      height: 1350,
    },
  },
];

export const GALLERY_PHOTOS: (GalleryImage & { caption: string })[] = [
  {
    src: "/IMG_7445.jpg",
    alt: "Dump Happy branded truck loaded with mattresses for a mattress removal job in Los Angeles",
    caption: "Mattress removal, loaded and ready",
    width: 4284,
    height: 5712,
  },
  {
    src: "/IMG_7372.jpg",
    alt: "Dump Happy truck and dump trailer parked on a Los Angeles residential street for a junk removal job",
    caption: "On site for a junk removal job",
    width: 3024,
    height: 4032,
  },
  {
    src: "/IMG_7374.jpg",
    alt: "Trailer loaded with furniture and household junk during an apartment clear-out",
    caption: "Apartment clear-out, fully loaded",
    width: 3024,
    height: 4032,
  },
  {
    src: "/IMG_7404-cropped.jpg",
    alt: "Dump Happy crew member loading tree branches and yard waste into a truck bed",
    caption: "Loading yard waste for haul-away",
    width: 1125,
    height: 632,
  },
  {
    src: "/IMG_7361.jpg",
    alt: "A trailer loaded with cardboard, wood, and yard debris sorted for recycling",
    caption: "Sorted and ready for recycling",
    width: 4284,
    height: 5712,
  },
  {
    src: "/IMG_7347.jpg",
    alt: "Dump Happy trailer tipping a load of debris at a certified recycling and disposal facility",
    caption: "Delivered for legal, certified disposal",
    width: 1125,
    height: 1283,
  },
];

export const ART_STUDIO_PHOTO: GalleryImage = photo(
  "art-studio-cleanout-arlington-heights-los-angeles",
  "Art studio in Arlington Heights, Los Angeles, mid clean-out, with shelving emptied and leftover supplies gathered for haul-away by Dump Happy",
  { neighborhood: "Arlington Heights", city: "Los Angeles" },
  "2026-08-05",
);
