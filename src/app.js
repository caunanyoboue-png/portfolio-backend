const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

require('dotenv').config();

const apiRoutes = require('./routes');
const { notFoundHandler } = require('./middleware/notFoundHandler');
const { errorHandler } = require('./middleware/errorHandler');

const app = express();

const corsOrigin = process.env.CORS_ORIGIN || 'http://localhost:4200';

app.use(
  cors({
    origin: corsOrigin,
    credentials: true,
  })
);
app.use(helmet());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

const windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS || 60_000);
const max = Number(process.env.RATE_LIMIT_MAX || 120);
app.use(
  rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/', (req, res) => {
  res.json({
    name: 'portfolio-backend',
    status: 'ok',
    baseUrl: '/api',
    endpoints: {
      health: 'GET /health',
      projects: {
        list: 'GET /api/projects',
        getById: 'GET /api/projects/:id',
        create: 'POST /api/projects (admin)',
        update: 'PUT /api/projects/:id (admin)',
        remove: 'DELETE /api/projects/:id (admin)',
      },
      skills: {
        list: 'GET /api/skills',
        create: 'POST /api/skills (admin)',
        update: 'PUT /api/skills/:id (admin)',
        remove: 'DELETE /api/skills/:id (admin)',
      },
      contact: 'POST /api/contact',
      auth: {
        login: 'POST /api/auth/login',
      },
    },
  });
});

app.use('/api', apiRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
