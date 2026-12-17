export const locales = ["en", "uz", "ru"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** Home page path for a locale: English lives at "/", others under "/uz", "/ru". */
export const localePath = (locale: Locale) => (locale === "en" ? "/" : `/${locale}`);

export const languageNames: Record<Locale, string> = { en: "English", uz: "O‘zbekcha", ru: "Русский" };
export const ogLocales: Record<Locale, string> = { en: "en_US", uz: "uz_UZ", ru: "ru_RU" };

/** Fill "{name}" placeholders in a translated string. */
export function fmt(template: string, vars: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => (key in vars ? String(vars[key]) : `{${key}}`));
}
