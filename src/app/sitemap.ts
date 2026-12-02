import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { industries } from "@/content/industries";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/platform", "/about", "/industries", "/faq", "/contact",
    ...industries.map((i) => `/industries/${i.slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
