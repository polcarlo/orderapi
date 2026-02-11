import { pricingService } from './pricing.service';
import { NotFoundError } from '../../infrastructure/utils/errors';

describe('PricingService', () => {
  describe('getItemPrice', () => {
    it('should return price for existing item', () => {
      const price = pricingService.getItemPrice('item_1');
      expect(price).toBe(2000);
    });

    it('should throw NotFoundError for non-existent item', () => {
      expect(() => pricingService.getItemPrice('non-existent-item'))
        .toThrow(NotFoundError);
    });
  });

  describe('calculateItemTotal', () => {
    it('should calculate total for valid item', () => {
      const result = pricingService.calculateItemTotal({ id: 'item_1', quantity: 3 });
      
      expect(result.id).toBe('item_1');
      expect(result.name).toBe('Premium Widget');
      expect(result.quantity).toBe(3);
      expect(result.unitPrice).toBe(2000);
      expect(result.totalPrice).toBe(6000);
    });

    it('should throw NotFoundError for invalid item', () => {
      expect(() => 
        pricingService.calculateItemTotal({ id: 'invalid', quantity: 1 })
      ).toThrow(NotFoundError);
    });
  });

  describe('calculateOrderTotal', () => {
    it('should calculate total for multiple items', () => {
      const items = [
        { id: 'item_1', quantity: 2 },
        { id: 'item_2', quantity: 1 }
      ];

      const total = pricingService.calculateOrderTotal(items);
      expect(total).toBe(5500); 
    });

    it('should throw NotFoundError if any item not found', () => {
      const items = [
        { id: 'item_1', quantity: 1 },
        { id: 'invalid', quantity: 1 }
      ];

      expect(() => pricingService.calculateOrderTotal(items))
        .toThrow(NotFoundError);
    });
  });
});