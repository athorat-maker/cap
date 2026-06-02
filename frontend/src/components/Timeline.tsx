export type TimelineTone = 'default' | 'gold' | 'accent';

export type TimelineEntry = {
  time: string;
  text: string;
  tone?: TimelineTone;
};

const TONE_CLASSES: Record<TimelineTone, string> = {
  default: 'text-eng-text',
  gold: 'text-eng-gold',
  accent: 'text-eng-accent',
};

type TimelineProps = {
  entries: TimelineEntry[];
};

/** Incident page: monospace list with optional gold / accent coloring. */
export function Timeline({ entries }: TimelineProps) {
  return (
    <ul className="space-y-2 font-mono text-[12px] leading-relaxed sm:text-[13px]" role="list">
      {entries.map((entry) => {
        const tone = entry.tone ?? 'default';
        return (
          <li key={`${entry.time}-${entry.text}`} className={TONE_CLASSES[tone]}>
            <span className="text-eng-text/90">{entry.time}</span>
            <span className="text-eng-text/50"> — </span>
            <span>{entry.text}</span>
          </li>
        );
      })}
    </ul>
  );
}
