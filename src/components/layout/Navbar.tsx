"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { fill, localePath, stripLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/utils";
import { Button, Container } from "@/components/ui";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Wordmark } from "./Wordmark";

type NavProps = { locale: Locale; t: Dictionary["nav"] };

/* Paths without the locale prefix; links get the prefix through localePath(). */
const navItems = [
  { key: "home", href: "/" },
  { key: "services", href: "/services" },
  { key: "projects", href: "/projects" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
] as const;

function isActive(basePath: string | null, href: string) {
  if (!basePath) return false;
  return href === "/" ? basePath === "/" : basePath === href || basePath.startsWith(`${href}/`);
}

export function NavbarWithPath(props: NavProps) {
  return <Navbar pathname={usePathname()} {...props} />;
}

export function Navbar({ pathname, locale, t }: { pathname: string | null } & NavProps) {
  // The prerendered HTML sees "/en/contact", the browser "/contact"; both become "/contact".
  const basePath = pathname === null ? null : stripLocale(pathname);
  const contactHref = localePath(locale, "/contact");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = (restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 64rem)").matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = "";
    };
  }, [open]);

  // The route stays mounted while hidden; never come back to an open menu.
  useLayoutEffect(() => () => setOpen(false), []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-background transition-[border-color] duration-200",
        scrolled || open ? "border-border" : "border-transparent",
      )}
    >
      <Container className="flex h-(--header-height) items-center justify-between gap-6">
        <Wordmark
          onNavigate={() => close()}
          href={localePath(locale, "/")}
          label={fill(t.homeLabel, { name: siteConfig.name })}
        />

        <nav aria-label={t.mainLabel} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const active = isActive(basePath, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={localePath(locale, item.href)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex min-h-11 items-center px-3 text-small transition-colors",
                      "after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:origin-left after:bg-primary after:transition-transform after:duration-200",
                      active
                        ? "font-semibold text-foreground after:scale-x-100"
                        : "text-muted hover:text-foreground after:scale-x-0 hover:after:scale-x-100",
                    )}
                  >
                    {t[item.key]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher locale={locale} basePath={basePath ?? "/"} t={t} onNavigate={() => close()} />
          {/* Visibility lives on a wrapper; Button's own display class would win over "hidden". */}
          <span className="hidden sm:block">
            <Button href={contactHref} size="sm">
              {t.startProject}
            </Button>
          </span>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex min-h-11 items-center gap-2 rounded-md border border-border-strong px-3.5 text-small font-medium transition-colors hover:border-foreground hover:bg-surface lg:hidden"
          >
            {open ? <X aria-hidden="true" className="size-4" /> : <Menu aria-hidden="true" className="size-4" />}
            <span>{open ? t.close : t.menu}</span>
          </button>
        </div>
      </Container>

      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="fixed inset-x-0 top-(--header-height) bottom-0 z-40 overflow-y-auto bg-background lg:hidden"
      >
        <Container className="flex min-h-full flex-col gap-10 py-8">
          <nav aria-label={t.mobileLabel}>
            <ul className="flex flex-col">
              {navItems.map((item, index) => {
                const active = isActive(basePath, item.href);
                return (
                  <li key={item.href} className="border-b border-border">
                    <Link
                      href={localePath(locale, item.href)}
                      onNavigate={() => close()}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-16 items-center justify-between gap-4 font-display text-h3 transition-colors",
                        active ? "font-semibold text-primary" : "text-foreground hover:text-primary",
                      )}
                    >
                      <span>{t[item.key]}</span>
                      <span className="font-mono text-caption text-muted tabular-nums">0{index + 1}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="mt-auto flex flex-col gap-3 pb-[env(safe-area-inset-bottom)]">
            <Button href={contactHref} size="lg" fullWidth onClick={() => close()}>
              {t.startProject}
            </Button>
            <p className="text-center text-small text-muted">{t.repliesByEmail}</p>
          </div>
        </Container>
      </div>
    </header>
  );
}
