"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { SiteLogo } from "@/components/layout/SiteLogo";
import { SearchBar } from "@/components/ui/SearchBar";

export function Header({ isWriter = false }: { isWriter?: boolean }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <SiteLogo onClick={() => setMobileOpen(false)} />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href} prefetch={false}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-sage text-white"
                    : "text-foreground hover:bg-cream hover:text-sage",
                )}
              >
                {link.label}
              </Link>
            );
          })}
          {isWriter && (
            <Link
              href="/dashboard" prefetch={false}
              className="rounded-full px-4 py-2 text-sm font-medium text-foreground hover:bg-cream hover:text-sage"
            >
              Writing Dashboard
            </Link>
          )}
        </nav>

        <div className="hidden md:block md:w-56 lg:w-64">
          <SearchBar compact />
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-lg border border-border p-2 text-foreground lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((open) => !open)}
        >
          <svg
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden
          >
            {mobileOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="border-t border-border bg-background px-4 py-4 lg:hidden"
        >
          <div className="mb-4">
            <SearchBar />
          </div>
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href} prefetch={false}
                className="rounded-lg px-3 py-2.5 text-base font-medium hover:bg-cream"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {isWriter && (
              <Link
                href="/dashboard" prefetch={false}
                className="rounded-lg px-3 py-2.5 text-base font-medium hover:bg-cream"
                onClick={() => setMobileOpen(false)}
              >
                Writing Dashboard
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
