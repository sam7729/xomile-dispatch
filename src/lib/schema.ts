import { localePath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { site } from "./site";

const inLanguage: Record<Locale, string> = { en: "en-US", uz: "uz-Latn", ru: "ru" };

/** Structured data for the home page. The FAQ matches what that language's page shows. */
export function structuredData(locale: Locale) {
  const t = getDictionary(locale);
  const pageUrl = locale === "en" ? site.url : `${site.url}${localePath(locale)}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.name,
        legalName: site.legalName,
        url: site.url,
        email: site.email,
        telephone: site.phone.tel,
        description: getDictionary("en").meta.description,
        address: {
          "@type": "PostalAddress",
          streetAddress: site.address.street,
          addressLocality: site.address.city,
          addressRegion: site.address.region,
          postalCode: site.address.postalCode,
          addressCountry: site.address.country,
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: site.phone.tel,
          email: site.email,
          availableLanguage: site.languages,
          areaServed: "US",
          hoursAvailable: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: site.hours.days,
            opens: site.hours.opens,
            closes: site.hours.closes,
          },
        },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        publisher: { "@id": `${site.url}/#organization` },
        inLanguage: ["en-US", "uz-Latn", "ru"],
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: t.pricing.cardLabel,
        serviceType: "Truck dispatching",
        provider: { "@id": `${site.url}/#organization` },
        areaServed: { "@type": "Country", name: "United States" },
        description: t.meta.description,
        inLanguage: inLanguage[locale],
        offers: {
          "@type": "Offer",
          price: site.price.amount,
          priceCurrency: "USD",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: site.price.amount,
            priceCurrency: "USD",
            unitText: "per truck per week",
            billingDuration: "P1W",
          },
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        inLanguage: inLanguage[locale],
        mainEntity: t.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
