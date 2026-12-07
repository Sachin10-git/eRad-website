import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import 'dotenv/config';

import contactRoutes from './routes/contact.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const app = express();

// Required when deployed behind Render/Railway's reverse proxy, so
// express-rate-limit and req.ip see the real client IP, not the proxy's.
app.set('trust proxy', 1);

app.use(helmet());
app.use(compression());

const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Allow non-browser tools (no Origin header) and any explicitly
      // configured origin; reject everything else.
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Not allowed by CORS'));
    },
    methods: ['GET', 'POST'],
  })
);

// Small, fixed payload limit — this API only ever accepts a short contact form.
app.use(express.json({ limit: '20kb' }));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api', contactRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
