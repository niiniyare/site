"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Search, User, X } from "lucide-react";
import { ContactLink, SignInLink, TrialLink } from "@/components/ui/ActionLinks";
import { buttonClass } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { NavAnchor } from "@/components/ui/NavAnchor";
import { container } from "@/components/ui/SectionHeading";
import { mainNav, productLabel, type MenuId } from "@/content/navigation";
import { cn } from "@/lib/cn";
import { MegaMenu } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";
import { SearchPanel } from "./SearchPanel";

type Panel = MenuId | "search" | "mobile" | null;

const navItem = "relative flex h-full items-center gap-1 px-3.5 text-[0.8125rem] font-medium text-ink transition-colors hover:bg-slate-50 hover:text-brand-700";
const iconButton = "grid size-10 place-items-center rounded text-ink hover:bg-slate-100";

export function Header() {
  const [panel, setPanel] = useState<Panel>(null);
  const header = useRef<HTMLElement>(null);
  /** The control that opened the panel, so that focus can go back to it. */
  const opener = useRef<HTMLElement>(null);
  const pathname = usePathname();

  const toggle = (next: Exclude<Panel, null>, button: HTMLElement) => {
    // Safari does not focus buttons on click, which closing on focus loss relies on
    button.focus();
    opener.current = button;
    setPanel((current) => (current === next ? null : next));
  };
  const close = (restoreFocus = false) => {
    setPanel(null);
    if (restoreFocus) opener.current?.focus();
  };

  useEffect(() => setPanel(null), [pathname]);

  useEffect(() => {
    if (!panel) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close(true);
    const onPointer = (e: PointerEvent) => !header.current?.contains(e.target as Node) && close();
    // The desktop and small-screen headers are different controls, so close on switching
    const desktop = window.matchMedia("(min-width: 80rem)");
    const onResize = () => close();
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
      desktop.removeEventListener("change", onResize);
    };
  }, [panel]);

  // The small-screen menu covers the page, so the page behind it is switched off
  useEffect(() => {
    if (panel !== "mobile") return;
    window.scrollTo({ top: 0, behavior: "instant" });
    const behind = document.querySelectorAll<HTMLElement>("main, footer, [data-chat]");
    behind.forEach((el) => (el.inert = true));
    document.documentElement.style.overflow = "hidden";
    return () => {
      behind.forEach((el) => (el.inert = false));
      document.documentElement.style.overflow = "";
    };
  }, [panel]);

  const mega = panel && panel !== "search" && panel !== "mobile" ? panel : null;
  const searchButton = (
    <button type="button" className={iconButton} aria-label="Search" aria-expanded={panel === "search"} aria-controls="header-panel"
      onClick={(e) => toggle("search", e.currentTarget)}>
      <Search className="size-[1.125rem]" aria-hidden />
    </button>
  );

  return (
    <header ref={header} className="relative z-40 bg-white"
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
      }}
      onClick={(e) => {
        // Following any link closes the open panel
        if ((e.target as Element).closest("a")) close();
      }}>
      {/* Desktop: one row */}
      <div className="hidden border-b border-slate-200 xl:block">
        <div className={cn(container, "flex h-[3.4375rem] items-center")}>
          <Logo />
          <span aria-hidden className="mx-4 h-5 w-px bg-slate-200" />
          <span className="mr-3 text-sm font-semibold text-ink">{productLabel}</span>
          <nav aria-label="Main" className="h-full">
            <ul className="flex h-full">
              {mainNav.map((entry) => (
                <li key={entry.label}>
                  {"menu" in entry ? (
                    <button type="button" aria-expanded={panel === entry.menu} aria-controls="header-panel"
                      onClick={(e) => toggle(entry.menu, e.currentTarget)}
                      className={cn(navItem, panel === entry.menu && "bg-slate-100")}>
                      {entry.label}
                      <ChevronDown aria-hidden className={cn("size-3.5 transition-transform duration-200", panel === entry.menu && "rotate-180")} />
                      {panel === entry.menu && <span aria-hidden className="absolute inset-x-3 bottom-0 h-0.5 bg-brand-700" />}
                    </button>
                  ) : (
                    <NavAnchor href={entry.href} className={navItem}>{entry.label}</NavAnchor>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            {searchButton}
            <ContactLink topic="sales" className="px-3 py-2 text-[0.8125rem] font-medium text-ink hover:text-brand-700">Contact Sales</ContactLink>
            <SignInLink className={buttonClass("outline", "sm")}>Sign in</SignInLink>
            <TrialLink className={buttonClass("brand", "sm")}>Try for free</TrialLink>
          </div>
        </div>
      </div>

      {/* Phone and tablet: two rows */}
      <div className="xl:hidden">
        <div className="grid h-12 grid-cols-[1fr_auto_1fr] items-center border-b border-slate-200 px-1 sm:px-4">
          <div className="flex">
            <button type="button" className={iconButton} aria-label={panel === "mobile" ? "Close menu" : "Open menu"}
              aria-expanded={panel === "mobile"} aria-controls="header-panel" onClick={(e) => toggle("mobile", e.currentTarget)}>
              {panel === "mobile" ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
            {searchButton}
          </div>
          <Logo />
          <SignInLink className="flex min-h-10 items-center gap-1.5 justify-self-end px-2 text-[0.8125rem] font-medium text-ink hover:text-brand-700">
            <User className="size-4" aria-hidden />Sign in
          </SignInLink>
        </div>
        <div className="flex h-[2.625rem] items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-2 sm:px-6">
          <button type="button" aria-expanded={panel === "mobile"} aria-controls="header-panel" onClick={(e) => toggle("mobile", e.currentTarget)}
            className="flex h-8 items-center gap-1.5 text-[0.8125rem] font-semibold text-ink">
            {productLabel}
            <ChevronDown aria-hidden className={cn("size-3.5 transition-transform", panel === "mobile" && "rotate-180")} />
          </button>
          <div className="flex items-center gap-1 sm:gap-3">
            <ContactLink topic="sales" className="px-2 py-1.5 text-xs font-medium text-ink hover:text-brand-700">Contact Sales</ContactLink>
            <TrialLink className={buttonClass("brand", "sm", "!h-7 !px-2.5 text-xs")}>Try for free</TrialLink>
          </div>
        </div>
      </div>

      <div id="header-panel" className="absolute inset-x-0 top-full">
        {mega && (
          <div className="hidden animate-drop xl:block">
            <div aria-hidden className="h-0.5 bg-linear-to-r from-sky-400 via-accent to-brand-700" />
            <div className="relative z-10 max-h-[calc(100dvh-3.6rem)] overflow-y-auto bg-white shadow-lift"><MegaMenu menu={mega} /></div>
            <div aria-hidden className="absolute inset-x-0 top-full h-dvh bg-ink/30" onClick={() => close()} />
          </div>
        )}
        {panel === "search" && (
          <div className="animate-drop border-b border-slate-200 bg-white shadow-lift">
            <SearchPanel onClose={() => close()} />
          </div>
        )}
        {panel === "mobile" && (
          <div className="h-[calc(100dvh-5.625rem)] animate-drop overflow-y-auto bg-slate-50 xl:hidden">
            <MobileMenu />
          </div>
        )}
      </div>
    </header>
  );
}
