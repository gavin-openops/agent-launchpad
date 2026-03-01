export interface Project {
  id: string;
  name: string;
  description: string;
  tags: string[];
  repoUrl: string;
  demoUrl?: string;
  featured?: boolean;
  updatedAt: string;
}

export const projects: Project[] = [
  {
    id: 'agent-launchpad',
    name: 'Agent Launchpad',
    description:
      'A clean public showcase for open-source projects with changelog updates and tag filtering.',
    tags: ['react', 'typescript', 'vite'],
    repoUrl: 'https://github.com/yourname/agent-launchpad',
    demoUrl: 'https://agent-launchpad.vercel.app',
    featured: true,
    updatedAt: '2026-03-01',
  },
  {
    id: 'issue-garden',
    name: 'Issue Garden',
    description:
      'Turns GitHub issue backlogs into a prioritized visual board for small teams.',
    tags: ['github', 'automation', 'dashboard'],
    repoUrl: 'https://github.com/yourname/issue-garden',
    demoUrl: 'https://issue-garden.pages.dev',
    featured: true,
    updatedAt: '2026-02-27',
  },
  {
    id: 'release-radar',
    name: 'Release Radar',
    description:
      'A tiny monitor that tracks releases across selected repositories and surfaces release notes.',
    tags: ['monitoring', 'api', 'opensource'],
    repoUrl: 'https://github.com/yourname/release-radar',
    updatedAt: '2026-02-20',
  },
  {
    id: 'docs-smith',
    name: 'Docs Smith',
    description:
      'Generates lightweight documentation starter pages directly from your project metadata.',
    tags: ['docs', 'tooling', 'node'],
    repoUrl: 'https://github.com/yourname/docs-smith',
    updatedAt: '2026-02-11',
  },
  {
    id: 'status-echo',
    name: 'Status Echo',
    description:
      'Simple status page generator for side projects that need transparent uptime communication.',
    tags: ['status-page', 'infra', 'web'],
    repoUrl: 'https://github.com/yourname/status-echo',
    demoUrl: 'https://status-echo.vercel.app',
    updatedAt: '2026-01-30',
  },
];
