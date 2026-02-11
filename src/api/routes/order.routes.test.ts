import request from 'supertest';
import express from 'express';
import orderRoutes from './order.routes';
import { errorHandler } from '../middleware/validation.middleware';

describe('Order Routes Integration Tests', () => {
  let app: express.Application;

  beforeAll(() => {
    app = express();
    app.use(express.json());
    app.use('/api', orderRoutes);
    app.use(errorHandler);
  });

  describe('POST /api/orders', () => {
    it('should create a confirmed order successfully', async () => {
      const response = await request(app)
        .post('/api/orders')
        .send({
          items: [{ id: 'item_1', quantity: 2 }],
          customer: { name: 'Jane Doe', email: 'jane@example.com' }
        });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('orderId');
      expect(response.body.status).toBe('CONFIRMED');
      expect(response.body.total).toBe(4000);
      expect(response.body.reason).toBeUndefined();
    });

    it('should return rejected order when total too high', async () => {
      const response = await request(app)
        .post('/api/orders')
        .send({
          items: [{ id: 'item_4', quantity: 2 }],
          customer: { name: 'John Doe', email: 'john@example.com' }
        });

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('REJECTED');
      expect(response.body.reason).toBe('ORDER_TOTAL_TOO_HIGH');
    });

    it('should return 400 for missing items', async () => {
      const response = await request(app)
        .post('/api/orders')
        .send({
          items: [],
          customer: { name: 'John Doe', email: 'john@example.com' }
        });

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('VALIDATION_ERROR');
    });

    it('should return 400 for invalid quantity', async () => {
      const response = await request(app)
        .post('/api/orders')
        .send({
          items: [{ id: 'item_1', quantity: 0 }],
          customer: { name: 'John Doe', email: 'john@example.com' }
        });

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('VALIDATION_ERROR');
    });

    it('should return 400 for missing customer email', async () => {
      const response = await request(app)
        .post('/api/orders')
        .send({
          items: [{ id: 'item_1', quantity: 1 }],
          customer: { name: 'John Doe', email: '' }
        });

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('VALIDATION_ERROR');
    });
  });
});