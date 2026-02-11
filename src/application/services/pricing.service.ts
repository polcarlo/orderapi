import { ItemPrice, OrderItemRequest } from '../../domain/types/order.types';
import { OrderItem } from '../../domain/entities/order.entity';
import { NotFoundError } from '../../infrastructure/utils/errors';

export class PricingService {
  private readonly itemCatalog: Map<string, ItemPrice>;

  constructor() {
    this.itemCatalog = new Map([
      ['item_1', { id: 'item_1', name: 'Premium Widget', price: 2000 }], 
      ['item_2', { id: 'item_2', name: 'Standard Widget', price: 1500 }], 
      ['item_3', { id: 'item_3', name: 'Basic Widget', price: 1000 }],    
      ['item_4', { id: 'item_4', name: 'Deluxe Widget', price: 3000 }],   
      ['item_5', { id: 'item_5', name: 'Economy Widget', price: 500 }],   
    ]);
  }

  getItemPrice(itemId: string): number {
    const item = this.itemCatalog.get(itemId);
    if (!item) {
      throw new NotFoundError(`Item with ID ${itemId} not found`);
    }
    return item.price;
  }

  calculateItemTotal(itemRequest: OrderItemRequest): OrderItem {
    const item = this.itemCatalog.get(itemRequest.id);
    if (!item) {
      throw new NotFoundError(`Item with ID ${itemRequest.id} not found`);
    }

    return {
      id: item.id,
      name: item.name,
      quantity: itemRequest.quantity,
      unitPrice: item.price,
      totalPrice: item.price * itemRequest.quantity
    };
  }

  calculateOrderTotal(items: OrderItemRequest[]): number {
    return items.reduce((total, itemRequest) => {
      const item = this.itemCatalog.get(itemRequest.id);
      if (!item) {
        throw new NotFoundError(`Item with ID ${itemRequest.id} not found`);
      }
      return total + (item.price * itemRequest.quantity);
    }, 0);
  }

  getAllItems(): ItemPrice[] {
    return Array.from(this.itemCatalog.values());
  }
}

export const pricingService = new PricingService();