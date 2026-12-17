import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.js';
import resourceRoutes from './routes/resources.js';
const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/resources', resourceRoutes);
app.use((err, req, res, next) => {
  const bad = ['ValidationError', 'CastError'].includes(err.name);
  if (!bad) console.error(err);
  res.status(bad ? 400 : err.status || 500).json({ message: bad ? err.message : 'Server error' });
});
await mongoose.connect(process.env.MONGO_URI);
app.listen(process.env.PORT || 5000, () => console.log('API running'));
