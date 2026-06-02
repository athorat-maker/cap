import type { ReactNode } from 'react';
import { Badge } from '../components/Badge';
import { FooterNote } from '../components/FooterNote';
import { RecommendationCard } from '../components/RecommendationCard';
import { SectionTitle } from '../components/SectionTitle';

// --- Static copy for this screen ---

const blockedTicket = {
  id: 'PLAT-892',
  title: 'OAuth token refresh rework',
  blockedFor: 'Blocked 4d 7h',
  assignee: 'Assignee: @JCHEN',
} as const;

const unblockRecommendations = [
  {
    recommended: true,
    title: 'Reassign to @akim (available, domain expert)',
    body: '@akim has 40% sprint capacity remaining and authored the original OAuth module. Workload analysis shows no conflicting deadlines.',
    estimateKind: 'plain' as const,
  },
  {
    title: 'Reduce scope: defer refresh-token rotation',
    body: 'Token rotation can be split into a follow-up ticket (PLAT-893). Core refresh flow unblocked immediately. Risk: tech debt accumulation.',
    estimateKind: 'gold-hours' as const,
  },
  {
    title: 'Escalate to @eng-director (staffing issue)',
    body: 'Root cause is staffing constraint. Escalation triggers cross-team resource allocation review. Longer timeline but addresses systemic issue.',
    estimateKind: 'danger-full' as const,
  },
];

function estimateForCard(
  kind: (typeof unblockRecommendations)[number]['estimateKind'],
): ReactNode {
  if (kind === 'plain') return 'Est. Unblock ~6h';
  if (kind === 'gold-hours') {
    return (
      <>
        Est. Unblock <span className="text-eng-gold">~2h</span>
      </>
    );
  }
  return <span className="text-eng-accent">Est. Unblock ~24h</span>;
}

export function UnblockPage() {
  return (
    <div className="space-y-8 sm:space-y-10">
      <header className="space-y-3">
        <p className="eng-label">Blocked Ticket</p>
        <h1 className="text-balance text-2xl font-bold leading-tight tracking-tight text-eng-text sm:text-3xl">
          {blockedTicket.id} — {blockedTicket.title}
        </h1>
        <div className="flex flex-wrap gap-2">
          <Badge variant="danger">{blockedTicket.blockedFor}</Badge>
          <Badge variant="assignee" casing="mixed">
            {blockedTicket.assignee}
          </Badge>
        </div>
      </header>

      <section className="space-y-4" aria-labelledby="unblock-options-title">
        <SectionTitle id="unblock-options-title">AI-Generated Unblock Options</SectionTitle>
        <div className="space-y-4">
          {unblockRecommendations.map((rec) => (
            <RecommendationCard
              key={rec.title}
              recommended={Boolean(rec.recommended)}
              badge={rec.recommended ? <Badge variant="success">Recommended</Badge> : undefined}
              title={rec.title}
              estimate={estimateForCard(rec.estimateKind)}
            >
              {rec.body}
            </RecommendationCard>
          ))}
        </div>
      </section>

      <FooterNote title="Unblock Planner —">
        {' '}
        Activated when a ticket exceeds the stale-blocker threshold (default: 48h) or via manual
        trigger. The CodeAct agent analyzes ticket context, assignee workload, team capacity, and
        historical resolution patterns to generate ranked unblock options for engineering leads.
      </FooterNote>
    </div>
  );
}
