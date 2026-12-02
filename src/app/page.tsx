import type { Metadata } from "next";
import { ProgressRail } from "@/components/layout/ProgressRail";
import { Contact } from "@/components/sections/Contact";
import { ConnectedSystem } from "@/components/sections/ConnectedSystem";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { ModulesGlance } from "@/components/sections/ModulesGlance";
import { Integrations } from "@/components/sections/Integrations";
import { Outcomes } from "@/components/sections/Outcomes";
import { Philosophy } from "@/components/sections/Philosophy";
import { Pricing } from "@/components/sections/Pricing";
import { Principles } from "@/components/sections/Principles";
import { ProductTour } from "@/components/sections/ProductTour";
import { WhoItsFor } from "@/components/sections/WhoItsFor";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProgressRail />
      <Philosophy />
      <ConnectedSystem />
      <Industries />
      <ProductTour />
      <ModulesGlance />
      <Principles />
      <WhoItsFor />
      <Integrations />
      <Pricing />
      <Outcomes />
      <Faq />
      <Contact />
    </>
  );
}
