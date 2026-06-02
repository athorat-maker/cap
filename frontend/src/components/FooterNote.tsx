import type { ReactNode } from 'react';

type FooterNoteProps = {
  title: string;
  children: ReactNode;
};

/** Bottom-of-page blurb with the red left accent bar (see `eng-footer-note` in CSS). */
export function FooterNote({ title, children }: FooterNoteProps) {
  return (
    <footer className="eng-footer-note mt-10 sm:mt-12">
      <p className="text-sm leading-relaxed">
        <strong className="font-semibold text-eng-text">{title}</strong>
        {children}
      </p>
    </footer>
  );
}
