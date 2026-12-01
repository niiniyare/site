import { cn } from "@/lib/cn";

const surface = {
  hero: "bg-[linear-gradient(112deg,#6fd6fb_0%,#8fd1fd_28%,#afc8fe_56%,#cbd5fe_80%,#e0e7ff_100%)]",
  tint: "bg-[linear-gradient(108deg,#e2f6ff_0%,#ebf5ff_32%,#eff2ff_64%,#eae6ff_100%)]",
  plain: "bg-white",
  dark: "bg-[linear-gradient(125deg,#060b1e_0%,#09122b_44%,#111d4a_78%,#1e1b4b_100%)]",
};

/** Decorative section background: a gradient with large soft shapes. */
export function Backdrop({ tone }: { tone: keyof typeof surface }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", surface[tone])}>
      {tone === "hero" && (
        <>
          <div className="absolute top-[-18%] left-[42%] hidden h-[136%] w-[78%] rounded-full bg-[linear-gradient(125deg,rgb(255_255_255/0.36),rgb(224_231_255/0.18)_46%,rgb(165_180_252/0.06))] lg:block" />
          <div className="absolute top-[6%] right-0 hidden h-[44%] w-[20%] bg-linear-to-b from-sky-300 to-sky-400 lg:block" />
          <div className="absolute top-[8%] right-[10%] hidden size-[420px] animate-drift rounded-full bg-accent lg:block" />
          <div className="absolute top-[14%] -right-[4%] hidden h-1/2 w-[27%] rounded-l-full bg-brand-700 lg:block" />
          <div className="absolute -bottom-[32%] left-1/2 hidden h-[620px] w-[820px] rounded-full bg-sky-500 lg:block" />
          <div className="absolute -right-20 -bottom-24 size-72 rounded-full bg-sky-400/60 lg:hidden" />
        </>
      )}
      {(tone === "tint" || tone === "dark") && (
        <div className="hidden md:block">
          <div className={cn("absolute top-[-20%] left-[40%] h-[145%] w-[78%] rounded-full bg-linear-to-br to-transparent", tone === "tint" ? "from-white/60" : "from-white/[0.03]")} />
          <div className={cn("absolute top-0 right-0 h-[45%] w-[19%]", tone === "tint" ? "bg-linear-to-b from-sky-300/50 to-sky-400/50" : "bg-sky-500/20")} />
          <div className={cn("absolute top-[10%] -right-[4%] h-[52%] w-[25%] rounded-l-full", tone === "tint" ? "bg-brand-700/10" : "bg-brand-700/35")} />
          <div className={cn("absolute -bottom-[30%] left-[48%] h-[600px] w-[800px] rounded-full", tone === "tint" ? "bg-sky-300/25" : "bg-sky-300/15")} />
          {tone === "dark" && <div className="absolute top-[4%] right-[8%] size-[464px] animate-drift rounded-full bg-accent/25" />}
        </div>
      )}
      {tone === "plain" && (
        <>
          <div className="absolute -top-40 -right-40 size-[420px] rounded-full bg-sky-100/70" />
          <div className="absolute -bottom-32 -left-40 size-[380px] rounded-full bg-violet-100/55" />
        </>
      )}
    </div>
  );
}
