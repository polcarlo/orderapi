import { ProcessedOrder } from '../../domain/types/order.types';

export class OrderRepository {
  private orders: Map<string, ProcessedOrder> = new Map();

  save(order: ProcessedOrder): ProcessedOrder {
    this.orders.set(order.id, order);
    return order;
  }

  findById(id: string): ProcessedOrder | undefined {
    return this.orders.get(id);
  }

  findAll(): ProcessedOrder[] {
    return Array.from(this.orders.values());
  }

  findByStatus(status: string): ProcessedOrder[] {
    return this.findAll().filter(order => order.status === status);
  }

  clear(): void {
    this.orders.clear();
  }

  count(): number {
    return this.orders.size;
  }
}

// Singleton instance
export const orderRepository = new OrderRepository();