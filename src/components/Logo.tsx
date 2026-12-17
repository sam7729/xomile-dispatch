import { site } from "@/lib/site";

/** Mile-marker shield with an X. `dark` = for use on dark backgrounds. */
export function LogoMark({ dark = false, className = "size-10" }: { dark?: boolean; className?: string }) {
  const fill = dark ? "#fbbf24" : "#0b1736";
  const ink = dark ? "#0b1736" : "#fbbf24";
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden focusable="false">
      <path d="M6 9 Q32 1 58 9 V34 Q58 53 32 62 Q6 53 6 34 Z" fill={fill} />
      <path d="M10 12 Q32 5.5 54 12 V34 Q54 50 32 58 Q10 50 10 34 Z" fill="none" stroke={ink} strokeWidth="2" />
      <path d="M21 18 L43 46 M43 18 L21 46" stroke={ink} strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark dark={light} />
      <span className="leading-none">
        <span className={`block text-xl font-extrabold tracking-tight ${light ? "text-white" : "text-brand-900"}`}>Xomile</span>
        <span className={`mt-1 block text-[0.6rem] font-semibold tracking-[0.34em] ${light ? "text-accent-400" : "text-slate-500"}`}>DISPATCH</span>
        <span className="sr-only"> — {site.name}</span>
      </span>
    </span>
  );
}
