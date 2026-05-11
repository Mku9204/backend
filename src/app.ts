import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import errorHandler from './middleware/errorHandler';
import productRoutes from './routes/productRoutes';
import analyticsRoutes from './routes/analyticsRoutes';

const app = express();
const PORT = Number(process.env.PORT) || 5000;

app.use(helmet());
app.use(
  cors({
    origin: (process.env.ALLOWED_ORIGINS || '').split(','),
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }),
);
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/health', (_req: Request, res: Response) =>
  res.json({ status: 'ok', timestamp: new Date().toISOString() }),
);

app.use('/api/products', productRoutes);
app.use('/api/analytics', analyticsRoutes);

app.use((_req: Request, res: Response) =>
  res.status(404).json({ success: false, message: 'Route not found' }),
);

app.use(errorHandler as (err: Error, req: Request, res: Response, next: NextFunction) => void);

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`🚀 API running on http://localhost:${PORT}`);
  });
}

export default app;
