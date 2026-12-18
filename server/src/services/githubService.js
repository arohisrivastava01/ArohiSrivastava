import { env } from '../config/env.js';

const CACHE_TTL_MS = 60 * 60 * 1000;
let cache = { expiresAt: 0, data: null };

export async function getGitHubProjects() {
  if (cache.data && Date.now() < cache.expiresAt) {
    return cache.data;
  }

  const url = `https://api.github.com/users/${env.githubUsername}/repos?per_page=100&sort=updated`;
  const response = await fetch(url, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'Arohi-Portfolio',
      ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
    },
  });

  if (!response.ok) {
    throw new Error(`GitHub API returned ${response.status}`);
  }

  const repos = await response.json();
  const projects = repos
    .filter((repo) => !repo.fork && !repo.archived)
    .map((repo) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description,
      language: repo.language,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      topics: repo.topics || [],
      homepage: repo.homepage,
      htmlUrl: repo.html_url,
      updatedAt: repo.updated_at,
    }));

  cache = { expiresAt: Date.now() + CACHE_TTL_MS, data: projects };
  return projects;
}
