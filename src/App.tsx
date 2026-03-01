import { useMemo, useState } from 'react';
import './App.css';
import { changelog } from './data/changelog';
import { projects } from './data/projects';

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

function App() {
  const [query, setQuery] = useState('');
  const [activeTag, setActiveTag] = useState<string>('all');

  const allTags = useMemo(() => {
    const tags = projects.flatMap((project) => project.tags);
    return ['all', ...Array.from(new Set(tags)).sort((a, b) => a.localeCompare(b))];
  }, []);

  const filteredProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesQuery =
        !normalized ||
        project.name.toLowerCase().includes(normalized) ||
        project.description.toLowerCase().includes(normalized) ||
        project.tags.some((tag) => tag.toLowerCase().includes(normalized));

      const matchesTag = activeTag === 'all' || project.tags.includes(activeTag);

      return matchesQuery && matchesTag;
    });
  }, [query, activeTag]);

  const featuredProjects = filteredProjects.filter((project) => project.featured);

  return (
    <>
      <header className="hero">
        <div className="hero__content container">
          <p className="kicker">Open-source portfolio</p>
          <h1>Agent Launchpad</h1>
          <p>
            A polished showcase for your GitHub projects, with searchable tags and a lightweight
            changelog.
          </p>
        </div>
      </header>

      <main className="container stack">
        <section className="controls" aria-label="Project filters">
          <label className="search" htmlFor="project-search">
            <span className="sr-only">Search projects</span>
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name, description, or tag..."
            />
          </label>

          <div className="tags" role="group" aria-label="Filter by tag">
            {allTags.map((tag) => (
              <button
                key={tag}
                className={tag === activeTag ? 'tag tag--active' : 'tag'}
                onClick={() => setActiveTag(tag)}
                type="button"
              >
                {tag}
              </button>
            ))}
          </div>
        </section>

        {featuredProjects.length > 0 && (
          <section>
            <div className="section-head">
              <h2>Featured</h2>
            </div>
            <div className="project-grid">
              {featuredProjects.map((project) => (
                <article key={project.id} className="card card--featured">
                  <div className="card__meta">
                    <span className="chip">Featured</span>
                    <time dateTime={project.updatedAt}>Updated {formatDate(project.updatedAt)}</time>
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="card__tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="chip chip--ghost">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="card__links">
                    <a href={project.repoUrl} target="_blank" rel="noreferrer">
                      GitHub
                    </a>
                    {project.demoUrl && (
                      <a href={project.demoUrl} target="_blank" rel="noreferrer">
                        Live demo
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <section>
          <div className="section-head">
            <h2>All projects</h2>
            <p>{filteredProjects.length} results</p>
          </div>
          <div className="project-grid">
            {filteredProjects.map((project) => (
              <article key={project.id} className="card">
                <div className="card__meta">
                  <time dateTime={project.updatedAt}>Updated {formatDate(project.updatedAt)}</time>
                </div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="card__tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="chip chip--ghost">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="card__links">
                  <a href={project.repoUrl} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                  {project.demoUrl && (
                    <a href={project.demoUrl} target="_blank" rel="noreferrer">
                      Live demo
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section>
          <div className="section-head">
            <h2>Changelog</h2>
          </div>
          <ol className="timeline">
            {changelog.map((entry) => (
              <li key={entry.id} className="timeline__item">
                <div className="timeline__badge timeline__badge--type">{entry.type}</div>
                <div>
                  <time dateTime={entry.date}>{formatDate(entry.date)}</time>
                  <h3>{entry.title}</h3>
                  <p>{entry.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__content">
          <p>Deploy this app free with Vercel or Cloudflare Pages.</p>
          <div className="footer__links">
            <a href="https://vercel.com/new" target="_blank" rel="noreferrer">
              Vercel deploy badge placeholder
            </a>
            <a href="https://dash.cloudflare.com/?to=/:account/pages" target="_blank" rel="noreferrer">
              Cloudflare Pages badge placeholder
            </a>
            <a href="https://github.com/yourname/agent-launchpad" target="_blank" rel="noreferrer">
              GitHub repository placeholder
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
