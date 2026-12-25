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
    <header className="no-print sticky top-0 z-40 border-b border-border bg-bg/90 backdrop-blur-md">
      <div className="arch-frame flex h-16 items-center justify-between">
        <Link
          href="/#hero"
          onClick={() => setOpen(false)}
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
          <span className="h-4 w-px bg-border" aria-hidden="true" />
          <Link
            href={SITE_CONFIG.resumeHref}
            className="rounded-sm border border-border bg-surface px-3 py-1.5 font-mono text-xs font-medium text-ink hover:border-border-strong hover:bg-surface-subtle transition-colors"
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
          className="inline-flex md:hidden items-center justify-center rounded-sm border border-border bg-surface p-2 text-ink hover:bg-surface-subtle transition-colors"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-border bg-surface px-5 py-4 space-y-1 divide-y divide-border/60"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-sm text-ink-muted hover:text-ink transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3">
            <Link
              href={SITE_CONFIG.resumeHref}
              onClick={() => setOpen(false)}
              className="inline-block rounded-sm border border-border bg-surface-subtle px-3.5 py-2 font-mono text-xs font-medium text-ink"
            >
              View Resume
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
