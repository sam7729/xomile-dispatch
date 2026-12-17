"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { fmt, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { clean, equipmentOptions, validate, type ContactInput, type FieldErrors, type ServerErrorCode } from "@/lib/contact";
import { site } from "@/lib/site";

type Status = "idle" | "sending" | "sent" | "error";

const input =
  "mt-1.5 block w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-3 focus:bg-white text-slate-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/30 aria-[invalid=true]:border-red-500";

export function ContactForm({ locale, t }: { locale: Locale; t: Dictionary["form"] }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");
  const contactVars = { phone: site.phone.display, email: site.email };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const fieldErrors = validate(clean(raw));
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) {
      const first = Object.keys(fieldErrors)[0];
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...raw, lang: locale }),
      });
      const body: { ok?: boolean; errors?: FieldErrors; code?: ServerErrorCode } = await res.json().catch(() => ({}));
      if (res.ok && body.ok) {
        setStatus("sent");
        form.reset();
        return;
      }
      if (body.errors) setErrors(body.errors);
      setMessage(body.code ? fmt(t.server[body.code], contactVars) : t.server.generic);
      setStatus("error");
    } catch {
      setMessage(t.server.network);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
        <CheckCircle2 aria-hidden className="mx-auto size-10 text-green-600" />
        <p className="mt-3 text-lg font-semibold text-slate-900">{t.sentTitle}</p>
        <p className="mt-1 text-slate-700">{t.sentBody}</p>
      </div>
    );
  }

  const field = (name: keyof ContactInput, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={`cf-${name}`} className="text-sm font-medium text-slate-800">
        {label}
        {props.required && <span className="text-red-600"> *</span>}
      </label>
      <input
        id={`cf-${name}`}
        name={name}
        className={input}
        aria-invalid={errors[name] ? true : undefined}
        aria-describedby={errors[name] ? `cf-${name}-error` : undefined}
        {...props}
      />
      {errors[name] && name in t.errors && (
        <p id={`cf-${name}-error`} className="mt-1 text-sm text-red-600">{t.errors[name as keyof typeof t.errors]}</p>
      )}
    </div>
  );

  return (
    <form noValidate onSubmit={onSubmit} className="relative grid gap-4 sm:grid-cols-2">
      {field("name", t.name, { required: true, autoComplete: "name", maxLength: 100 })}
      {field("phone", t.phone, { required: true, type: "tel", autoComplete: "tel", maxLength: 30 })}
      {field("email", t.email, { required: true, type: "email", autoComplete: "email", maxLength: 200 })}
      {field("mcNumber", t.mcNumber, { inputMode: "numeric", maxLength: 20, placeholder: t.optional })}
      {field("trucks", t.trucks, { required: true, type: "number", min: 1, max: 500, inputMode: "numeric" })}
      <div>
        <label htmlFor="cf-equipment" className="text-sm font-medium text-slate-800">
          {t.equipment}<span className="text-red-600"> *</span>
        </label>
        <select
          id="cf-equipment"
          name="equipment"
          defaultValue=""
          className={input}
          aria-invalid={errors.equipment ? true : undefined}
          aria-describedby={errors.equipment ? "cf-equipment-error" : undefined}
        >
          <option value="" disabled>{t.choose}</option>
          {equipmentOptions.map((o) => (
            <option key={o} value={o}>{o === "Other" ? t.other : o}</option>
          ))}
        </select>
        {errors.equipment && <p id="cf-equipment-error" className="mt-1 text-sm text-red-600">{t.errors.equipment}</p>}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-message" className="text-sm font-medium text-slate-800">{t.message}</label>
        <textarea id="cf-message" name="message" rows={4} maxLength={2000} className={input} placeholder={t.messagePlaceholder} />
      </div>
      {/* Honeypot field, hidden from people and screen readers */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="cf-company">Company</label>
        <input id="cf-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="sm:col-span-2">
        {status === "error" && message && (
          <p role="alert" className="mb-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{message}</p>
        )}
        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full rounded-full bg-accent-400 px-7 py-3.5 font-semibold text-brand-900 transition hover:bg-accent-500 disabled:opacity-60 sm:w-auto"
        >
          {status === "sending" ? t.sending : t.submit}
        </button>
        <p className="mt-3 text-xs text-slate-500">
          {t.consent}{" "}
          <Link href="/privacy" hrefLang="en" className="underline">{t.privacyLink}</Link>.
        </p>
      </div>
    </form>
  );
}
