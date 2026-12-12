import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale, localePath, type Locale } from "./config";
import { dictionaries } from "./dictionaries";

/* Server-only helpers. next/root-params fails the build if this is imported by a Client Component. */

export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!hasLocale(value)) notFound();
  return value;
}

export async function getI18n() {
  const locale = await getLocale();
  return {
    locale,
    t: dictionaries[locale],
    href: (path: string) => localePath(locale, path),
  };
}
