import type { ReactNode } from 'react';

type RecommendationCardProps = {
  title: string;
  /** Right column — can be plain text or JSX for colored spans */
  estimate: ReactNode;
  recommended?: boolean;
  badge?: ReactNode;
  children: ReactNode;
};

/** One “AI unblock option” card on the Unblock page. */
export function RecommendationCard({
  title,
  estimate,
  recommended = false,
  badge,
  children,
}: RecommendationCardProps) {
  return (
    <article
      className={`eng-card-interactive rounded-lg border border-eng-border bg-eng-surface/50 p-4 sm:p-5 ${
        recommended ? 'ring-1 ring-eng-olive/35' : ''
      }`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 flex-1 space-y-2">
          {badge}
          <h3 className="text-sm font-bold leading-snug text-eng-text sm:text-[15px]">{title}</h3>
          <p className="text-xs leading-relaxed text-eng-text-muted sm:text-[13px]">{children}</p>
        </div>
        <p className="shrink-0 text-right text-xs font-medium text-eng-text-muted sm:max-w-[11rem] sm:pt-1 sm:text-sm">
          {estimate}
        </p>
      </div>
    </article>
  );
}
