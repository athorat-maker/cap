import type { PropsWithChildren, ReactNode } from 'react';

type GraphCardProps = PropsWithChildren<{
  caption?: ReactNode;
  className?: string;
}>;

/** Bordered box for SVG visuals (dependency graph). */
export function GraphCard({ children, caption, className = '' }: GraphCardProps) {
  return (
    <figure
      className={`overflow-hidden rounded-lg border border-eng-border bg-eng-surface/70 ${className}`}
    >
      <div className="flex items-center justify-center p-4 sm:p-6">{children}</div>
      {caption ? (
        <figcaption className="px-4 pb-4 text-right font-mono text-[10px] text-eng-text-muted sm:px-6 sm:text-[11px]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
