import { Router } from 'express';
import { getGitHubProjects } from '../services/githubService.js';

export const githubRouter = Router();

githubRouter.get('/projects', async (_req, res, next) => {
  try {
    const projects = await getGitHubProjects();
    res.set('Cache-Control', 'public, max-age=300');
    res.json({ projects });
  } catch (error) {
    next(error);
  }
});
