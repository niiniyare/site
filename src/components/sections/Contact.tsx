import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, CircleCheck, Mail, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { Backdrop } from "@/components/ui/Backdrop";
import { buttonClass } from "@/components/ui/Button";
import { ContactLink } from "@/components/ui/ActionLinks";
import { container, sectionSpacing } from "@/components/ui/SectionHeading";
import { site, whatsappHref } from "@/config/site";
import { cn } from "@/lib/cn";

const row = "group flex w-full items-start gap-4 border-t border-white/12 p-6 transition hover:bg-white/8 sm:px-8";

function RowBody({ icon, title, value, detail }: { icon: ReactNode; title: string; value: string; detail: string }) {
  return (
    <>
      <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/15 bg-white/8 text-inverse-accent">{icon}</span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-white">{title}</span>
        <span className="mt-0.5 block text-sm font-semibold wrap-break-word text-inverse-accent group-hover:text-white">{value}</span>
        <span className="mt-1 block text-xs leading-5 text-inverse-muted">{detail}</span>
      </span>
    </>
  );
}

const points = [
  "Help structuring departments, locations and subsidiaries",
  "Operations, finance and inventory set up together",
  "Integrations scoped against what is actually needed",
];

/** Two-part contact card: the invitation on the left, ways to reach the team on the right. */
export function Contact({ bare }: { bare?: boolean }) {
  const card = (
    <div id="contact" data-anchor className="grid overflow-hidden rounded-card border border-white/12 bg-white/[0.04] text-left lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <div className="p-6 sm:p-10">
        <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.16em] text-inverse-accent uppercase">
          <span className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/8"><ShieldCheck className="size-5" aria-hidden /></span>
          Speak with us
        </p>
        <h2 className="mt-6 max-w-lg text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl">Tell us how the business is structured today.</h2>
        <p className="mt-4 max-w-xl leading-7 text-inverse-muted">Get help choosing a tier, mapping branches and subsidiaries, and scoping integrations.</p>
        <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
          <ContactLink topic="sales" className={buttonClass("brand")}>Contact sales <ArrowRight className="size-4" aria-hidden /></ContactLink>
          <Link href="/#pricing" className={buttonClass("ghostLight")}>Compare tiers</Link>
        </div>
        <ul className="mt-8 space-y-2.5 border-t border-white/12 pt-6">
          {points.map((point) => (
            <li key={point} className="flex gap-3 text-[0.8125rem] font-medium text-inverse-muted">
              <CircleCheck className="mt-0.5 size-4 shrink-0 text-inverse-accent" aria-hidden />{point}
            </li>
          ))}
        </ul>
      </div>
      <div className="border-white/12 lg:border-l">
        <a href={whatsappHref(`Hello ${site.name}, I have a question about `)} target="_blank" rel="noopener noreferrer" className={cn(row, "border-t-0")}>
          <RowBody icon={<MessageCircle className="size-5" aria-hidden />} title="WhatsApp" value={site.whatsapp ? `+${site.whatsapp}` : "Open a ready message"} detail={site.whatsapp ? "Questions about setup and scope." : "No business number is set yet, so you pick the contact."} />
        </a>
        <a href={`mailto:${site.email}`} className={row}>
          <RowBody icon={<Mail className="size-5" aria-hidden />} title="Email sales" value={site.email} detail={site.isPlaceholderEmail ? "Placeholder address. Replace it before launch." : "Send the business structure and what needs connecting."} />
        </a>
        {site.phone ? (
          <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className={row}>
            <RowBody icon={<Phone className="size-5" aria-hidden />} title="Call the team" value={site.phone} detail="Talk through tiers, setup and integrations." />
          </a>
        ) : (
          <ContactLink topic="callback" className={row}>
            <RowBody icon={<Phone className="size-5" aria-hidden />} title="Ask for a call" value="Leave your number" detail="Use the form and choose a call back." />
          </ContactLink>
        )}
      </div>
    </div>
  );

  if (bare) return card;

  return (
    <section aria-labelledby="contact-title" className="on-dark relative isolate">
      <h2 id="contact-title" className="sr-only">Contact</h2>
      <Backdrop tone="dark" />
      <div className={cn(container, sectionSpacing)}>{card}</div>
    </section>
  );
}
