import { site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  const year = 2026;
  return (
    <footer className="bg-brand-900 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div>
          <Logo light />
          <p className="mt-3 text-sm">Truck dispatch for owner-operators and small fleets.</p>
        </div>
        <address className="text-sm not-italic">
          <p className="font-semibold text-white">Contact</p>
          <p className="mt-2">
            <a className="hover:text-white" href={`tel:${site.phone.tel}`}>{site.phone.display}</a>
          </p>
          <p>
            <a className="hover:text-white" href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p className="mt-2">{site.hours.display}</p>
          <p className="mt-2">
            Mailing address: {site.address.street}, {site.address.city}, {site.address.region}{" "}
            {site.address.postalCode}
          </p>
        </address>
        <div className="text-sm">
          <p className="font-semibold text-white">Legal</p>
          <ul className="mt-2 space-y-1">
            <li><a className="hover:text-white" href="/privacy">Privacy Policy</a></li>
            <li><a className="hover:text-white" href="/terms">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 py-4 text-center text-xs">
        © {year} {site.legalName}. All rights reserved.
      </p>
    </footer>
  );
}
