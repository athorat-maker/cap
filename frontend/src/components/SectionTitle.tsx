import type { ReactNode } from 'react';

type SectionTitleProps = {
  children: ReactNode;
  className?: string;
  id?: string;
};

/** Red/brown uppercase section heading used on several pages. */
export function SectionTitle({ children, className = '', id }: SectionTitleProps) {
  return (
    <h2 id={id} className={`eng-section-title ${className}`}>
      {children}
    </h2>
  );
}
