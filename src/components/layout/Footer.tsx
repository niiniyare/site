import { ArrowRight, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { ContactLink, SignInLink, DemoLink } from "@/components/ui/ActionLinks";
import { buttonClass } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { NavAnchor } from "@/components/ui/NavAnchor";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Eyebrow, container } from "@/components/ui/SectionHeading";
import { site } from "@/config/site";
import { footerColumns, legalLinks } from "@/content/navigation";
import { cn } from "@/lib/cn";
import { ShareRow } from "./ShareRow";

const linkClass = "inline-block py-1 transition-colors hover:text-inverse-accent";
const iconTile = "grid size-8 shrink-0 place-items-center rounded-md border border-inverse-line bg-white/5 text-inverse-accent";

/** Closing call to action followed by the site footer, on one navy surface. */
export function Footer() {
  const contacts = [
    { icon: Mail, text: site.email, href: `mailto:${site.email}` },
    ...(site.phone ? [{ icon: Phone, text: site.phone, href: `tel:${site.phone.replace(/[^\d+]/g, "")}` }] : []),
    { icon: MapPin, text: site.location, href: undefined },
  ];

  return (
    <footer className="on-dark bg-inverse-deep text-[0.8125rem] text-inverse-muted">
      <div className={container}>
        <div className="flex flex-col gap-6 border-b border-inverse-line py-12 lg:flex-row lg:items-center lg:justify-between lg:py-14">
          <div>
            <Eyebrow light>{site.tagline}</Eyebrow>
            <h2 className="mt-3 max-w-xl text-[1.625rem] leading-tight font-bold tracking-[-0.02em] text-inverse-text sm:text-[1.875rem]">
              One connected system. Less effort. Greater clarity.
            </h2>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
            <DemoLink className={buttonClass("white")}>Book a demo <ArrowRight className="size-4" aria-hidden /></DemoLink>
            <ContactLink topic="sales" className={buttonClass("ghostLight")}>Contact sales</ContactLink>
            <SignInLink className="inline-flex h-11 items-center justify-center px-3 font-semibold text-inverse-text hover:text-inverse-accent">Sign in</SignInLink>
          </div>
        </div>

        <div className="grid gap-10 py-12 xl:grid-cols-[minmax(0,26rem)_1fr]">
          <div>
            <Logo variant="lockup" surface="inverse" height={40} />
            <p className="mt-5 max-w-sm leading-6">
              Business technology for organisations that operate across multiple departments,
              locations, activities or subsidiaries, replacing fragmented systems with one.
            </p>
            <ul className="mt-5 space-y-3">
              {contacts.map(({ icon: Icon, text, href }) => (
                <li key={text} className="flex items-center gap-3">
                  <span className={iconTile}><Icon className="size-3.5" aria-hidden /></span>
                  {href ? <a href={href} className={cn(linkClass, "break-all")}>{text}</a> : text}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {footerColumns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="text-[0.6875rem] font-semibold tracking-[0.14em] text-inverse-text uppercase">{column.title}</h2>
                <ul className="mt-4 space-y-1">
                  {column.links.map((l) => (
                    <li key={l.label}><NavAnchor href={l.href} className={linkClass}>{l.label}</NavAnchor></li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6 border-t border-inverse-line py-7 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-3">
            <span className={iconTile}><ShieldCheck className="size-4" aria-hidden /></span>
            <p className="max-w-lg leading-6"><span className="block font-semibold text-inverse-text">Data ownership</span>Designed so that the business keeps control of its data, with roles and permissions governing who can see what.</p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="font-semibold text-inverse-text">Theme</span>
              <ThemeToggle tone="inverse" />
            </div>
            <ShareRow />
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-inverse-line pt-6 pb-20 text-xs md:flex-row md:justify-between xl:pr-40 xl:pb-7">
          <p>© 2026 {site.name}. Demonstration website with sample content.</p>
          <ul className="flex flex-wrap gap-x-5">
            {legalLinks.map((l) => (
              <li key={l.label}><NavAnchor href={l.href} className={linkClass}>{l.label}</NavAnchor></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
