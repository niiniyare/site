import { cn } from "@/lib/cn";

const surface = {
  hero: "bg-linear-to-b from-bg to-bg-tint",
  tint: "bg-linear-to-b from-bg to-bg-tint",
  plain: "bg-bg",
  dark: "bg-inverse-band",
};

/**
 * Decorative section background. Light tones (`hero`/`tint`/`plain`) stay a
 * calm white-to-cool-grey wash with hairline-weight glow, not translucent
 * circles; `dark` is the full-bleed navy surface with soft blue glow curves,
 * echoing the logo's dark variant.
 */
export function Backdrop({ tone }: { tone: keyof typeof surface }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", surface[tone])}>
      {tone === "tint" && (
        <div className="absolute top-[-15%] right-[-10%] size-[440px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_8%,transparent),transparent_70%)]" />
      )}
      {tone === "dark" && (
        <>
          <div className="absolute top-[-25%] right-[-10%] size-[620px] animate-drift rounded-full bg-[radial-gradient(circle,var(--inverse-glow),transparent_70%)]" />
          <div className="absolute bottom-[-30%] left-[-10%] size-[520px] rounded-full bg-[radial-gradient(circle,var(--inverse-glow-2),transparent_70%)]" />
          <svg className="absolute inset-0 size-full opacity-80" viewBox="0 0 1200 600" preserveAspectRatio="none" fill="none">
            <path d="M-40 60 C220 140 360 10 620 90 S980 260 1260 140" stroke="var(--inverse-glow)" strokeWidth="2" />
            <path d="M-40 420 C260 340 420 520 700 440 S1040 300 1260 400" stroke="var(--inverse-glow-2)" strokeWidth="2" />
          </svg>
        </>
      )}
      {tone === "plain" && (
        <div className="absolute top-[-20%] right-[-12%] size-[380px] rounded-full bg-[radial-gradient(circle,color-mix(in_srgb,var(--accent)_6%,transparent),transparent_70%)]" />
      )}
    </div>
  );
}
