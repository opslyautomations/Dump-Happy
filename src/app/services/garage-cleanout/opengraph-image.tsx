import { ogSize, ogContentType, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOgImage(
    "Garage Clean-Out in Los Angeles — Park in It Again",
    "Free quotes, legal hazardous-waste sorting"
  );
}
