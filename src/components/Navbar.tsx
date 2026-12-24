"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/portfolio";

/**
 * Minimal sticky top navigation bar with smooth anchor links and responsive mobile drawer.
 */
export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6 sm:px-8">
        <Link
          href="/#hero"
          className="text-sm font-semibold tracking-tight text-ink hover:text-ink-muted transition-colors"
        >
          {SITE_CONFIG.name}
          <span className="hidden sm:inline font-normal text-ink-subtle">
            {" "}
            / {SITE_CONFIG.title}
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-ink-muted hover:text-ink transition-colors"
            >
              {item.label}
            </a>
          ))}
          <Link
            href={SITE_CONFIG.resumeHref}
            className="rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink hover:border-border-strong hover:bg-surface-subtle transition-colors"
          >
            Resume
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex md:hidden items-center justify-center rounded-md border border-border bg-surface p-2 text-ink hover:bg-surface-subtle transition-colors"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-border bg-surface px-6 py-4 space-y-2"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm text-ink-muted hover:text-ink transition-colors"
            >
              {item.label}
            </a>
          ))}
          <Link
            href={SITE_CONFIG.resumeHref}
            onClick={() => setOpen(false)}
            className="mt-2 inline-block rounded-md border border-border bg-surface-subtle px-3.5 py-2 text-xs font-medium text-ink"
          >
            View Resume
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
