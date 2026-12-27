import { ogSize, ogContentType, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;

export default async function Image() {
  return renderOgImage("How Junk Removal Pricing Works", "Weight, crew, access, and time. Free quotes.");
}
