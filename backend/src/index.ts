import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import chatRouter from './routes/chat';
import analyzeRouter from './routes/analyze';
import searchRouter from './routes/search';
import voiceRouter from './routes/voice';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 5001;

app.use(helmet());
app.use(cors());
app.use(express.json());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
app.use(limiter);

app.use('/chat', chatRouter);
app.use('/analyze', analyzeRouter);
app.use('/search', searchRouter);
app.use('/voice', voiceRouter);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/welcome', (req, res) => {
  // Log request metadata
  const timestamp = new Date().toISOString();
  const method = req.method;
  const path = req.path;
  const userAgent = req.get('User-Agent') || 'Unknown';
  const ip = req.ip || req.connection.remoteAddress || 'Unknown';

  console.log(`[${timestamp}] ${method} ${path} - IP: ${ip} - User-Agent: ${userAgent}`);

  res.json({
    message: 'Welcome to the AI Mental Health MVP API!',
    timestamp: timestamp
  });
});

app.listen(port, () => {
  console.log(`Backend server running on http://localhost:${port}`);
});
