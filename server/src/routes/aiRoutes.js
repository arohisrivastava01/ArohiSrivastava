import { Router } from 'express';
import { askPortfolioAssistant } from '../services/aiService.js';
import { getGitHubProjects } from '../services/githubService.js';

export const aiRouter = Router();

aiRouter.post('/chat', async (req, res, next) => {
  try {
    const question = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    if (!question) {
      return res.status(400).json({ error: 'Please enter a message.' });
    }
    if (question.length > 1000) {
      return res.status(400).json({ error: 'Please keep your message under 1000 characters.' });
    }

    let projects = [];
    try {
      const result = await getGitHubProjects();
      projects = Array.isArray(result) ? result : result.projects;
    } catch {
      projects = [];
    }

    const answer = await askPortfolioAssistant(question, projects);
    res.json({ answer });
  } catch (error) {
    next(error);
  }
});
