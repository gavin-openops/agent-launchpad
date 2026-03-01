# Agent Launchpad

Agent Launchpad is a small, polished React + TypeScript app for showcasing GitHub projects publicly.

It includes:
- responsive project cards
- featured projects section
- search + tag filtering
- lightweight changelog timeline
- footer placeholders for deployment/repo links

## Tech Stack

- Vite
- React
- TypeScript
- Plain CSS (no Tailwind)

## Run Locally

```bash
npm install
npm run dev
```

Open the URL shown in your terminal (usually `http://localhost:5173`).

## Build

```bash
npm run build
```

Optional preview of production build:

```bash
npm run preview
```

## Customize Data

Project content is local and typed:

- `src/data/projects.ts`
  - edit the `Project` interface and `projects` array
  - update name, description, tags, `repoUrl`, optional `demoUrl`, and `featured`

- `src/data/changelog.ts`
  - edit the `ChangelogEntry` interface and `changelog` array
  - add entries with date, title, summary, and type (`feature`, `improvement`, `fix`)

## Free Hosting Guide

### Deploy to Vercel (Free Tier)

1. Push this repo to GitHub.
2. Go to [Vercel New Project](https://vercel.com/new).
3. Import the repository.
4. Framework preset: **Vite** (auto-detected).
5. Build command: `npm run build`
6. Output directory: `dist`
7. Deploy.

A basic static `vercel.json` is included in this repo.

### Deploy to Cloudflare Pages (Free Tier)

1. Push this repo to GitHub.
2. Go to Cloudflare Dashboard → **Workers & Pages** → **Create application** → **Pages**.
3. Connect your Git repository.
4. Build settings:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Build output directory: `dist`
5. Deploy.

## License

MIT — see [LICENSE](./LICENSE).
