import {
  ArrowRight, BadgeDollarSign, Check, ClipboardList, Clock, FileText, Languages, Mail, MapPinned, Phone, PhoneCall, Search, ShieldCheck,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { PhotoSlot } from "@/components/PhotoSlot";
import { equipment, faqs, photos, pricingIncludes, requirements, services, site, steps } from "@/lib/site";
import { structuredData } from "@/lib/schema";

const serviceIcons = [Search, BadgeDollarSign, FileText, MapPinned, PhoneCall, ClipboardList];

// Example only, used in the flat-fee comparison.
const exampleGross = 8000;
const examplePercent = 8;

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] ${light ? "text-accent-400" : "text-brand-600"}`}>
      <span className={`h-px w-6 ${light ? "bg-accent-400" : "bg-brand-600"}`} />
      {children}
    </p>
  );
}

function SectionHeading({ eyebrow, title, intro, center = false }: { eyebrow: string; title: string; intro?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance text-slate-900 sm:text-[2.6rem] sm:leading-[1.1]">{title}</h2>
      {intro && <p className="mt-4 text-lg text-pretty text-slate-600">{intro}</p>}
    </div>
  );
}

export default function Home() {
  // JSON-LD; "<" is escaped so the text can't close the script tag.
  const jsonLd = JSON.stringify(structuredData()).replace(/</g, "\\u003c");
  const percentFee = (exampleGross * examplePercent) / 100;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <Header />
      <main id="main">
        {/* Hero */}
        <section id="top" className="relative isolate overflow-hidden bg-brand-900 text-white">
          <PhotoSlot photo={photos.hero} sizes="100vw" priority className="-z-10 object-[72%_center]" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-900/95 via-brand-900/80 to-brand-900/30" />
          <div className="mx-auto max-w-6xl px-4 pt-20 pb-28 sm:pt-28 sm:pb-36">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-accent-400 ring-1 ring-white/15 backdrop-blur">
                <ShieldCheck aria-hidden className="size-4" /> For owner-operators and small fleets
              </p>
              <h1 className="mt-6 text-[2.6rem] leading-[1.05] font-extrabold tracking-tight text-balance sm:text-6xl">
                Keep your truck loaded for a flat <span className="text-accent-400">{site.price.display}</span> a week
              </h1>
              <p className="mt-6 max-w-xl text-lg text-pretty text-slate-200">
                We find and book good-paying loads, negotiate with brokers and handle the paperwork. No percentage of your
                gross, no setup fee, no long-term contract.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a href={`tel:${site.phone.tel}`} className="inline-flex items-center justify-center gap-2 rounded-full bg-accent-400 px-7 py-3.5 font-semibold text-brand-900 shadow-lg shadow-black/20 transition hover:bg-accent-500">
                  <Phone aria-hidden className="size-5" /> Call {site.phone.display}
                </a>
                <a href="#contact" className="group inline-flex items-center justify-center gap-2 rounded-full bg-white/10 px-7 py-3.5 font-semibold ring-1 ring-white/30 backdrop-blur transition hover:bg-white/20">
                  Get started online <ArrowRight aria-hidden className="size-4 transition group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Trust strip, overlapping the hero */}
        <div className="relative z-10 mx-auto -mt-14 max-w-6xl px-4">
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-slate-200 shadow-xl shadow-brand-900/10 ring-1 ring-slate-200 lg:grid-cols-4">
            {[
              [BadgeDollarSign, site.price.display, "per truck, per week"],
              [MapPinned, "48 states", "contiguous US"],
              [Search, "DAT + Truckstop", "load boards we use"],
              [Languages, "3 languages", "English, Uzbek, Russian"],
            ].map(([Icon, big, small]) => {
              const I = Icon as typeof Check;
              return (
                <li key={big as string} className="flex items-center gap-3 bg-white p-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600"><I aria-hidden className="size-5" /></span>
                  <span>
                    <span className="block font-bold text-slate-900">{big as string}</span>
                    <span className="block text-sm text-slate-500">{small as string}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Services */}
        <section id="services" className="py-24">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeading eyebrow="Services" title="Everything a dispatcher should do for you" intro="You drive. We handle the phone calls, the load boards and the paperwork." />
            <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => {
                const Icon = serviceIcons[i];
                return (
                  <li key={s.title} className="group rounded-2xl bg-white p-7 ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/5 hover:ring-brand-600/30">
                    <span className="grid size-12 place-items-center rounded-xl bg-brand-900 text-accent-400 transition group-hover:bg-brand-600 group-hover:text-white">
                      <Icon aria-hidden className="size-6" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold text-slate-900">{s.title}</h3>
                    <p className="mt-2 text-slate-600">{s.body}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Why a flat fee */}
        <section className="bg-slate-50 py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl shadow-brand-900/20 sm:aspect-[4/3] lg:aspect-[4/5]">
              <PhotoSlot photo={photos.driver} sizes="(min-width: 1024px) 560px, 100vw" />
            </div>
            <div>
              <SectionHeading eyebrow="Why a flat fee" title="A better load should pay you more, not your dispatcher" intro={`Many dispatchers charge a percentage of every load. We charge ${site.price.display} a week per truck, however much you gross.`} />
              <div className="mt-8 overflow-hidden rounded-2xl bg-white ring-1 ring-slate-200">
                <p className="border-b border-slate-200 px-6 py-3 text-sm text-slate-500">
                  Example: a week grossing ${exampleGross.toLocaleString("en-US")}
                </p>
                <dl className="divide-y divide-slate-200">
                  <div className="flex items-center justify-between px-6 py-4">
                    <dt className="text-slate-600">Dispatcher charging {examplePercent}%</dt>
                    <dd className="font-semibold text-slate-900">${percentFee.toLocaleString("en-US")}</dd>
                  </div>
                  <div className="flex items-center justify-between bg-brand-50 px-6 py-4">
                    <dt className="font-semibold text-brand-900">{site.name}</dt>
                    <dd className="font-bold text-brand-600">{site.price.display}</dd>
                  </div>
                  <div className="flex items-center justify-between px-6 py-4">
                    <dt className="font-semibold text-slate-900">You keep</dt>
                    <dd className="text-xl font-extrabold text-green-600">+${(percentFee - site.price.amount).toLocaleString("en-US")}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="py-24">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeading eyebrow="How it works" title="On the road in four steps" center />
            <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
              <div aria-hidden className="absolute top-6 right-[12.5%] left-[12.5%] hidden h-0.5 bg-gradient-to-r from-brand-600 via-accent-400 to-brand-600 md:block" />
              {steps.map((s, i) => (
                <li key={s.title} className="relative text-center">
                  <span className="relative mx-auto grid size-12 place-items-center rounded-full bg-brand-900 text-lg font-bold text-accent-400 ring-8 ring-white">{i + 1}</span>
                  <h3 className="mt-5 text-lg font-semibold text-slate-900">{s.title}</h3>
                  <p className="mx-auto mt-2 max-w-xs text-slate-600">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Equipment */}
        <section id="equipment" className="bg-slate-50 py-24">
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeading eyebrow="Equipment" title="Equipment we dispatch" intro={`We dispatch these trailer and truck types across ${site.serviceArea}.`} />
            <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {equipment.map((e) => (
                <li key={e.title} className="group relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <PhotoSlot photo={e.photo} sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw" className="transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-900/90 via-brand-900/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <h3 className="text-xl font-bold">{e.title}</h3>
                    <p className="mt-1 text-slate-200">{e.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="relative overflow-hidden bg-brand-900 py-24 text-white">
          <div aria-hidden className="absolute -top-40 -right-40 size-[32rem] rounded-full bg-brand-600/30 blur-3xl" />
          <div aria-hidden className="absolute -bottom-40 -left-40 size-[28rem] rounded-full bg-accent-400/10 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2">
            <div>
              <Eyebrow light>Pricing</Eyebrow>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance sm:text-[2.6rem] sm:leading-[1.1]">One simple, flat price</h2>
              <p className="mt-4 max-w-lg text-lg text-slate-300">No percentage, no setup fee and no long-term contract. Cancel anytime with 7 days&apos; notice.</p>
              <p className="mt-6 text-slate-300">Billed every Friday. Pay by ACH, Zelle or card.</p>
            </div>
            <div className="rounded-3xl bg-white p-8 text-slate-900 shadow-2xl sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">Dispatch service</p>
              <p className="mt-3">
                <span className="text-6xl font-extrabold tracking-tight">{site.price.display}</span>{" "}
                <span className="text-slate-600">{site.price.unit}</span>
              </p>
              <ul className="mt-8 space-y-3">
                {pricingIncludes.map((p) => (
                  <li key={p} className="flex gap-3"><Check aria-hidden className="mt-0.5 size-5 shrink-0 text-green-600" />{p}</li>
                ))}
              </ul>
              <a href="#contact" className="mt-8 flex items-center justify-center gap-2 rounded-full bg-accent-400 px-6 py-3.5 font-semibold text-brand-900 transition hover:bg-accent-500">
                Get started <ArrowRight aria-hidden className="size-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Requirements */}
        <section id="requirements" className="py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-2">
            <div>
              <SectionHeading eyebrow="Requirements" title="What you need to get started" intro="Have these ready and we can usually start booking loads for you quickly." />
              <ul className="mt-8 space-y-3">
                {requirements.map((r) => (
                  <li key={r} className="flex items-center gap-3 rounded-xl bg-white p-4 ring-1 ring-slate-200">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-green-100 text-green-700"><Check aria-hidden className="size-4" /></span>{r}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl shadow-brand-900/20">
              <PhotoSlot photo={photos.office} sizes="(min-width: 1024px) 560px, 100vw" />
            </div>
          </div>
        </section>

        {/* Testimonials: add real customer quotes here when available.
        <section id="testimonials" className="bg-slate-50 py-24">...</section>
        */}

        {/* FAQ */}
        <section id="faq" className="bg-slate-50 py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-[1fr_1.6fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
              <p className="mt-4 text-slate-600">
                Don&apos;t see your question? Call{" "}
                <a className="font-semibold text-brand-600 hover:underline" href={`tel:${site.phone.tel}`}>{site.phone.display}</a>.
              </p>
            </div>
            <div className="space-y-3">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-2xl bg-white p-5 ring-1 ring-slate-200 open:ring-brand-600/40 sm:px-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                    <h3>{f.q}</h3>
                    <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-slate-100 text-xl leading-none text-brand-600 transition group-open:rotate-45 group-open:bg-brand-600 group-open:text-white">+</span>
                  </summary>
                  <p className="mt-3 pr-10 text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-24">
          <div className="mx-auto max-w-6xl px-4">
            <div className="grid overflow-hidden rounded-3xl bg-white shadow-2xl shadow-brand-900/10 ring-1 ring-slate-200 lg:grid-cols-[1fr_1.5fr]">
              <div className="relative overflow-hidden bg-brand-900 p-8 text-white sm:p-10">
                <div aria-hidden className="absolute -right-24 -bottom-24 size-72 rounded-full bg-brand-600/40 blur-3xl" />
                <div className="relative">
                  <Eyebrow light>Contact</Eyebrow>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-balance">Ready to keep your truck loaded?</h2>
                  <p className="mt-4 text-slate-300">Call, email or send the form and a dispatcher will get back to you during business hours.</p>
                  <ul className="mt-8 space-y-5">
                    <li><a className="flex items-center gap-3 font-semibold hover:text-accent-400" href={`tel:${site.phone.tel}`}><Phone aria-hidden className="size-5 text-accent-400" />{site.phone.display}</a></li>
                    <li><a className="flex items-center gap-3 font-semibold hover:text-accent-400" href={`mailto:${site.email}`}><Mail aria-hidden className="size-5 text-accent-400" />{site.email}</a></li>
                    <li className="flex items-center gap-3 text-slate-300"><Clock aria-hidden className="size-5 text-accent-400" />{site.hours.display}</li>
                    <li className="flex items-center gap-3 text-slate-300"><Languages aria-hidden className="size-5 text-accent-400" />{site.languages.join(", ")}</li>
                  </ul>
                </div>
              </div>
              <div className="p-6 sm:p-10">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
