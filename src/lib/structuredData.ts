import { site } from "@/config/site";

/** Organization JSON-LD, rendered site-wide via the root layout. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    description: site.description,
    logo: new URL("/brand/logo-light.png", site.url).toString(),
  };
}
