import type { Metadata } from "next";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Integrations } from "@/components/sections/Integrations";
import { Overview } from "@/components/sections/Overview";
import { Pricing } from "@/components/sections/Pricing";
import { Setup } from "@/components/sections/Setup";
import { Showcase } from "@/components/sections/Showcase";
import { Testimonials } from "@/components/sections/Testimonials";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <Hero />
      <Overview />
      <Setup />
      <Showcase />
      <Integrations />
      <Pricing />
      <Testimonials />
      <Faq />
    </>
  );
}
