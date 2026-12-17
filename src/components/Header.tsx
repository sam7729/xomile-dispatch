"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { sectionIds, site } from "@/lib/site";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";

type HeaderText = { nav: Dictionary["nav"]; header: Dictionary["header"] };

export function Header({ locale, t, home = true }: { locale: Locale; t: HeaderText; home?: boolean }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const homePath = localePath(locale);
  const href = (id: string) => (home ? `#${id}` : `${homePath}#${id}`);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-3 px-4">
        <a href={home ? "#top" : homePath} aria-label={t.header.home}>
          <Logo />
        </a>
        <nav aria-label={t.header.mainNav} className="hidden xl:block">
          <ul className="flex items-center gap-6 text-sm font-medium text-slate-700">
            {sectionIds.map((id) => (
              <li key={id}>
                <a className="hover:text-brand-600" href={href(id)}>{t.nav[id]}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitcher locale={locale} label={t.header.language} />
          <a
            href={`tel:${site.phone.tel}`}
            className="hidden items-center gap-2 rounded-full bg-brand-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-600 sm:inline-flex"
          >
            <Phone aria-hidden className="size-4" /> {site.phone.display}
          </a>
          <button
            ref={buttonRef}
            type="button"
            className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.header.closeMenu : t.header.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label={t.header.mobileNav} className="border-t border-slate-200 bg-white xl:hidden">
          <ul className="mx-auto max-w-6xl px-4 py-2">
            {sectionIds.map((id) => (
              <li key={id}>
                <a
                  className="block rounded px-2 py-3 font-medium text-slate-800 hover:bg-slate-50"
                  href={href(id)}
                  onClick={() => setOpen(false)}
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
            <li>
              <a
                href={`tel:${site.phone.tel}`}
                className="my-2 flex items-center justify-center gap-2 rounded-full bg-brand-900 px-4 py-3 font-semibold text-white"
              >
                <Phone aria-hidden className="size-4" /> {t.header.call} {site.phone.display}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
