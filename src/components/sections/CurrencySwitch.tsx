"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { COUNTRY_COOKIE, CURRENCY_STORAGE_KEY } from "@/i18n/config";
import type { Currency } from "@/data/pricing";

/*
  Currency for the English pricing table. Both prices are already in the HTML;
  this only decides which one is visible.
  Order: the visitor's own pick, then Rupiah for visitors in Indonesia (country
  cookie from the proxy), then dollars. The server always renders dollars, so
  the page never depends on JavaScript to show a price.
*/

const CHANGE_EVENT = "forvex-currency-change";

function readCurrency(): Currency {
  try {
    const saved = window.localStorage.getItem(CURRENCY_STORAGE_KEY);
    if (saved === "usd" || saved === "idr") return saved;
  } catch {
    // Storage can be blocked; fall back to the country.
  }
  const country = document.cookie.match(new RegExp(`(?:^|; )${COUNTRY_COOKIE}=([^;]*)`))?.[1];
  return country === "ID" ? "idr" : "usd";
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function saveCurrency(next: Currency) {
  try {
    window.localStorage.setItem(CURRENCY_STORAGE_KEY, next);
  } catch {
    // Not saved, but the switch below still applies for this page view.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

const useCurrency = () => useSyncExternalStore(subscribe, readCurrency, () => "usd" as Currency);

/** Wraps the price list; CSS hides the price spans of the other currency. */
export function CurrencyScope({ children, className }: { children: ReactNode; className?: string }) {
  const currency = useCurrency();
  return (
    <div data-currency={currency} className={className}>
      {children}
    </div>
  );
}

type ToggleProps = { label: string; usdLabel: string; idrLabel: string };

export function CurrencyToggle({ label, usdLabel, idrLabel }: ToggleProps) {
  const currency = useCurrency();
  const options: { value: Currency; short: string; long: string }[] = [
    { value: "usd", short: "USD", long: usdLabel },
    { value: "idr", short: "IDR", long: idrLabel },
  ];

  return (
    <div role="group" aria-label={label} className="inline-flex items-center gap-3">
      <span className="text-small text-muted">{label}</span>
      <span className="inline-flex rounded-md border border-border-strong p-0.5">
        {options.map((option) => {
          const active = currency === option.value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              aria-label={option.long}
              title={option.long}
              onClick={() => saveCurrency(option.value)}
              className={`inline-flex h-10 min-w-12 items-center justify-center rounded-[5px] px-3 font-mono text-caption font-medium transition-colors ${
                active ? "bg-primary text-primary-foreground" : "text-muted hover:bg-surface hover:text-foreground"
              }`}
            >
              {option.short}
            </button>
          );
        })}
      </span>
    </div>
  );
}
