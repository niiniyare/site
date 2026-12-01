import { cn } from "@/lib/cn";

const surface = {
  hero: "bg-[linear-gradient(180deg,#ffffff_0%,#f4f7fb_100%)]",
  tint: "bg-[linear-gradient(180deg,#ffffff_0%,#f1f4f9_100%)]",
  plain: "bg-white",
  dark: "bg-[linear-gradient(145deg,#041029_0%,#0a2347_58%,#0b2a52_100%)]",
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
      {tone === "hero" && (
        <>
          <div className="absolute top-[-10%] right-[-8%] hidden size-[560px] rounded-full bg-[radial-gradient(circle,rgb(10_92_255/0.10),transparent_70%)] lg:block" />
          <div className="absolute bottom-[-20%] left-[-6%] hidden size-[460px] rounded-full bg-[radial-gradient(circle,rgb(0_194_255/0.08),transparent_70%)] lg:block" />
        </>
      )}
      {tone === "tint" && (
        <div className="absolute top-[-15%] right-[-10%] size-[440px] rounded-full bg-[radial-gradient(circle,rgb(10_92_255/0.07),transparent_70%)]" />
      )}
      {tone === "dark" && (
        <>
          <div className="absolute top-[-25%] right-[-10%] size-[620px] animate-drift rounded-full bg-[radial-gradient(circle,rgb(0_194_255/0.16),transparent_70%)]" />
          <div className="absolute bottom-[-30%] left-[-10%] size-[520px] rounded-full bg-[radial-gradient(circle,rgb(10_92_255/0.14),transparent_70%)]" />
          <svg className="absolute inset-0 size-full opacity-40" viewBox="0 0 1200 600" preserveAspectRatio="none" fill="none">
            <path d="M-40 60 C220 140 360 10 620 90 S980 260 1260 140" stroke="rgb(0 194 255 / 0.25)" strokeWidth="2" />
            <path d="M-40 420 C260 340 420 520 700 440 S1040 300 1260 400" stroke="rgb(10 92 255 / 0.22)" strokeWidth="2" />
          </svg>
        </>
      )}
      {tone === "plain" && (
        <div className="absolute top-[-20%] right-[-12%] size-[380px] rounded-full bg-[radial-gradient(circle,rgb(10_92_255/0.05),transparent_70%)]" />
      )}
    </div>
  );
}
