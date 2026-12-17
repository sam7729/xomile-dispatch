import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects and uses information sent through xomile.com.`,
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy">
      {/* LEGAL REVIEW: add the effective date. */}
      <p>Effective date: [to be added]</p>
      <p>
        This policy explains how {site.legalName} (&quot;{site.name}&quot;, &quot;we&quot;) handles information
        you share with us through this website.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>Details you send in our contact form: name, phone, email, MC number, number of trucks, equipment type and your message.</li>
        <li>Documents you send us to start service, such as your authority, insurance certificate and W-9.</li>
        <li>Basic technical data our hosting provider records, such as IP address and browser type, used for security and to stop spam.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To reply to you and provide dispatch services.</li>
        <li>To set you up with brokers when you ask us to book loads for you.</li>
        <li>To protect the site from spam and abuse.</li>
      </ul>
      <p>We do not sell your information.</p>
      <h2>Who we share it with</h2>
      <p>
        We share information with service providers that help us run the business, such as our website host and email
        provider, and with brokers and shippers as needed to book your loads.
      </p>
      {/* LEGAL REVIEW: state retention period and any analytics tools used. */}
      <h2>How long we keep it</h2>
      <p>[Retention period to be added.]</p>
      <h2>Your choices</h2>
      <p>
        To see, correct or delete your information, email <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
      <h2>Contact</h2>
      <p>{site.legalName}, {site.address.street}, {site.address.city}, {site.address.region} {site.address.postalCode}. Email: {site.email}.</p>
    </LegalPage>
  );
}
