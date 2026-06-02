import { Badge } from '../components/Badge';
import { DependencyGraphSvg } from '../components/DependencyGraphSvg';
import { FooterNote } from '../components/FooterNote';
import { GraphCard } from '../components/GraphCard';
import { SectionTitle } from '../components/SectionTitle';
import { Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from '../components/Table';

// --- Static copy for this screen ---

const epicSummary = {
  id: 'PLAT-450',
  title: 'Platform Migration',
  teamCount: '12 Teams',
  bottleneckCount: '3 Bottlenecks',
} as const;

const bottleneckRows = [
  {
    team: 'Gateway (3 teams)',
    blocking: 'Auth, Billing, Frontend',
    impact: { label: 'Critical Path', variant: 'critical-path' as const },
    suggestion: 'Parallelize with mock',
  },
  {
    team: 'Auth Service',
    blocking: 'Users, Billing',
    impact: { label: 'High', variant: 'high' as const },
    suggestion: 'Feature-flag rollout',
  },
];

export function DependenciesPage() {
  return (
    <div className="space-y-8 sm:space-y-10">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-1">
          <h1 className="text-balance text-2xl font-bold leading-tight tracking-tight text-eng-text sm:text-3xl">
            Epic: {epicSummary.id} — {epicSummary.title}
          </h1>
        </div>
        <div className="flex flex-wrap gap-2 sm:justify-end">
          <Badge variant="blue-team">{epicSummary.teamCount}</Badge>
          <Badge variant="gold-team">{epicSummary.bottleneckCount}</Badge>
        </div>
      </header>

      <GraphCard caption="Critical path highlighted with accent strokes">
        <DependencyGraphSvg />
      </GraphCard>

      <section className="space-y-4" aria-labelledby="bottleneck-title">
        <SectionTitle id="bottleneck-title">Bottleneck Analysis</SectionTitle>
        <Table>
          <TableHead>
            <TableRow className="border-0">
              <TableHeaderCell className="w-[28%] pr-4">Team / Repo</TableHeaderCell>
              <TableHeaderCell className="pr-4">Blocking</TableHeaderCell>
              <TableHeaderCell className="pr-4">Impact</TableHeaderCell>
              <TableHeaderCell>Suggestion</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {bottleneckRows.map((row) => (
              <TableRow key={row.team}>
                <TableCell className="font-semibold text-eng-text">{row.team}</TableCell>
                <TableCell className="text-sm text-eng-text/90">{row.blocking}</TableCell>
                <TableCell>
                  <Badge variant={row.impact.variant}>{row.impact.label}</Badge>
                </TableCell>
                <TableCell className="text-sm text-eng-text/90">{row.suggestion}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>

      <FooterNote title="Dependency Explorer —">
        {' '}
        Interactive force-directed graph showing cross-team service dependencies for the active
        epic. Critical path overlays help program managers sequence integration work and identify
        parallelizable edges before hard coordination points.
      </FooterNote>
    </div>
  );
}
