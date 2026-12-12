import { NextResponse, type NextRequest } from "next/server";
import { COUNTRY_COOKIE, LOCALE_COOKIE, defaultLocale, hasLocale } from "@/i18n/config";

/*
  Language routing.
  - English (default) is served at unprefixed URLs: /services is rendered from /en/services.
  - Indonesian lives at /id/... and is served as is.
  - /en/... is redirected to the unprefixed URL, so every page has one address.
  - A visitor on an unprefixed URL is sent to /id when they prefer Indonesian:
    first the cookie set by the language switcher, otherwise the country Vercel
    detects from their IP (x-vercel-ip-country). A visitor in Indonesia therefore
    lands on the Indonesian site with Rupiah prices without clicking anything,
    and anyone who picks English keeps English.
  Search engine crawlers are never redirected by country, so both versions get indexed.
*/

const BOT = /bot|crawler|spider|crawling|preview|facebookexternalhit|whatsapp|slurp|lighthouse/i;

function preferredLocale(request: NextRequest) {
  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  if (hasLocale(saved)) return saved;
  if (BOT.test(request.headers.get("user-agent") ?? "")) return defaultLocale;
  return request.headers.get("x-vercel-ip-country")?.toUpperCase() === "ID" ? "id" : defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const first = pathname.split("/")[1];

  if (first === "id") return NextResponse.next();

  if (first === defaultLocale) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(defaultLocale.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }

  const rest = pathname === "/" ? "" : pathname;

  if (preferredLocale(request) === "id") {
    const url = request.nextUrl.clone();
    url.pathname = `/id${rest}`;
    // Temporary: the same URL serves English to everyone who prefers it.
    return NextResponse.redirect(url, 307);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${defaultLocale}${rest}`;
  const response = NextResponse.rewrite(url);

  // Lets the English pricing table open in Rupiah for visitors in Indonesia who chose English.
  const country = request.headers.get("x-vercel-ip-country")?.toUpperCase();
  if (country && /^[A-Z]{2}$/.test(country) && request.cookies.get(COUNTRY_COOKIE)?.value !== country) {
    response.cookies.set(COUNTRY_COOKIE, country, { path: "/", maxAge: 60 * 60 * 24, sameSite: "lax" });
  }
  return response;
}

export const config = {
  // Pages only: skip the API, Next.js internals, metadata routes and any file with an extension.
  matcher: ["/((?!api|_next|_vercel|opengraph-image|twitter-image|icon|apple-icon|.*\\..*).*)"],
};
