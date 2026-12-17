"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { clean, equipmentOptions, validate, type ContactInput, type FieldErrors } from "@/lib/contact";

type Status = "idle" | "sending" | "sent" | "error";

const input =
  "mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/30 aria-[invalid=true]:border-red-500";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");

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
        body: JSON.stringify(raw),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok && body.ok) {
        setStatus("sent");
        form.reset();
        return;
      }
      if (body.errors) setErrors(body.errors);
      setMessage(body.error ?? "Something went wrong. Please call or email us.");
      setStatus("error");
    } catch {
      setMessage("Network error. Please check your connection, or call or email us.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center">
        <CheckCircle2 aria-hidden className="mx-auto size-10 text-green-600" />
        <p className="mt-3 text-lg font-semibold text-slate-900">Thanks! Your message was sent.</p>
        <p className="mt-1 text-slate-700">A dispatcher will contact you during business hours.</p>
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
      {errors[name] && (
        <p id={`cf-${name}-error`} className="mt-1 text-sm text-red-600">{errors[name]}</p>
      )}
    </div>
  );

  return (
    <form noValidate onSubmit={onSubmit} className="relative grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:grid-cols-2">
      {field("name", "Full name", { required: true, autoComplete: "name", maxLength: 100 })}
      {field("phone", "Phone", { required: true, type: "tel", autoComplete: "tel", maxLength: 30 })}
      {field("email", "Email", { required: true, type: "email", autoComplete: "email", maxLength: 200 })}
      {field("mcNumber", "MC number", { inputMode: "numeric", maxLength: 20, placeholder: "Optional" })}
      {field("trucks", "Number of trucks", { required: true, type: "number", min: 1, max: 500, inputMode: "numeric" })}
      <div>
        <label htmlFor="cf-equipment" className="text-sm font-medium text-slate-800">
          Equipment type<span className="text-red-600"> *</span>
        </label>
        <select
          id="cf-equipment"
          name="equipment"
          defaultValue=""
          className={input}
          aria-invalid={errors.equipment ? true : undefined}
          aria-describedby={errors.equipment ? "cf-equipment-error" : undefined}
        >
          <option value="" disabled>Choose one</option>
          {equipmentOptions.map((o) => <option key={o}>{o}</option>)}
        </select>
        {errors.equipment && <p id="cf-equipment-error" className="mt-1 text-sm text-red-600">{errors.equipment}</p>}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="cf-message" className="text-sm font-medium text-slate-800">Message</label>
        <textarea id="cf-message" name="message" rows={4} maxLength={2000} className={input}
          placeholder="Your lanes, home base, anything we should know" />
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
          className="w-full rounded-lg bg-accent-400 px-6 py-3 font-semibold text-brand-900 hover:bg-accent-500 disabled:opacity-60 sm:w-auto"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <p className="mt-3 text-xs text-slate-500">
          By sending this form you agree to be contacted about dispatch services. See our{" "}
          <a href="/privacy" className="underline">Privacy Policy</a>.
        </p>
      </div>
    </form>
  );
}
