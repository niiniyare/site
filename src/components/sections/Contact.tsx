import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, CalendarCheck, CircleCheck, Mail, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { buttonClass } from "@/components/ui/Button";
import { ContactLink } from "@/components/ui/ActionLinks";
import { site, whatsappHref } from "@/config/site";

const row = "group flex w-full items-start gap-4 border-t border-slate-100 p-6 transition hover:bg-sky-50/70 sm:px-8";

function RowBody({ icon, title, value, detail }: { icon: ReactNode; title: string; value: string; detail: string }) {
  return (
    <>
      <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-sky-100 bg-sky-50 text-sky-700">{icon}</span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-ink">{title}</span>
        <span className="mt-0.5 block text-sm font-semibold wrap-break-word text-brand-950 group-hover:text-brand-700">{value}</span>
        <span className="mt-1 block text-xs leading-5">{detail}</span>
      </span>
    </>
  );
}

const points = [
  "Help loading your products, shops, staff and rules",
  "Sales, stock, payments and records set up together",
  "Planned around retail counters and wholesale desks",
];

/** Two-part contact card: the invitation on the left, ways to reach the team on the right. */
export function Contact() {
  return (
    <div id="contact" data-anchor className="grid overflow-hidden rounded-card border border-white bg-white text-left shadow-card lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <div className="p-6 sm:p-10">
        <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.16em] text-brand-950 uppercase">
          <span className="grid size-10 place-items-center rounded-lg border border-sky-100 bg-sky-50 text-sky-700"><ShieldCheck className="size-5" aria-hidden /></span>
          Speak with us
        </p>
        <h2 className="mt-6 max-w-lg text-3xl leading-tight font-semibold tracking-tight sm:text-4xl">Tell us how your shop runs today.</h2>
        <p className="mt-4 max-w-xl leading-7">Get help choosing a plan, listing your shops and payment types, and preparing staff for the counter.</p>
        <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
          <ContactLink topic="sales" className={buttonClass("navy")}>Contact sales <ArrowRight className="size-4" aria-hidden /></ContactLink>
          <Link href="/#pricing" className={buttonClass("outline")}>Compare plans</Link>
        </div>
        <ul className="mt-8 space-y-2.5 border-t border-slate-100 pt-6">
          {points.map((point) => (
            <li key={point} className="flex gap-3 text-[0.8125rem] font-medium text-slate-700">
              <CircleCheck className="mt-0.5 size-4 shrink-0 text-sky-600" aria-hidden />{point}
            </li>
          ))}
        </ul>
      </div>
      <div className="border-slate-100 lg:border-l">
        <div className="flex items-start gap-4 bg-linear-to-br from-sky-100/80 to-indigo-50 p-6 sm:p-8">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white text-sky-700"><CalendarCheck className="size-5" aria-hidden /></span>
          <div>
            <p className="text-sm font-semibold text-ink">A setup suggested for your shop</p>
            <p className="mt-1 text-xs leading-5">Share your trade, locations, staff numbers and how customers pay.</p>
          </div>
        </div>
        <a href={whatsappHref(`Hello ${site.name}, I have a question about `)} target="_blank" rel="noopener noreferrer" className={row}>
          <RowBody icon={<MessageCircle className="size-5" aria-hidden />} title="WhatsApp" value={site.whatsapp ? `+${site.whatsapp}` : "Open a ready message"} detail={site.whatsapp ? "Questions about setup, pricing and daily use." : "No business number is set yet, so you pick the contact."} />
        </a>
        <a href={`mailto:${site.email}`} className={row}>
          <RowBody icon={<Mail className="size-5" aria-hidden />} title="Email sales" value={site.email} detail={site.isPlaceholderEmail ? "Placeholder address. Replace it before launch." : "Send your shop details and number of branches."} />
        </a>
        {site.phone ? (
          <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className={row}>
            <RowBody icon={<Phone className="size-5" aria-hidden />} title="Call the team" value={site.phone} detail="Talk through plans, setup and payments." />
          </a>
        ) : (
          <ContactLink topic="callback" className={row}>
            <RowBody icon={<Phone className="size-5" aria-hidden />} title="Ask for a call" value="Leave your number" detail="Use the form and choose a call back." />
          </ContactLink>
        )}
      </div>
    </div>
  );
}
