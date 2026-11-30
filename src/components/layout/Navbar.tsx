"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { mainNav } from "@/config/site";
import { cn } from "@/lib/utils";
import { Button, Container } from "@/components/ui";
import { Wordmark } from "./Wordmark";

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function NavbarWithPath() {
  return <Navbar pathname={usePathname()} />;
}

export function Navbar({ pathname }: { pathname: string | null }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback((restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close(true);
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 64rem)").matches) close();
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
  }, [open, close]);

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
        <Wordmark onNavigate={() => close()} />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex min-h-11 items-center px-3 text-small transition-colors",
                      "after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:origin-left after:bg-primary after:transition-transform after:duration-200",
                      active
                        ? "font-semibold text-foreground after:scale-x-100"
                        : "text-muted hover:text-foreground after:scale-x-0 hover:after:scale-x-100",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Visibility lives on a wrapper; Button's own display class would win over "hidden". */}
          <span className="hidden sm:block">
            <Button href="/contact" size="sm">
              Start a Project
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
            <span>{open ? "Close" : "Menu"}</span>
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
          <nav aria-label="Mobile">
            <ul className="flex flex-col">
              {mainNav.map((item, index) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href} className="border-b border-border">
                    <Link
                      href={item.href}
                      onNavigate={() => close()}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex min-h-16 items-center justify-between gap-4 font-display text-h3 transition-colors",
                        active ? "font-semibold text-primary" : "text-foreground hover:text-primary",
                      )}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-caption text-muted tabular-nums">0{index + 1}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="mt-auto flex flex-col gap-3 pb-[env(safe-area-inset-bottom)]">
            <Button href="/contact" size="lg" fullWidth onClick={() => close()}>
              Start a Project
            </Button>
            <p className="text-center text-small text-muted">Replies come by email.</p>
          </div>
        </Container>
      </div>
    </header>
  );
}
