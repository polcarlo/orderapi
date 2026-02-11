import { orderService } from './order.service';
import { orderRepository } from '../../infrastructure/repositories/order.repository';
import { IdGenerator } from '../../infrastructure/utils/id.generator';
import { ValidationError } from '../../infrastructure/utils/errors';
import { OrderStatus, RejectionReason } from '../../domain/enums/order.enum';

describe('OrderService', () => {
  beforeEach(() => {
    orderRepository.clear();
    IdGenerator.resetCounter();
  });

  describe('processOrder', () => {
    it('should successfully process a valid order', async () => {
      const request = {
        items: [{ id: 'item_1', quantity: 2 }],
        customer: { name: 'John Doe', email: 'john@example.com' }
      };

      const result = await orderService.processOrder(request);

      expect(result.status).toBe(OrderStatus.CONFIRMED);
      expect(result.total).toBe(4000);
      expect(result.id).toMatch(/^ord_/);
    });

    it('should reject order when total exceeds threshold', async () => {
      const request = {
        items: [{ id: 'item_4', quantity: 2 }], 
        customer: { name: 'Jane Doe', email: 'jane@example.com' }
      };

      const result = await orderService.processOrder(request);

      expect(result.status).toBe(OrderStatus.REJECTED);
      expect(result.reason).toBe(RejectionReason.ORDER_TOTAL_TOO_HIGH);
      expect(result.total).toBe(6000);
    });

    it('should throw ValidationError for empty items array', async () => {
      const request = {
        items: [],
        customer: { name: 'John Doe', email: 'john@example.com' }
      };

      await expect(orderService.processOrder(request))
        .rejects
        .toThrow(ValidationError);
    });

    it('should throw ValidationError for missing customer name', async () => {
      const request = {
        items: [{ id: 'item_1', quantity: 1 }],
        customer: { name: '', email: 'john@example.com' }
      };

      await expect(orderService.processOrder(request))
        .rejects
        .toThrow(ValidationError);
    });

    it('should throw ValidationError for invalid email', async () => {
      const request = {
        items: [{ id: 'item_1', quantity: 1 }],
        customer: { name: 'John Doe', email: 'invalid-email' }
      };

      await expect(orderService.processOrder(request))
        .rejects
        .toThrow(ValidationError);
    });

    it('should throw ValidationError for quantity <= 0', async () => {
      const request = {
        items: [{ id: 'item_1', quantity: 0 }],
        customer: { name: 'John Doe', email: 'john@example.com' }
      };

      await expect(orderService.processOrder(request))
        .rejects
        .toThrow(ValidationError);
    });
  });
});