import express from 'express';
import cors from 'cors';
import incidentRoutes from './routes/incidentRoutes.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

/**
 * Creates and configures the Express application without binding to a port,
 * making it easy to test in isolation.
 */
export const createApp = () => {
  const app = express();

  app.use(
    cors({
      origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173'
    })
  );
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (req, res) => {
    res.json({ success: true, status: 'ok', service: 'devpulse-api' });
  });

  app.use('/api/incidents', incidentRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
};
