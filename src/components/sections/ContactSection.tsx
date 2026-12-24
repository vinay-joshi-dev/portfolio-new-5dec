"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { FadeIn } from "@/components/FadeIn";
import { SectionHeader } from "@/components/SectionHeader";

/**
 * Section 10 — Contact: Direct email, copy-to-clipboard, LinkedIn, GitHub, and minimal footer.
 */
export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="border-t border-border pt-20 pb-12 sm:pt-24">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <FadeIn className="space-y-12">
          <SectionHeader
            number="10"
            title="Contact"
            subtitle={SITE_CONFIG.contact.subheadline}
          />

          <div className="grid gap-8 md:grid-cols-12 items-start">
            <div className="md:col-span-7 space-y-6">
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                {SITE_CONFIG.contact.headline}
              </h3>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-surface hover:bg-ink/90 transition-colors"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2.5 font-mono text-xs text-ink hover:border-border-strong hover:bg-surface-subtle transition-colors"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-ink-subtle" aria-hidden="true" />
                  )}
                  <span>{copied ? "Copied email" : SITE_CONFIG.contact.email}</span>
                </button>
              </div>
            </div>

            <div className="md:col-span-5 divide-y divide-border rounded-xl border border-border bg-surface">
              {[
                {
                  label: "Email",
                  value: SITE_CONFIG.contact.email,
                  href: `mailto:${SITE_CONFIG.contact.email}`,
                  external: false,
                },
                {
                  label: "LinkedIn",
                  value: "linkedin.com/in/vinay-joshi-577a66307",
                  href: SITE_CONFIG.contact.linkedin,
                  external: true,
                },
                {
                  label: "GitHub",
                  value: "github.com/vinay-joshi-dev",
                  href: SITE_CONFIG.contact.github,
                  external: true,
                },
              ].map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noopener noreferrer" : undefined}
                  className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-surface-subtle transition-colors first:rounded-t-xl last:rounded-b-xl"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-ink">
                      {channel.label}
                    </div>
                    <div className="truncate font-mono text-xs text-ink-muted">
                      {channel.value}
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-ink-subtle"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8 text-xs text-ink-subtle">
            <span>
              {SITE_CONFIG.name} · {SITE_CONFIG.title} · {SITE_CONFIG.location}
            </span>
            <a
              href="#hero"
              className="font-mono hover:text-ink transition-colors"
            >
              Back to top ↑
            </a>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
}
