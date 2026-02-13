
import express from 'express';
import cors from 'cors';
import inquiryRoutes from './routes/inquiryRoutes';
import productRoutes from './routes/productRoutes';
import authRoutes from './routes/authRoutes';
import activityRoutes from './routes/activityRoutes';
import galleryRoutes from './routes/galleryRoutes';
import heroRoutes from './routes/heroRoutes';
import { apiLimiter } from './middleware/rateLimitMiddleware';
import { errorHandler, notFound } from './middleware/errorMiddleware';

const app = express();

// 1. Security Headers
app.use((req, res, next) => {
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  next();
});

// 2. Body Parsers - Cast to any to avoid PathParams overload mismatch errors
app.use(express.json({ limit: '50mb' }) as any);
app.use(express.urlencoded({ extended: true, limit: '50mb' }) as any);

// 3. CORS Configuration for Localhost
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// 4. Rate Limiting (Optional but good for localhost testing)
app.use('/api', apiLimiter);

// 5. Routes
app.use('/api/auth', authRoutes);
app.use('/api/inquiries', inquiryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/activity', activityRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/hero', heroRoutes);

// Health Check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Server is running locally on port 5000' });
});

// 6. Error Handling
app.use(notFound);
app.use(errorHandler);

export default app;
