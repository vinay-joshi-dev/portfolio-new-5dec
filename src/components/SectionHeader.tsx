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
    <div className="mb-10 sm:mb-12 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-2">
        <span className="block font-mono text-xs font-medium tracking-wider text-ink-subtle uppercase">
          {number}
        </span>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
          {title}
        </h2>
      </div>
      {subtitle ? (
        <p className="max-w-md text-sm text-ink-muted">{subtitle}</p>
      ) : null}
    </div>
  );
}
