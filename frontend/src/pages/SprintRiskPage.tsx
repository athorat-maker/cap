import { Badge } from '../components/Badge';
import { FooterNote } from '../components/FooterNote';
import { MetricCard } from '../components/MetricCard';
import { SprintRiskTrend } from '../components/SprintRiskTrend';
import { Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from '../components/Table';

// --- Static copy for this screen (edit here to change the table and KPIs) ---

const sprintMetrics = {
  riskScore: '73',
  openBlockers: '14',
  stalePrs: '6',
  velocity: '82%',
} as const;

const sprintRiskRows = [
  {
    item: 'PLAT-892 blocked 4 days',
    impact: { label: 'Critical', variant: 'danger' as const },
    owner: '@jchen',
    status: { label: 'Blocked', variant: 'danger' as const },
  },
  {
    item: 'PAY-441 review SLA breach',
    impact: { label: 'High', variant: 'warning' as const },
    owner: '@mlopez',
    status: { label: 'Review', variant: 'warning' as const },
  },
  {
    item: 'API latency regression (p95)',
    impact: { label: 'Medium', variant: 'olive' as const },
    owner: '@akim',
    status: { label: 'Monitoring', variant: 'info' as const },
  },
  {
    item: 'Mobile release checklist incomplete',
    impact: { label: 'Medium', variant: 'olive' as const },
    owner: '@rpatel',
    status: { label: 'Planned', variant: 'neutral' as const },
  },
];

export function SprintRiskPage() {
  return (
    <div className="space-y-8 sm:space-y-10">
      <section aria-labelledby="sprint-risk-heading">
        <h1 id="sprint-risk-heading" className="sr-only">
          Sprint Risk Dashboard
        </h1>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            label="Risk Score"
            value={sprintMetrics.riskScore}
            valueClassName="text-eng-accent"
          />
          <MetricCard
            label="Open Blockers"
            value={sprintMetrics.openBlockers}
            valueClassName="text-eng-text"
          />
          <MetricCard
            label="Stale PRs"
            value={sprintMetrics.stalePrs}
            valueClassName="text-eng-gold"
          />
          <MetricCard
            label="Velocity"
            value={sprintMetrics.velocity}
            valueClassName="text-eng-olive"
          />
        </div>
      </section>

      <section className="space-y-4" aria-label="Sprint risk items">
        <Table>
          <TableHead>
            <TableRow className="border-0">
              <TableHeaderCell className="w-[36%] pr-4">Risk Item</TableHeaderCell>
              <TableHeaderCell className="pr-4">Impact</TableHeaderCell>
              <TableHeaderCell className="pr-4">Owner</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {sprintRiskRows.map((row) => (
              <TableRow key={row.item}>
                <TableCell className="font-medium text-eng-text">{row.item}</TableCell>
                <TableCell>
                  <Badge variant={row.impact.variant}>{row.impact.label}</Badge>
                </TableCell>
                <TableCell className="font-mono text-[12px] text-eng-text/90">{row.owner}</TableCell>
                <TableCell>
                  <Badge variant={row.status.variant}>{row.status.label}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>

      <section className="space-y-3" aria-label="Sprint risk trend">
        <div className="rounded-xl border border-eng-border bg-white p-3 sm:p-4">
          <SprintRiskTrend />
        </div>
      </section>

      <FooterNote title="Sprint Risk Dashboard —">
        {' '}
        Consolidates sprint execution signals across work tracking, CI, and on-call. The CodeAct
        agent recomputes the composite risk score hourly and surfaces the highest-leverage blockers
        with owner and remediation status for staff stand-ups.
      </FooterNote>
    </div>
  );
}
