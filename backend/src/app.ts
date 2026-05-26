import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import menuRoutes from './routes/menuRoutes';
import reservationRoutes from './routes/reservationRoutes';
import contactRoutes from './routes/contactRoutes';
import galleryRoutes from './routes/galleryRoutes';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';

const app = express();

// Middleware
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(morgan('dev'));

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ success: true, message: 'Coffeehouse API is running ☕' });
});

// Routes
app.use('/api/menu', menuRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/gallery', galleryRoutes);

// Error handlers
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
