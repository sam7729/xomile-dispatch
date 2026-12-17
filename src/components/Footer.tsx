import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries";
import { site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer({ t }: { t: Dictionary }) {
  const year = 2026;
  const f = t.footer;
  return (
    <footer className="bg-brand-900 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-3 text-sm">{f.tagline}</p>
        </div>
        <address className="text-sm not-italic">
          <p className="font-semibold text-white">{f.contact}</p>
          <p className="mt-2">
            <a className="hover:text-white" href={`tel:${site.phone.tel}`}>{site.phone.display}</a>
          </p>
          <p>
            <a className="hover:text-white" href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p className="mt-2">{t.hours}</p>
          <p className="mt-2">
            {f.mailing}: {site.address.street}, {site.address.city}, {site.address.region} {site.address.postalCode}
          </p>
        </address>
        <div className="text-sm">
          <p className="font-semibold text-white">{f.legal}</p>
          <ul className="mt-2 space-y-1">
            <li><Link className="hover:text-white" href="/privacy" hrefLang="en">{f.privacy}</Link>{f.legalNote && <span className="text-slate-400"> {f.legalNote}</span>}</li>
            <li><Link className="hover:text-white" href="/terms" hrefLang="en">{f.terms}</Link>{f.legalNote && <span className="text-slate-400"> {f.legalNote}</span>}</li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs">
        © {year} {site.legalName}. {f.rights}
      </p>
    </footer>
  );
}
