/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Film, Search, Menu, X } from "lucide-react";

const nav = [
  { href: "/", label: "Home" },
  { href: "/movies", label: "Movies" },
  { href: "/tv", label: "TV Shows" },
  { href: "/trending", label: "Trending" },
  { href: "/favorites", label: "Favorites" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-white/[0.06] bg-black/70 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-screen-2xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-semibold tracking-tight text-white"
          >
            <Film className="h-5 w-5 text-[var(--color-accent)]" />
            Cineon
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {nav.map(({ href, label }) => (
              <Link
                key={href}
                href={href as any}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  isActive(href)
                    ? "text-white"
                    : "text-[var(--color-text-secondary)] hover:text-white"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Right side: search icon + mobile hamburger */}
          <div className="flex items-center gap-1">
            <Link
              href="/search"
              className="rounded-md p-2 text-[var(--color-text-secondary)] hover:text-white transition-colors"
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </Link>

            {/* Mobile hamburger — only shown on small screens */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="rounded-md p-2 text-[var(--color-text-secondary)] hover:text-white transition-colors md:hidden"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile nav drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 pt-16">
          <div
            className="absolute inset-0 bg-black/80"
            onClick={() => setMobileOpen(false)}
          />
          <nav className="relative bg-[var(--color-surface)] border-t border-white/[0.06]">
            <div className="mx-auto max-w-screen-2xl px-4 py-2 sm:px-6">
              {nav.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href as any}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive(href)
                      ? "text-[var(--color-accent)]"
                      : "text-[var(--color-text-secondary)] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Search className="h-4 w-4" />
                  {label}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
