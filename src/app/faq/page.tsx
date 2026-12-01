import type { Metadata } from "next";
import { FaqList } from "./FaqList";
import { ContactLink } from "@/components/ui/ActionLinks";
import { Backdrop } from "@/components/ui/Backdrop";
import { buttonClass } from "@/components/ui/Button";
import { Eyebrow, container, headingClass, sectionSpacing } from "@/components/ui/SectionHeading";
import { questions } from "@/content/faq";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  alternates: { canonical: "/faq" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: questions.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function FaqPage() {
  return (
    <div className="relative isolate">
      <Backdrop tone="tint" />
      <div className={cn(container, sectionSpacing, "max-w-4xl max-xl:px-3")}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <Eyebrow>Common questions</Eyebrow>
        <h1 className={cn(headingClass, "mt-3")}>Frequently asked questions</h1>
        <h2 className="sr-only">All answers</h2>
        <div className="mt-10"><FaqList /></div>
        <div className="mt-10 text-center">
          <ContactLink topic="sales" className={buttonClass("navy")}>Ask another question</ContactLink>
        </div>
      </div>
    </div>
  );
}
