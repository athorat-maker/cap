import type { ReactNode } from 'react';

/** Color style names for `<Badge />` — keep in sync with `VARIANT_CLASSES` below. */
export type BadgeVariant =
  | 'neutral'
  | 'danger'
  | 'warning'
  | 'info'
  | 'olive'
  | 'blue-team'
  | 'gold-team'
  | 'success'
  | 'critical-path'
  | 'high'
  | 'assignee';

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: 'bg-eng-badge-gray-bg text-eng-text/80',
  danger: 'bg-eng-badge-red-bg text-eng-accent',
  warning: 'bg-eng-badge-yellow-bg text-eng-gold',
  info: 'bg-eng-badge-blue-bg text-eng-blue',
  olive: 'bg-eng-badge-olive-bg text-eng-olive',
  'blue-team': 'bg-[#d8dce0] text-eng-blue',
  'gold-team': 'bg-[#e2d8be] text-eng-gold',
  success: 'bg-eng-badge-green-bg text-eng-olive',
  'critical-path': 'bg-eng-badge-red-bg text-eng-accent',
  high: 'bg-eng-badge-yellow-bg text-eng-gold',
  assignee: 'bg-eng-badge-blue-bg text-eng-teal-muted',
};

type BadgeProps = {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
  casing?: 'upper' | 'mixed';
};

export function Badge({
  children,
  variant = 'neutral',
  className = '',
  casing = 'upper',
}: BadgeProps) {
  const casingClass = casing === 'upper' ? 'uppercase tracking-wide' : 'tracking-tight';
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${casingClass} ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
