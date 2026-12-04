require('dotenv').config();

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const db = require('./config/db');

const app = express();
const port = Number(process.env.PORT || 3000);

if (process.env.TRUST_PROXY === '1') app.set('trust proxy', 1);

app.disable('x-powered-by');
app.use(helmet());
app.use(cors({
  origin: process.env.APP_URL ? [process.env.APP_URL] : false,
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '32kb' }));
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 150,
  standardHeaders: 'draft-7',
  legacyHeaders: false
}));

app.get('/api/health', async (req, res) => {
  try {
    await db.query('SELECT 1');
    res.json({ ok: true, service: 'Marefat Anti API', database: 'connected' });
  } catch (error) {
    console.error('Health check database error:', error.message);
    res.status(503).json({ ok: false, service: 'Marefat Anti API', database: 'unavailable' });
  }
});

app.use((req, res) => {
  res.status(404).json({ ok: false, error: 'not_found' });
});

app.use((error, req, res, next) => {
  console.error('Unhandled request error:', error);
  res.status(500).json({ ok: false, error: 'internal_server_error' });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Marefat Anti API listening on port ${port}`);
});
