"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { navLinks } from "@/lib/site-data";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`site-header sticky top-0 z-50 border-b ${
        scrolled
          ? "is-scrolled border-white/25 bg-surface-1/80 backdrop-blur-xl"
          : "border-white/20 bg-surface-1/90 backdrop-blur-lg"
      }`}
    >
      <div className="site-header-inner mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <BrandLogo
          href="/"
          size="sm"
          priority
          onClick={() => setOpen(false)}
          className="h-11 w-11 sm:h-12 sm:w-12"
        />

        <nav className="hidden items-center gap-6 lg:gap-8 md:flex">
          {navLinks.map((link) => {
            const active =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(`${link.href}/`));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex min-h-11 min-w-11 items-center justify-center px-1 text-sm font-medium tracking-wide transition-colors ${
                  active
                    ? "text-gold-400"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="flex items-center gap-2">
            <Link
              href="/nightlife"
              className={`btn min-h-11 px-4 py-2 text-sm ${
                pathname === "/nightlife" || pathname.startsWith("/nightlife/")
                  ? "border border-gold-400 bg-gold-500/20 text-gold-300"
                  : "btn-secondary px-4"
              }`}
            >
              Book Nightlife
            </Link>
            <Link
              href="/contact"
              className="btn btn-primary min-h-11 px-5 py-2 text-sm"
            >
              Book Wedding
            </Link>
          </div>
        </nav>

        <button
          type="button"
          className="tap-target inline-flex items-center justify-center rounded-md p-2 text-white md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-white/20 bg-surface-1/95 px-4 py-4 backdrop-blur-lg md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(`${link.href}/`));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`inline-flex min-h-12 items-center rounded-lg px-3 py-3 text-base font-medium ${
                    active
                      ? "bg-white/10 text-gold-400"
                      : "text-white/80 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/nightlife"
              onClick={() => setOpen(false)}
              className="btn btn-secondary mt-2 w-full"
            >
              Book Nightlife
            </Link>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="btn btn-primary w-full"
            >
              Book Wedding
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
