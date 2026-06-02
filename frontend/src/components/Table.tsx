import type { PropsWithChildren, ReactNode } from 'react';

/**
 * Small building blocks for data tables. Compose `<Table><TableHead>…</TableHead><TableBody>…`
 * instead of one giant table component — easier to read in each page file.
 */
export function Table({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return (
    <div className="w-full overflow-x-auto">
      <table className={`w-full min-w-[520px] border-collapse text-left ${className}`}>
        {children}
      </table>
    </div>
  );
}

export function TableHead({ children }: { children: ReactNode }) {
  return <thead>{children}</thead>;
}

export function TableBody({ children }: { children: ReactNode }) {
  return <tbody className="align-middle">{children}</tbody>;
}

export function TableRow({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return <tr className={`border-b border-eng-border/40 last:border-0 ${className}`}>{children}</tr>;
}

export function TableHeaderCell({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return <th className={`eng-table-head font-semibold ${className}`}>{children}</th>;
}

export function TableCell({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  return <td className={`eng-table-cell ${className}`}>{children}</td>;
}
