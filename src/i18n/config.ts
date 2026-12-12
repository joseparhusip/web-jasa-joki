/*
  Locale settings shared by the proxy, server components and client components.
  English is the default and lives at unprefixed URLs (/services); Indonesian
  lives under /id (/id/services). Pure module: safe to import anywhere.
*/

export const locales = ["en", "id"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Set by the language switcher; overrides the country-based guess in proxy.ts. */
export const LOCALE_COOKIE = "forvex-lang";
/** Country code from the visitor's IP, set by the proxy so client code can read it. */
export const COUNTRY_COOKIE = "forvex-country";
/** Currency picked on the English pricing table (usd | idr). */
export const CURRENCY_STORAGE_KEY = "forvex-currency";

export const hasLocale = (value: string | undefined | null): value is Locale =>
  (locales as readonly string[]).includes(value ?? "");

export const localeMeta: Record<Locale, { label: string; short: string; htmlLang: string; ogLocale: string }> = {
  en: { label: "English", short: "EN", htmlLang: "en", ogLocale: "en_US" },
  id: { label: "Bahasa Indonesia", short: "ID", htmlLang: "id", ogLocale: "id_ID" },
};

/**
 * Adds the locale prefix to an internal path. English stays unprefixed.
 * Handles "/", "/#pricing", "/contact?service=x" and "/projects/slug".
 */
export function localePath(locale: Locale, path: string): string {
  if (locale === defaultLocale || /^(https?:|mailto:|#|\?)/.test(path)) return path;
  if (path === "/") return `/${locale}`;
  if (path.startsWith("/#") || path.startsWith("/?")) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
}

/**
 * Removes a leading locale segment. The prerendered HTML sees "/en/contact"
 * while the browser shows "/contact"; both become "/contact", so client UI that
 * reads the pathname renders the same on the server and after hydration.
 */
export function stripLocale(pathname: string): string {
  const match = pathname.match(/^\/(en|id)(?=\/|$)/);
  const rest = match ? pathname.slice(match[0].length) : pathname;
  return rest === "" ? "/" : rest;
}

/** Fills {name} placeholders in dictionary strings. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (whole, key: string) => (key in values ? String(values[key]) : whole));
}
