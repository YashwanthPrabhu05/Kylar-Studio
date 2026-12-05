interface CountProps {
  value: number;
  /** Accessible description, e.g. "3 open reviews". Defaults to the number. */
  label?: string;
}

/** Small numeric chip used in panel headers and tabs. */
export function Count({ value, label }: CountProps) {
  return (
    <span
      aria-label={label}
      className="inline-flex h-6 min-w-6 items-center justify-center rounded-pill bg-chip px-1.5 text-xs font-medium text-fg"
    >
      {value}
    </span>
  );
}
