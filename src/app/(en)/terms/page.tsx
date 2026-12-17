import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms for using xomile.com and ${site.name} dispatch services.`,
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <LegalPage title="Terms of Service">
      {/* LEGAL REVIEW: add the effective date. */}
      <p>Effective date: [to be added]</p>
      <p>
        These terms apply to your use of this website and to dispatch services from {site.legalName}, an Arizona
        limited liability company. Your signed dispatch agreement contains the full terms of service and controls if
        it conflicts with this page.
      </p>
      <h2>Our service</h2>
      <p>
        We are a dispatch service, not a broker or a carrier. We find and book loads on your behalf, only with your
        approval. Brokers or your factoring company pay you directly.
      </p>
      <h2>Fees and billing</h2>
      <p>
        Our fee is {site.price.display} per truck, per week. There is no setup fee. We bill every Friday, and you can pay
        by ACH, Zelle or card.
      </p>
      <h2>Cancellation</h2>
      <p>There is no long-term contract. You can cancel anytime with 7 days&apos; notice.</p>
      <h2>Your responsibilities</h2>
      <p>
        You are responsible for keeping your operating authority and insurance active, following safety and
        hours-of-service rules, and the safe operation of your equipment.
      </p>
      {/* LEGAL REVIEW: limitation of liability, governing law, dispute resolution. */}
      <h2>Limitation of liability</h2>
      <p>[To be added after legal review.]</p>
      <h2>Governing law</h2>
      <p>[To be added after legal review.]</p>
      <h2>Contact</h2>
      <p>Questions about these terms: <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </LegalPage>
  );
}
