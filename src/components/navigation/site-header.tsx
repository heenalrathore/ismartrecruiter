"use client";

import { ChevronDown, Globe, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { languages, navGroups, secondaryNav } from "@/lib/content";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [lang, setLang] = useState<string>(languages[0]);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setLangOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handlePointerDown(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
        setLangOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
        setLangOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-ink-200 bg-white/95 backdrop-blur">
      <nav aria-label="Main" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" ref={navRef}>
        <div className="flex items-center justify-between gap-6 py-4">
          <Logo />

          <ul className="hidden items-center gap-1 lg:flex">
            {navGroups.map((group) => {
              const isOpen = openMenu === group.label;

              if (!group.columns) {
                return (
                  <li key={group.label}>
                    <Link
                      className={cn(
                        "rounded-lg px-3.5 py-2 text-sm font-medium text-ink-700 transition hover:bg-ink-100 hover:text-ink-900",
                        pathname === group.href && "text-brand-600"
                      )}
                      href={group.href ?? "/"}
                    >
                      {group.label}
                    </Link>
                  </li>
                );
              }

              return (
                <li className="relative" key={group.label}>
                  <button
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    className={cn(
                      "inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium text-ink-700 transition hover:bg-ink-100 hover:text-ink-900",
                      isOpen && "bg-ink-100 text-ink-900"
                    )}
                    onClick={() => setOpenMenu(isOpen ? null : group.label)}
                    type="button"
                  >
                    {group.label}
                    <ChevronDown
                      aria-hidden="true"
                      className={cn("size-4 transition-transform", isOpen && "rotate-180")}
                    />
                  </button>

                  {isOpen ? (
                    <div className="absolute left-1/2 top-full z-50 mt-2 w-max max-w-[min(46rem,calc(100vw-3rem))] -translate-x-1/2 animate-fade-in rounded-2xl border border-ink-200 bg-white p-6 shadow-soft">
                      <div className="grid gap-8 sm:grid-cols-2">
                        {group.columns.map((column) => (
                          <div key={column.title}>
                            <p className="mb-3 text-xs font-bold uppercase tracking-wide text-ink-400">
                              {column.title}
                            </p>
                            <ul className="space-y-1">
                              {column.items.map((item) => (
                                <li key={item.label}>
                                  <Link
                                    className="block rounded-lg px-3 py-2 transition hover:bg-brand-50"
                                    href={item.href}
                                  >
                                    <span className="flex items-center gap-2 text-sm font-semibold text-ink-900">
                                      {item.label}
                                      {item.badge ? (
                                        <span className="rounded-full bg-brand-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-brand-700">
                                          {item.badge}
                                        </span>
                                      ) : null}
                                    </span>
                                    {item.description ? (
                                      <span className="mt-0.5 block text-xs text-ink-500">{item.description}</span>
                                    ) : null}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>

                      {group.footerLinks ? (
                        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-ink-100 pt-5">
                          {group.footerLinks.map((link) => (
                            <Link
                              className="text-sm font-semibold text-brand-600 transition hover:text-brand-700"
                              href={link.href}
                              key={link.label}
                            >
                              {link.label}
                            </Link>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-3 lg:flex">
            <div className="relative">
              <button
                aria-expanded={langOpen}
                aria-haspopup="true"
                aria-label="Change language"
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-sm font-medium text-ink-600 transition hover:bg-ink-100"
                onClick={() => setLangOpen((open) => !open)}
                type="button"
              >
                <Globe aria-hidden="true" className="size-4" />
                {lang}
                <ChevronDown aria-hidden="true" className={cn("size-3.5 transition-transform", langOpen && "rotate-180")} />
              </button>
              {langOpen ? (
                <ul className="absolute right-0 top-full z-50 mt-2 w-28 animate-fade-in overflow-hidden rounded-xl border border-ink-200 bg-white py-1 shadow-soft">
                  {languages.map((code) => (
                    <li key={code}>
                      <button
                        className={cn(
                          "block w-full px-4 py-2 text-left text-sm text-ink-700 transition hover:bg-brand-50 hover:text-brand-700",
                          code === lang && "font-semibold text-brand-600"
                        )}
                        onClick={() => {
                          setLang(code);
                          setLangOpen(false);
                        }}
                        type="button"
                      >
                        {code}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            <Link
              className="rounded-lg px-3 py-2 text-sm font-semibold text-ink-700 transition hover:text-brand-600"
              href="/demo"
            >
              Login
            </Link>
            <ButtonLink href="/demo" size="sm" variant="amber">
              Get a Demo
            </ButtonLink>
          </div>

          <button
            aria-controls="mobile-menu"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex size-11 items-center justify-center rounded-lg border border-ink-200 text-ink-800 lg:hidden"
            onClick={() => setMobileOpen((open) => !open)}
            type="button"
          >
            {mobileOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>

        {mobileOpen ? (
          <div className="border-t border-ink-200 py-4 lg:hidden" id="mobile-menu">
            <ul className="space-y-1">
              {navGroups.map((group) => (
                <li key={group.label}>
                  {group.columns ? (
                    <details className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold text-ink-900 hover:bg-ink-50">
                        {group.label}
                        <ChevronDown
                          aria-hidden="true"
                          className="size-4 transition-transform group-open:rotate-180"
                        />
                      </summary>
                      <div className="space-y-4 px-3 pb-3 pt-2">
                        {group.columns.map((column) => (
                          <div key={column.title}>
                            <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-ink-400">
                              {column.title}
                            </p>
                            <ul className="space-y-0.5">
                              {column.items.map((item) => (
                                <li key={item.label}>
                                  <Link
                                    className="block rounded-lg px-2 py-1.5 text-sm text-ink-700 hover:bg-brand-50 hover:text-brand-700"
                                    href={item.href}
                                  >
                                    {item.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </details>
                  ) : (
                    <Link
                      className="block rounded-lg px-3 py-2.5 text-sm font-semibold text-ink-900 hover:bg-ink-50"
                      href={group.href ?? "/"}
                    >
                      {group.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-4 space-y-1 border-t border-ink-100 pt-4">
              <p className="px-3 pb-1 text-xs font-bold uppercase tracking-wide text-ink-400">Solutions</p>
              {secondaryNav.map((item) => (
                <Link
                  className="block rounded-lg px-3 py-2 text-sm text-ink-700 hover:bg-ink-50"
                  href={item.href}
                  key={item.label}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="mt-4 flex flex-col gap-2 border-t border-ink-100 pt-4">
              <ButtonLink className="w-full" href="/demo" variant="secondary">
                Login
              </ButtonLink>
              <ButtonLink className="w-full" href="/demo" variant="amber">
                Get a Demo
              </ButtonLink>
            </div>
          </div>
        ) : null}
      </nav>
    </header>
  );
}
