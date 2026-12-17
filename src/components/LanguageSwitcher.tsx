"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { languageNames, localePath, locales, type Locale } from "@/i18n/config";

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="language-menu"
        aria-label={`${label}: ${languageNames[locale]}`}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50 hover:ring-slate-300"
      >
        <Globe aria-hidden className="size-4 text-brand-600" />
        {locale.toUpperCase()}
        <ChevronDown aria-hidden className={`size-3.5 transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul
          id="language-menu"
          className="absolute right-0 z-50 mt-2 w-44 overflow-hidden rounded-2xl bg-white p-1.5 shadow-xl shadow-brand-900/10 ring-1 ring-slate-200"
        >
          {locales.map((l) => (
            <li key={l}>
              <a
                href={localePath(l)}
                hrefLang={l}
                lang={l}
                aria-current={l === locale ? "true" : undefined}
                // Keep the reader on the same section when switching language.
                onClick={(e) => {
                  if (l === locale) {
                    e.preventDefault();
                    setOpen(false);
                    return;
                  }
                  if (window.location.hash) e.currentTarget.href = localePath(l) + window.location.hash;
                }}
                className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm ${
                  l === locale ? "bg-brand-50 font-semibold text-brand-900" : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                <span>
                  {languageNames[l]} <span className="ml-1 text-xs text-slate-400">{l.toUpperCase()}</span>
                </span>
                {l === locale && <Check aria-hidden className="size-4 text-brand-600" />}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
