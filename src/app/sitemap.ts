import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/faq", "/contact"].map((path) => ({ url: new URL(path, site.url).toString() }));
}
