import { site } from "@/config/site";
import { ogImage, ogSize } from "@/lib/ogImage";

export const alt = `${site.name}: ${site.tagline}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ title: site.name, subtitle: site.tagline });
}
