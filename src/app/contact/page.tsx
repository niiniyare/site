import type { Metadata } from "next";
import { Suspense } from "react";
import { Contact } from "@/components/sections/Contact";
import { ContactForm } from "@/components/sections/ContactForm";
import { Backdrop } from "@/components/ui/Backdrop";
import { Eyebrow, container, headingClass } from "@/components/ui/SectionHeading";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Contact",
  description: `Ask ${site.name} about industries, plans and integrations.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="relative isolate">
      <Backdrop tone="tint" />
      <div className={cn(container, "py-14 sm:py-20")}>
        <div className="mx-auto max-w-2xl">
          <Eyebrow>Contact the team</Eyebrow>
          <h1 className={cn(headingClass, "mt-3")}>Send us your question.</h1>
          <p className="mt-4 mb-8 leading-7 text-slate-700">Tell us how the business is structured and what it needs connected.</p>
          <Suspense fallback={<p role="status">Loading the form…</p>}>
            <ContactForm />
          </Suspense>
        </div>
        <div className="mt-16">
          <Contact />
        </div>
      </div>
    </div>
  );
}
