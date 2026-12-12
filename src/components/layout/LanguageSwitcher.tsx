"use client";

import { LOCALE_COOKIE, fill, localeMeta, localePath, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/utils";

function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

/*
  EN | ID segmented switch. The choice is saved in a cookie that proxy.ts reads,
  so it wins over the country-based guess on every later visit.
  A plain <a> on purpose: changing language swaps the whole <html lang> and root
  layout, so it is a full page load, not a client-side navigation (which would
  re-render the root layout and its inline <head> script on the client).
  basePath is the current path without its locale prefix ("/contact").
*/
export function LanguageSwitcher({
  locale,
  basePath,
  t,
  onNavigate,
  className,
}: {
  locale: Locale;
  basePath: string;
  t: Dictionary["nav"];
  onNavigate?: () => void;
  className?: string;
}) {
  const remember = (target: Locale) => {
    rememberLocale(target);
    onNavigate?.();
  };

  return (
    <nav aria-label={t.languageLabel} className={className}>
      <ul className="flex items-center rounded-md border border-border-strong p-0.5">
        {locales.map((target) => {
          const active = target === locale;
          return (
            <li key={target}>
              <a
                href={localePath(target, basePath)}
                hrefLang={localeMeta[target].htmlLang}
                lang={localeMeta[target].htmlLang}
                aria-current={active ? "true" : undefined}
                aria-label={active ? localeMeta[target].label : fill(t.switchTo, { language: localeMeta[target].label })}
                onClick={() => remember(target)}
                className={cn(
                  "inline-flex h-10 min-w-10 items-center justify-center rounded-[5px] px-2.5 font-mono text-caption font-medium transition-colors",
                  active ? "bg-primary text-primary-foreground" : "text-muted hover:bg-surface hover:text-foreground",
                )}
              >
                {localeMeta[target].short}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
