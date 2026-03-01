export interface ChangelogEntry {
  id: string;
  date: string;
  title: string;
  summary: string;
  type: 'feature' | 'improvement' | 'fix';
}

export const changelog: ChangelogEntry[] = [
  {
    id: 'v1-launch',
    date: '2026-03-01',
    title: 'Initial Agent Launchpad release',
    summary:
      'Shipped project cards, featured section, tag filtering, and a simple changelog timeline.',
    type: 'feature',
  },
  {
    id: 'v1-0-1',
    date: '2026-02-26',
    title: 'Improved search and keyboard focus styles',
    summary:
      'Refined filtering speed and added better focus indicators for accessibility.',
    type: 'improvement',
  },
  {
    id: 'v1-0-2',
    date: '2026-02-22',
    title: 'Fixed external link handling',
    summary:
      'Resolved an issue where project links could open in the same tab on some browsers.',
    type: 'fix',
  },
];
