import { useEffect, useMemo, useState } from 'react';
import { API_URL } from '../config';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [source, setSource] = useState('');
  const [diagnostic, setDiagnostic] = useState('');
  const [search, setSearch] = useState('');
  const [language, setLanguage] = useState('All');

  const loadProjects = async () => {
    setLoading(true);
    setError('');
    setDiagnostic('');
    try {
      const response = await fetch(`${API_URL}/api/github/projects`);
      const data = await response.json();
      if (!response.ok) {
        setDiagnostic(`HTTP ${response.status}${response.statusText ? ` ${response.statusText}` : ''}`);
        throw new Error(data.error || 'Could not load repositories');
      }
      setProjects(data.projects || []);
      setSource(data.source || 'live');
      setDiagnostic(data.stale ? 'Repository data is from cache.' : '');
    } catch (requestError) {
      setError(requestError.message || 'GitHub projects are temporarily unavailable.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadProjects(); }, []);

  const languages = useMemo(() => {
    const preferred = ['All', 'JavaScript', 'Python', 'C++', 'Java', 'HTML', 'CSS', 'SQL'];
    const values = [...new Set(projects.map((project) => project.language).filter(Boolean))];
    return [...new Set([...preferred.filter((item) => item === 'All' || values.includes(item)), ...values])].slice(0, 10);
  }, [projects]);

  const visibleProjects = projects.filter((project) => {
    const matchesLanguage = language === 'All' || project.language === language;
    const haystack = `${project.name} ${project.description || ''} ${(project.topics || []).join(' ')}`.toLowerCase();
    return matchesLanguage && haystack.includes(search.toLowerCase());
  });

  return (
    <section id="projects" className="section section-tinted">
      <div className="container">
        <header className="section-heading reveal">
          <p className="eyebrow">Selected work</p>
          <h2>GitHub Projects</h2>
          <p>Live repositories fetched directly from GitHub.</p>
        </header>
        {source && !loading && !error && (
          <div className={`repository-source ${source}`}>
            <span /> {source === 'live' ? 'Live from GitHub' : source === 'fallback' ? 'Curated fallback snapshot' : 'Stale repository cache'}
          </div>
        )}
        <div className="project-controls reveal">
          <div className="project-search">
            <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search projects..." aria-label="Search projects" />
            {search && <button type="button" aria-label="Clear project search" onClick={() => setSearch('')}>×</button>}
          </div>
          <div className="filter-list" aria-label="Filter projects by language">
            {languages.map((item) => (
              <button type="button" className={language === item ? 'active' : ''} key={item} onClick={() => setLanguage(item)}>{item}</button>
            ))}
          </div>
        </div>
        {loading ? (
          <div className="projects-grid">{[1, 2, 3].map((item) => <div className="project-skeleton" key={item}><span /><span /><span /></div>)}</div>
        ) : error ? (
          <div className="error-state" role="alert">
            <strong>Unable to retrieve GitHub projects</strong>
            <p>{error}</p>
            {diagnostic && <code>{diagnostic}</code>}
            <p className="rate-limit-hint">If HTTP 403 or 429 was returned, GitHub may be rate-limited. Configure GITHUB_TOKEN in server/.env, then retry.</p>
            <button type="button" className="button button-primary" onClick={loadProjects}>Retry GitHub Projects</button>
          </div>
        ) : visibleProjects.length ? (
          <div className="projects-grid">
            {visibleProjects.map((project) => (
              <article className="project-card reveal" key={project.id}>
                <div className="project-card-head">
                  {project.language && <span className="language-badge">{project.language}</span>}
                  <div className="project-stats"><span>★ {project.stars}</span><span>⑂ {project.forks}</span></div>
                </div>
                <h3>{project.name}</h3>
                <p>{project.description || 'No description provided.'}</p>
                <div className="topic-list">{project.topics.slice(0, 4).map((topic) => <span key={topic}>{topic}</span>)}</div>
                <div className="project-links">
                  <a href={project.htmlUrl} target="_blank" rel="noreferrer">View Code</a>
                  {project.homepage && <a className="demo-link" href={project.homepage} target="_blank" rel="noreferrer">Live Demo</a>}
                </div>
              </article>
            ))}
          </div>
        ) : <div className="empty-state">No projects match your search.</div>}
      </div>
    </section>
  );
}
