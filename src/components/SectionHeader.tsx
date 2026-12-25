interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle?: string;
}

/**
 * Consistent minimal editorial header shared across all 10 portfolio sections.
 */
export function SectionHeader({ number, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-10 sm:mb-12 border-b border-border pb-6 grid gap-4 md:grid-cols-12 md:items-end">
      <div className="md:col-span-6 space-y-2">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs font-medium tracking-wider text-ink-subtle uppercase">
            {number}
          </span>
          <span className="h-px w-6 bg-border-strong" aria-hidden="true" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
          {title}
        </h2>
      </div>
      {subtitle ? (
        <p className="md:col-span-6 md:border-l md:border-border md:pl-6 text-sm leading-relaxed text-ink-muted">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
