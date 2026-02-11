import { Order, OrderItem } from './order.entity';
import { Customer } from './customer.entity';
import { OrderStatus, RejectionReason } from '../enums/order.enum';

describe('Order Entity', () => {
  const mockCustomer = new Customer('John Doe', 'john@example.com');
  const mockItems: OrderItem[] = [
    { id: 'item_1', name: 'Widget', quantity: 2, unitPrice: 2000, totalPrice: 4000 }
  ];

  describe('validation', () => {
    it('should return empty array for valid order', () => {
      const order = new Order('test-id', mockItems, mockCustomer, 4000);
      const errors = order.validate();
      expect(errors).toHaveLength(0);
    });

    it('should return error for empty items', () => {
      const order = new Order('test-id', [], mockCustomer, 0);
      const errors = order.validate();
      expect(errors).toContain('At least one item is required');
    });

    it('should return error for invalid quantity', () => {
      const invalidItems: OrderItem[] = [
        { ...mockItems[0], quantity: 0 }
      ];
      const order = new Order('test-id', invalidItems, mockCustomer, 0);
      const errors = order.validate();
      expect(errors).toContain('Item 1: Quantity must be at least 1');
    });

    it('should return error for invalid customer', () => {
      const invalidCustomer = new Customer('', 'invalid-email');
      const order = new Order('test-id', mockItems, invalidCustomer, 4000);
      const errors = order.validate();
      expect(errors.length).toBeGreaterThan(0);
    });
  });

  describe('processOrder', () => {
    it('should confirm order when total is below threshold', () => {
      const order = new Order('test-id', mockItems, mockCustomer, 4000);
      order.processOrder();
      expect(order.getStatus()).toBe(OrderStatus.CONFIRMED);
    });

    it('should reject order when total exceeds threshold', () => {
      const order = new Order('test-id', mockItems, mockCustomer, 6000);
      order.processOrder();
      expect(order.getStatus()).toBe(OrderStatus.REJECTED);
      expect(order.getReason()).toBe(RejectionReason.ORDER_TOTAL_TOO_HIGH);
    });

    it('should reject order with validation errors', () => {
      const invalidItems: OrderItem[] = [];
      const order = new Order('test-id', invalidItems, mockCustomer, 0);
      order.processOrder();
      expect(order.getStatus()).toBe(OrderStatus.REJECTED);
      expect(order.getReason()).toBe(RejectionReason.INSUFFICIENT_ITEMS);
    });
  });

  describe('toResponse', () => {
    it('should include reason for rejected orders', () => {
      const order = new Order(
        'test-id',
        mockItems,
        mockCustomer,
        6000,
        OrderStatus.REJECTED,
        RejectionReason.ORDER_TOTAL_TOO_HIGH
      );
      
      const response = order.toResponse();
      expect(response.reason).toBe(RejectionReason.ORDER_TOTAL_TOO_HIGH);
    });

    it('should not include reason for confirmed orders', () => {
      const order = new Order('test-id', mockItems, mockCustomer, 4000, OrderStatus.CONFIRMED);
      const response = order.toResponse();
      expect(response.reason).toBeUndefined();
    });
  });
});