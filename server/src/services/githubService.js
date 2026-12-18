import { env } from '../config/env.js';
import { githubFallback } from '../data/githubFallback.js';
import { readDiskJson, writeDiskJson } from './diskCache.js';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const CACHE_TTL_MS = 60 * 60 * 1000;
const cacheFile = resolve(dirname(fileURLToPath(import.meta.url)), '../../cache/github-repos.json');
let cache = { expiresAt: 0, projects: null, fetchedAt: null };

function normalizeRepositories(repos) {
  return repos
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
}

export async function getGitHubProjects() {
  if (cache.projects && Date.now() < cache.expiresAt) {
    return { projects: cache.projects, source: 'memory' };
  }

  const url = `https://api.github.com/users/${env.githubUsername}/repos?per_page=100&sort=updated`;
  try {
    const headers = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'Arohi-Portfolio/1.0',
      'X-GitHub-Api-Version': '2022-11-28',
    };
    if (env.githubToken) headers.Authorization = `Bearer ${env.githubToken}`;

    const response = await fetch(url, { headers });
    if (!response.ok) {
      const retryAfter = response.headers.get('retry-after');
      const remaining = response.headers.get('x-ratelimit-remaining');
      console.error(`[github] HTTP ${response.status} ${response.statusText}; remaining=${remaining || 'unknown'}; retry-after=${retryAfter || 'none'}`);
      throw new Error(`GitHub API returned HTTP ${response.status}`);
    }

    const repos = await response.json();
    const projects = normalizeRepositories(repos);
    cache = { expiresAt: Date.now() + CACHE_TTL_MS, projects, fetchedAt: new Date().toISOString() };
    await writeDiskJson(cacheFile, { fetchedAt: cache.fetchedAt, projects });
    return { projects, source: 'live' };
  } catch (error) {
    console.error('[github] Live fetch failed:', error.message);
  }

  if (cache.projects) {
    console.warn('[github] Serving stale in-memory repository cache');
    return { projects: cache.projects, source: 'cache', stale: true };
  }

  const diskCache = await readDiskJson(cacheFile);
  if (diskCache?.projects?.length) {
    cache = { expiresAt: Date.now() + CACHE_TTL_MS, projects: diskCache.projects, fetchedAt: diskCache.fetchedAt };
    console.warn(`[github] Serving disk cache from ${diskCache.fetchedAt || 'unknown time'}`);
    return { projects: diskCache.projects, source: 'cache', stale: true };
  }

  console.warn('[github] Live and disk cache unavailable; serving curated fallback snapshot');
  cache = { expiresAt: Date.now() + CACHE_TTL_MS, projects: githubFallback, fetchedAt: new Date().toISOString() };
  return { projects: githubFallback, source: 'fallback', stale: true };
}
