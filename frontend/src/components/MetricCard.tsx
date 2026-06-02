type MetricCardProps = {
  label: string;
  value: string;
  valueClassName?: string;
  serif?: boolean;
};

/** Sprint Risk dashboard: one KPI tile. */
export function MetricCard({
  label,
  value,
  valueClassName = 'text-eng-text',
  serif = true,
}: MetricCardProps) {
  const valueFont = serif ? 'font-serif' : 'font-sans';

  return (
    <article
      className="eng-card-interactive flex min-h-[112px] flex-col items-center justify-center rounded-lg border border-eng-border bg-eng-surface/60 px-3 py-5 text-center sm:min-h-[120px]"
    >
      <p
        className={`text-4xl font-semibold leading-none tracking-tight sm:text-[2.75rem] ${valueFont} ${valueClassName}`}
      >
        {value}
      </p>
      <p className="eng-label mt-3 max-w-[9rem] text-[9px] sm:text-[10px]">{label}</p>
    </article>
  );
}
