/**
 * Brand and contact settings. Change the brand here, in one place.
 * NEXT_PUBLIC_* values must be read with their full literal names so that
 * Next.js can inline them into the browser bundle.
 */
const env = (value: string | undefined) => value?.trim() || undefined;

const salesEmail = env(process.env.NEXT_PUBLIC_SALES_EMAIL);

export const site = {
  name: "Tillora",
  tagline: "One calm system for sales, stock, money and people.",
  description:
    "Tillora brings point of sale, stock control, payments, customer credit and reports into one workspace for shops, pharmacies, wholesalers and restaurants.",
  url: env(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000",
  location: "Nairobi, Kenya",
  appUrl: env(process.env.NEXT_PUBLIC_APP_URL)?.replace(/\/$/, ""),
  email: salesEmail ?? "hello@tillora.example",
  isPlaceholderEmail: !salesEmail,
  whatsapp: env(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER)?.replace(/\D/g, ""),
  phone: env(process.env.NEXT_PUBLIC_PHONE),
  social: [
    { label: "TikTok", href: env(process.env.NEXT_PUBLIC_SOCIAL_TIKTOK) },
    { label: "Instagram", href: env(process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM) },
    { label: "Facebook", href: env(process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK) },
    { label: "X", href: env(process.env.NEXT_PUBLIC_SOCIAL_X) },
    { label: "LinkedIn", href: env(process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN) },
    { label: "YouTube", href: env(process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE) },
  ].filter((s): s is { label: string; href: string } => Boolean(s.href)),
};

/** WhatsApp link. Without a configured number, WhatsApp asks who to send to. */
export function whatsappHref(text: string) {
  const target = site.whatsapp ? `/${site.whatsapp}` : "/";
  return `https://wa.me${target}?text=${encodeURIComponent(text)}`;
}
