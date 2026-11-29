import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import mysteries from './routes/mysteries.js';

const app = express();
app.use(cors({ origin:process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json({ limit:'32kb' }));
app.get('/api/health', (_req,res) => res.json({ status:'ok', database:mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' }));
app.use('/api/mysteries', mysteries);
app.use((_req,res) => res.status(404).json({error:{code:'NOT_FOUND',message:'Route not found.'}}));
app.use((error,_req,res,_next) => { console.error('Request failed:', error.message); res.status(500).json({error:{code:'INTERNAL_ERROR',message:'Something went wrong. Please try again.'}}); });

const port = Number(process.env.PORT) || 5000;
if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS:5000 }).catch(error => console.error('MongoDB unavailable; demo cases will use temporary memory storage:', error.message));
}
app.listen(port, () => console.log(`AI Mystery Room API listening on http://localhost:${port}`));
