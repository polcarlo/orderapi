import express from 'express';
import cors from 'cors'; 
import orderRoutes from './api/routes/order.routes';
import { errorHandler } from './api/middleware/validation.middleware';

export class Application {
  private app: express.Application;

  constructor() {
    this.app = express();
    this.configureMiddleware();
    this.configureRoutes();
    this.configureErrorHandling();
  }

  private configureMiddleware(): void {
    this.app.use(cors({
      origin: 'http://localhost:3000',
      methods: ['GET', 'POST', 'PUT', 'DELETE'],
      credentials: true,
    }));

    this.app.use(express.json({
      limit: '10mb',
      verify: (req: any, res, buf) => {
        try {
          JSON.parse(buf.toString());
        } catch (e) {
          throw new SyntaxError('Invalid JSON');
        }
      }
    }));

    this.app.use(express.urlencoded({ 
      extended: true,
      limit: '10mb'
    }));
  }

  private configureRoutes(): void {
    this.app.use('/api', orderRoutes);

    this.app.use((req, res) => {
      res.status(404).json({
        error: 'NOT_FOUND',
        message: `Route ${req.originalUrl} not found`,
        timestamp: new Date().toISOString(),
        suggestedRoutes: [
          { method: 'POST', path: '/api/orders' },
        ]
      });
    });
  }

  private configureErrorHandling(): void {
    this.app.use(errorHandler);
  }

  getApp(): express.Application {
    return this.app;
  }

  start(port: number): void {
    this.app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  }
}
