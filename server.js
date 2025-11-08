import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';

import authRoutes from './routes/auth.js';
import postRoutes from './routes/posts.js';
import profileRoutes from './routes/profile.js';
import statsRoutes from './routes/stats.js';
import uploadRoutes from './routes/upload.js';
import { fileURLToPath } from 'url';
import path from "path";







dotenv.config();

const app = express();

// Connect to MongoDB

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
// Serve static files from uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));


connectDB();

app.use(cors());
app.use(express.json());
// Serve uploaded images statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Test route
app.get('/', (req, res) => {
  res.send('CareerConnect API');
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/upload', uploadRoutes);

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
