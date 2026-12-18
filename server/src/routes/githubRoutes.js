import { Router } from 'express';
import { getGitHubProjects } from '../services/githubService.js';

export const githubRouter = Router();

githubRouter.get('/projects', async (_req, res, next) => {
  try {
    const result = await getGitHubProjects();
    const projects = Array.isArray(result) ? result : result.projects;
    const source = Array.isArray(result) ? 'live' : result.source;
    res.set('Cache-Control', 'public, max-age=300');
    res.json({ projects, source, stale: Boolean(result.stale), count: projects.length });
  } catch (error) {
    next(error);
  }
});
