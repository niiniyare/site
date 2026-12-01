import { setupTrack } from "@/content/home";

/** Original artwork standing in for a support photo until a licensed one is supplied. */
export function SupportPanel() {
  return (
    <div className="relative flex min-h-[30rem] flex-col justify-end overflow-hidden bg-slate-100 lg:min-h-full">
      <svg viewBox="0 0 400 560" preserveAspectRatio="xMidYMin slice" className="absolute inset-0 size-full" role="img" aria-label="Illustration of a setup guide wearing a headset">
        <rect width="400" height="560" fill="#f1f5f9" />
        <circle cx="200" cy="235" r="235" fill="#d9e2ee" />
        <circle cx="200" cy="235" r="165" fill="#e8eef7" />
        {/* shoulders */}
        <path d="M52 560c0-128 58-196 148-196s148 68 148 196z" fill="#1e1b4b" />
        <path d="M160 370l40 62 40-62z" fill="#bae6fd" />
        <rect x="176" y="296" width="48" height="84" rx="22" fill="#8a5a44" />
        {/* hair, head and face */}
        <path d="M112 214c0-70 38-116 90-116s88 44 88 112c0 54-12 108-26 122H140c-18-20-28-68-28-118z" fill="#1c1917" />
        <ellipse cx="200" cy="226" rx="66" ry="88" fill="#a06c52" />
        <path d="M133 207c4-56 34-80 70-80s62 24 66 78c-30-4-58-18-76-44-12 22-34 40-60 46z" fill="#1c1917" />
        <g fill="#1c1917"><circle cx="175" cy="228" r="5.5" /><circle cx="227" cy="228" r="5.5" /></g>
        <path d="M171 265q30 27 60 0" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
        {/* headset */}
        <path d="M124 224c0-70 32-112 77-112s76 42 76 112" fill="none" stroke="#4338ca" strokeWidth="9" />
        <rect x="112" y="212" width="24" height="48" rx="12" fill="#4338ca" />
        <rect x="264" y="212" width="24" height="48" rx="12" fill="#4338ca" />
        <path d="M124 255c4 34 26 48 56 46" fill="none" stroke="#4338ca" strokeWidth="6" strokeLinecap="round" />
        <circle cx="184" cy="301" r="8" fill="#0ea5e9" />
      </svg>
      <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/50 via-transparent to-transparent" />
      <div className="relative m-4 rounded-lg border border-white/80 bg-white/95 p-4 shadow-lift">
        <p className="text-[0.6875rem] font-semibold tracking-[0.12em] text-brand-950 uppercase">How a start works</p>
        <ol className="mt-3 grid grid-cols-3 gap-2">
          {setupTrack.map((item, i) => (
            <li key={item.title} className="rounded-md border border-sky-100 bg-sky-50 p-2.5">
              <span className="block text-[0.6875rem] font-semibold text-sky-800" aria-hidden>0{i + 1}</span>
              <span className="mt-1 block text-[0.6875rem] leading-4 font-semibold text-ink">{item.title}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
