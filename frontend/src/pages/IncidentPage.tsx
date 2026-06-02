import { Badge } from '../components/Badge';
import { FooterNote } from '../components/FooterNote';
import { SectionTitle } from '../components/SectionTitle';
import { Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from '../components/Table';
import { Timeline } from '../components/Timeline';

// --- Static copy for this screen ---

const incidentSummary = {
  id: 'INC00123',
  title: 'Payment API 5xx Surge',
  estRecovery: '~25min',
  badges: [
    { label: 'P1', variant: 'danger' as const },
    { label: 'Active 47min', variant: 'warning' as const },
  ],
} as const;

const probableCauses = [
  {
    cause: 'DB connection pool exhaustion',
    confidence: { label: '94%', variant: 'danger' as const },
    commit: 'a3f7c2d',
    action: 'Rollback →',
  },
  {
    cause: 'Rate limiter config change',
    confidence: { label: '67%', variant: 'warning' as const },
    commit: 'e91b4a0',
    action: 'Inspect →',
  },
  {
    cause: 'Upstream payment gateway latency',
    confidence: { label: '31%', variant: 'neutral' as const },
    commit: '—',
    action: 'External',
  },
];

const incidentTimeline = [
  { time: '14:23', text: 'Deploy #487 (a3f7c2d) to prod-east', tone: 'default' as const },
  { time: '14:31', text: '5xx rate exceeds 2% threshold', tone: 'default' as const },
  { time: '14:34', text: 'PagerDuty alert fires, INC created', tone: 'gold' as const },
  { time: '14:37', text: 'EngOps triage initiated automatically', tone: 'accent' as const },
];

export function IncidentPage() {
  return (
    <div className="space-y-8 sm:space-y-10">
      <header className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 space-y-3">
          <p className="eng-label">Incident</p>
          <h1 className="text-balance text-2xl font-bold leading-tight tracking-tight text-eng-text sm:text-3xl">
            {incidentSummary.id} — {incidentSummary.title}
          </h1>
          <div className="flex flex-wrap gap-2">
            {incidentSummary.badges.map((b) => (
              <Badge key={b.label} variant={b.variant}>
                {b.label}
              </Badge>
            ))}
          </div>
        </div>
        <div className="shrink-0 border-t border-eng-border/40 pt-4 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
          <p className="eng-label">Est. Recovery</p>
          <p className="mt-2 font-serif text-3xl font-medium tracking-tight text-eng-gold sm:text-4xl">
            {incidentSummary.estRecovery}
          </p>
        </div>
      </header>

      <section className="space-y-4" aria-labelledby="probable-causes-title">
        <SectionTitle id="probable-causes-title">Probable Causes (Ranked)</SectionTitle>
        <Table>
          <TableHead>
            <TableRow className="border-0">
              <TableHeaderCell className="w-[34%] pr-4">Cause</TableHeaderCell>
              <TableHeaderCell className="pr-4">Confidence</TableHeaderCell>
              <TableHeaderCell className="pr-4 font-mono text-[10px]">Commit</TableHeaderCell>
              <TableHeaderCell>Action</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {probableCauses.map((row) => (
              <TableRow key={row.cause}>
                <TableCell className="font-medium">{row.cause}</TableCell>
                <TableCell>
                  <Badge variant={row.confidence.variant} casing="mixed" className="text-[11px]">
                    {row.confidence.label}
                  </Badge>
                </TableCell>
                <TableCell className="font-mono text-[12px] text-eng-text/90">{row.commit}</TableCell>
                <TableCell>
                  <span className="text-sm font-semibold text-eng-accent">{row.action}</span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>

      <section className="space-y-4" aria-labelledby="timeline-title">
        <SectionTitle id="timeline-title">Auto-Generated Timeline</SectionTitle>
        <Timeline entries={incidentTimeline} />
      </section>

      <FooterNote title="Incident Triage View —">
        {' '}
        Probable causes are ranked from deploy telemetry, diffs, and error fingerprints. The
        CodeAct agent proposes rollback or inspection steps; high-confidence actions require a
        Temporal approval gate before automation executes in production.
      </FooterNote>
    </div>
  );
}
