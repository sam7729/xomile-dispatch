import { Check, ClipboardList, FileText, Mail, MapPinned, Phone, PhoneCall, Search, BadgeDollarSign, Clock, Languages } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { equipment, faqs, pricingIncludes, requirements, services, site, steps } from "@/lib/site";
import { structuredData } from "@/lib/schema";

const serviceIcons = [Search, BadgeDollarSign, FileText, MapPinned, PhoneCall, ClipboardList];

function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-lg text-slate-600">{intro}</p>}
    </div>
  );
}

export default function Home() {
  // JSON-LD; "<" is escaped so the text can't close the script tag.
  const jsonLd = JSON.stringify(structuredData()).replace(/</g, "\\u003c");

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <Header />
      <main id="main">
        {/* Hero */}
        <section id="top" className="bg-brand-900 text-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:py-24 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div>
              <p className="inline-block rounded-full bg-white/10 px-3 py-1 text-sm text-accent-400">
                For owner-operators and small fleets
              </p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
                Truck dispatch for a flat {site.price.display} a week
              </h1>
              <p className="mt-5 max-w-xl text-lg text-slate-300">
                We find and book good-paying loads, negotiate with brokers and handle the paperwork,
                so you can keep your truck moving. No percentage of your gross, no setup fee, no
                long-term contract.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={`tel:${site.phone.tel}`} className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-400 px-6 py-3 font-semibold text-brand-900 hover:bg-accent-500">
                  <Phone aria-hidden className="size-5" /> Call {site.phone.display}
                </a>
                <a href="#contact" className="inline-flex items-center justify-center rounded-lg border border-white/30 px-6 py-3 font-semibold hover:bg-white/10">
                  Get started online
                </a>
              </div>
            </div>
            <ul className="grid gap-3 rounded-2xl bg-white/5 p-6 text-slate-200 ring-1 ring-white/10">
              {[
                [BadgeDollarSign, `${site.price.display} per truck, per week`],
                [MapPinned, "All 48 contiguous states"],
                [Search, "Loads from DAT and Truckstop"],
                [Clock, "Mon–Sat, 7am–7pm Arizona time"],
                [Languages, "English, Uzbek and Russian"],
              ].map(([Icon, text]) => {
                const I = Icon as typeof Check;
                return (
                  <li key={text as string} className="flex items-center gap-3">
                    <I aria-hidden className="size-5 shrink-0 text-accent-400" /> {text as string}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-20">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeading eyebrow="Services" title="Everything a dispatcher should do for you" intro="You drive. We handle the phone calls, the load boards and the paperwork." />
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => {
                const Icon = serviceIcons[i];
                return (
                  <li key={s.title} className="rounded-2xl border border-slate-200 p-6">
                    <Icon aria-hidden className="size-8 text-brand-600" />
                    <h3 className="mt-4 text-lg font-semibold text-slate-900">{s.title}</h3>
                    <p className="mt-2 text-slate-600">{s.body}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="bg-slate-50 py-20">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeading eyebrow="How it works" title="Start in four simple steps" />
            <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                  <span className="grid size-10 place-items-center rounded-full bg-brand-600 font-bold text-white">{i + 1}</span>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">{s.title}</h3>
                  <p className="mt-2 text-slate-600">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Equipment */}
        <section id="equipment" className="py-20">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeading eyebrow="Equipment" title="Equipment we dispatch" intro={`We dispatch these trailer and truck types across ${site.serviceArea}.`} />
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {equipment.map((e) => (
                <li key={e.title} className="flex gap-3 rounded-xl border border-slate-200 p-5">
                  <Check aria-hidden className="mt-0.5 size-5 shrink-0 text-brand-600" />
                  <div>
                    <h3 className="font-semibold text-slate-900">{e.title}</h3>
                    <p className="text-slate-600">{e.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="bg-brand-900 py-20 text-white">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-wider text-accent-400">Pricing</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">One simple, flat price</h2>
              <p className="mt-4 text-lg text-slate-300">Most dispatchers take 5–10% of your gross. We charge a flat weekly fee, so a better-paying load means more money in your pocket, not ours.</p>
            </div>
            <div className="mx-auto mt-12 max-w-lg rounded-2xl bg-white p-8 text-slate-900 shadow-xl">
              <p className="text-center">
                <span className="text-5xl font-bold">{site.price.display}</span>{" "}
                <span className="text-slate-600">{site.price.unit}</span>
              </p>
              <p className="mt-2 text-center text-sm text-slate-600">No setup fee · No percentage · Cancel anytime with 7 days&apos; notice</p>
              <ul className="mt-6 space-y-3">
                {pricingIncludes.map((p) => (
                  <li key={p} className="flex gap-3"><Check aria-hidden className="size-5 shrink-0 text-green-600" />{p}</li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-slate-600">Billed every Friday. Pay by ACH, Zelle or card.</p>
              <a href="#contact" className="mt-6 block rounded-lg bg-accent-400 px-6 py-3 text-center font-semibold text-brand-900 hover:bg-accent-500">Get started</a>
            </div>
          </div>
        </section>

        {/* Requirements */}
        <section id="requirements" className="py-20">
          <div className="mx-auto max-w-3xl px-4">
            <SectionHeading eyebrow="Requirements" title="What you need to get started" />
            <ul className="mt-10 space-y-3">
              {requirements.map((r) => (
                <li key={r} className="flex gap-3 rounded-xl border border-slate-200 p-4"><Check aria-hidden className="size-5 shrink-0 text-brand-600" />{r}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Testimonials: add real customer quotes here when available.
        <section id="testimonials" className="bg-slate-50 py-20">...</section>
        */}

        {/* FAQ */}
        <section id="faq" className="bg-slate-50 py-20">
          <div className="mx-auto max-w-3xl px-4">
            <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
            <div className="mt-10 space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-xl bg-white p-5 ring-1 ring-slate-200">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
                    <h3>{f.q}</h3>
                    <span aria-hidden className="text-2xl leading-none text-brand-600 transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-20">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">Contact</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Ready to keep your truck loaded?</h2>
              <p className="mt-4 text-lg text-slate-600">Call us, email us, or send the form and a dispatcher will get back to you during business hours.</p>
              <ul className="mt-8 space-y-4 text-slate-800">
                <li><a className="flex items-center gap-3 font-semibold hover:text-brand-600" href={`tel:${site.phone.tel}`}><Phone aria-hidden className="size-5 text-brand-600" />{site.phone.display}</a></li>
                <li><a className="flex items-center gap-3 font-semibold hover:text-brand-600" href={`mailto:${site.email}`}><Mail aria-hidden className="size-5 text-brand-600" />{site.email}</a></li>
                <li className="flex items-center gap-3"><Clock aria-hidden className="size-5 text-brand-600" />{site.hours.display}</li>
                <li className="flex items-center gap-3"><Languages aria-hidden className="size-5 text-brand-600" />{site.languages.join(", ")}</li>
              </ul>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
