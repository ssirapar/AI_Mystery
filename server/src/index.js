import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import mysteries from './routes/mysteries.js';

const app = express();
const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173').split(',').map(origin => origin.trim()).filter(Boolean);
app.use(cors({ origin(origin, callback) {
  if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
  return callback(new Error('Origin is not allowed by CORS'));
} }));
app.use(express.json({ limit:'32kb' }));
app.get('/api/health', (_req,res) => {
  const connected = mongoose.connection.readyState === 1;
  const ready = connected || process.env.NODE_ENV !== 'production';
  res.status(ready ? 200 : 503).json({ status:ready ? 'ok' : 'unavailable', database:connected ? 'connected' : 'disconnected' });
});
app.use('/api/mysteries', mysteries);
app.use((_req,res) => res.status(404).json({error:{code:'NOT_FOUND',message:'Route not found.'}}));
app.use((error,_req,res,_next) => { console.error('Request failed:', error.message); res.status(500).json({error:{code:'INTERNAL_ERROR',message:'Something went wrong. Please try again.'}}); });

const port = Number(process.env.PORT) || 5000;
if (process.env.MONGODB_URI) {
  let retryDelayMs = 5000;
  const connectMongo = () => {
    mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS:5000 }).then(() => {
      retryDelayMs = 5000;
    }).catch(error => {
      console.error('MongoDB unavailable; retrying connection:', error.message);
      const delay = retryDelayMs;
      retryDelayMs = Math.min(retryDelayMs * 2, 60000);
      setTimeout(connectMongo, delay).unref();
    });
  };
  mongoose.connection.on('connected', () => console.log('MongoDB connected.'));
  mongoose.connection.on('disconnected', () => console.warn('MongoDB disconnected.'));
  connectMongo();
} else {
  console.warn(process.env.NODE_ENV === 'production'
    ? 'MONGODB_URI is not configured; production case creation is unavailable.'
    : 'MONGODB_URI is not configured; cases will use temporary memory storage.');
}
app.listen(port, '0.0.0.0', () => console.log(`AI Mystery Room API listening on port ${port}`));
