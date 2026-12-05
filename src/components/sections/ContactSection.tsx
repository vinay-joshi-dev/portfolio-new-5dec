"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, Copy, Download, Mail } from "lucide-react";
import { EXHIBITION_CONFIG } from "@/config/exhibition";
import { MagneticElement } from "@/components/ui/MagneticElement";
import { SplitText } from "@/components/ui/SplitText";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const CONTACT_CHANNELS = [
  {
    key: "email",
    label: "EMAIL",
    value: EXHIBITION_CONFIG.contact.email,
    href: EXHIBITION_CONFIG.contact.email
      ? `mailto:${EXHIBITION_CONFIG.contact.email}`
      : null,
    hint: "Direct correspondence",
  },
  {
    key: "linkedin",
    label: "LINKEDIN",
    value: EXHIBITION_CONFIG.contact.linkedin,
    href: EXHIBITION_CONFIG.contact.linkedin,
    hint: "Professional profile",
  },
  {
    key: "github",
    label: "GITHUB",
    value: EXHIBITION_CONFIG.contact.github,
    href: EXHIBITION_CONFIG.contact.github,
    hint: "Repositories & code",
  },
];

/**
 * Room 07 — Closing Exhibition Scene ("HAVE SOMETHING INTERESTING IN MIND?")
 */
export function ContactSection() {
  const reducedMotion = useReducedMotion();
  const closingRuleRef = useRef<HTMLDivElement | null>(null);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  useEffect(() => {
    if (reducedMotion || !closingRuleRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        closingRuleRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.1,
          ease: "power3.out",
          transformOrigin: "left center",
          scrollTrigger: {
            trigger: closingRuleRef.current,
            start: "top 90%",
            once: true,
          },
        },
      );
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleCopyBrief = async () => {
    const template = `Hi Vinay — I'd love to discuss an engineering/creative collaboration.`;
    try {
      await navigator.clipboard.writeText(template);
      setCopiedPrompt(true);
      window.setTimeout(() => setCopiedPrompt(false), 2200);
    } catch {
      setCopiedPrompt(false);
    }
  };

  return (
    <footer
      id="room-07"
      className="relative bg-ink text-ivory px-5 pt-28 pb-14 sm:px-8 lg:px-14 overflow-hidden"
    >
      <div className="mx-auto max-w-[90rem] space-y-16">
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs tracking-[0.22em] uppercase text-silver">
          <span className="text-orange">ROOM 07 {"//"} CLOSING SCENE</span>
          <span>{EXHIBITION_CONFIG.hero.availability}</span>
        </div>

        <div className="grid gap-10 lg:gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] items-end">
          <div className="min-w-0 space-y-8">
            <h2 className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.9] text-[clamp(1.75rem,4.5vw,4.75rem)]">
              <SplitText
                as="span"
                text={"HAVE SOMETHING\nINTERESTING\nIN MIND?"}
                mode="words"
                stagger={0.05}
              />
            </h2>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <MagneticElement>
                {EXHIBITION_CONFIG.contact.email ? (
                  <a
                    href={`mailto:${EXHIBITION_CONFIG.contact.email}`}
                    data-cursor="DISPATCH"
                    className="inline-flex items-center gap-3 bg-orange text-ivory px-6 py-4 font-mono text-xs tracking-[0.2em] uppercase hover:bg-ivory hover:text-ink transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                    <span>START A CONVERSATION</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    data-cursor="COPY BRIEF"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center gap-3 bg-orange text-ivory px-6 py-4 font-mono text-xs tracking-[0.2em] uppercase hover:bg-ivory hover:text-ink transition-colors"
                  >
                    {copiedPrompt ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                    <span>
                      {copiedPrompt
                        ? "INTRO BRIEF COPIED"
                        : "COPY INTRO DISPATCH"}
                    </span>
                  </button>
                )}
              </MagneticElement>
            </div>
          </div>

          {/* Dispatch Directory */}
          <div className="min-w-0 border border-ivory/20 bg-ivory/[0.03] p-5 sm:p-8 divide-y divide-ivory/15">
            {CONTACT_CHANNELS.map((channel) => (
              <div
                key={channel.key}
                className="py-4 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="font-mono text-xs tracking-[0.18em] uppercase text-ivory">
                    {channel.label}
                  </div>
                  <div className="font-mono text-[11px] text-silver mt-0.5">
                    {channel.hint}
                  </div>
                </div>

                {channel.href ? (
                  <a
                    href={channel.href}
                    target={channel.key === "email" ? undefined : "_blank"}
                    rel={
                      channel.key === "email"
                        ? undefined
                        : "noopener noreferrer"
                    }
                    data-cursor="OPEN"
                    className="shrink-0 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-orange hover:text-ivory transition-colors"
                  >
                    <span>OPEN</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : (
                  <span className="shrink-0 font-mono text-[10px] tracking-[0.16em] uppercase text-silver/70 border border-ivory/15 px-2.5 py-1 whitespace-nowrap">
                    SET IN CONFIG
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6 pt-6">
          <div ref={closingRuleRef} className="h-[2px] w-full bg-orange" />

          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.2em] uppercase text-silver">
            <span>
              {EXHIBITION_CONFIG.artistName} {"//"}{" "}
              {EXHIBITION_CONFIG.profession}
            </span>
            <a
              href="#room-01"
              data-cursor="TOP"
              className="hover:text-orange transition-colors"
            >
              RETURN TO ENTRANCE ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
