import { getDictionary } from "@/i18n/dictionaries";
import { Header } from "./Header";
import { Footer } from "./Footer";

// Legal pages are English only for now.
export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  const t = getDictionary("en");
  return (
    <>
      <Header locale="en" t={{ nav: t.nav, header: t.header }} home={false} />
      <main id="main" className="mx-auto w-full max-w-3xl flex-1 px-4 py-16">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">{title}</h1>
        <p className="mt-4 rounded-lg bg-amber-50 p-4 text-sm text-amber-900 ring-1 ring-amber-200">
          Draft: this page has not been reviewed by a lawyer yet and will be updated before it is final.
        </p>
        <div className="mt-8 space-y-4 text-slate-700 [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-slate-900 [&_ul]:list-disc [&_ul]:pl-6">
          {children}
        </div>
      </main>
      <Footer t={t} />
    </>
  );
}
