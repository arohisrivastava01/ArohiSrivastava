import express from 'express';
import cors from 'cors';
import { env } from './config/env.js';
import { githubRouter } from './routes/githubRoutes.js';
import { aiRouter } from './routes/aiRoutes.js';
import { contactRouter } from './routes/contactRoutes.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';

const app = express();

app.use(cors({
  origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',') : true,
}));
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'Arohi portfolio API' });
});

app.use('/api/github', githubRouter);
app.use('/api/ai', aiRouter);
app.use('/api/contact', contactRouter);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(env.port, () => {
  console.log(`Portfolio server listening on http://localhost:${env.port}`);
});
