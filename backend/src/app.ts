import express from 'express';
import { notFoundHandler } from './middleware/not-found.js';

export const app = express();

app.use(express.json());

app.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

app.use(notFoundHandler);
