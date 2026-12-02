"use client";

import { useState } from "react";
import { Check, Link2, Mail, MessageCircle } from "lucide-react";
import { site } from "@/config/site";

const tile = "grid size-9 place-items-center rounded-md border border-white/12 bg-white/5 text-xs font-semibold text-white transition hover:bg-white/15";
const short: Record<string, string> = { TikTok: "Tk", Instagram: "Ig", Facebook: "Fb", X: "X", LinkedIn: "in", YouTube: "Yt" };

/** Social profiles when configured; otherwise ways to share this site. */
export function ShareRow() {
  const [copied, setCopied] = useState(false);

  if (site.social.length)
    return (
      <ul className="flex gap-2" aria-label="Social profiles">
        {site.social.map((s) => (
          <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className={tile}>{short[s.label]}</a></li>
        ))}
      </ul>
    );

  const text = `${site.name}: ${site.tagline} ${site.url}`;
  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.origin);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("Copy this link", window.location.origin);
    }
  }

  return (
    <div className="flex items-center gap-2">
      <span className="mr-1 text-xs text-inverse-muted">Share</span>
      <a className={tile} aria-label="Share on WhatsApp" href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer"><MessageCircle className="size-4" aria-hidden /></a>
      <a className={tile} aria-label="Share by email" href={`mailto:?subject=${encodeURIComponent(site.name)}&body=${encodeURIComponent(text)}`}><Mail className="size-4" aria-hidden /></a>
      <button type="button" className={tile} aria-label="Copy site link" onClick={copy}>
        {copied ? <Check className="size-4 text-inverse-accent" aria-hidden /> : <Link2 className="size-4" aria-hidden />}
      </button>
      <span role="status" className="sr-only">{copied ? "Link copied" : ""}</span>
    </div>
  );
}
