import { Customer } from './customer.entity';
import { OrderStatus, RejectionReason, OrderThresholds } from '../enums/order.enum';
import { ItemPrice } from '../types/order.types';

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export class Order {
  private readonly id: string;
  private readonly items: OrderItem[];
  private readonly customer: Customer;
  private total: number;
  private status: OrderStatus;
  private reason?: RejectionReason;
  private readonly createdAt: Date;

  constructor(
    id: string,
    items: OrderItem[],
    customer: Customer,
    total: number,
    status: OrderStatus = OrderStatus.PENDING,
    reason?: RejectionReason
  ) {
    this.id = id;
    this.items = items;
    this.customer = customer;
    this.total = total;
    this.status = status;
    this.reason = reason;
    this.createdAt = new Date();
  }

  getId(): string { return this.id; }
  getItems(): OrderItem[] { return this.items; }
  getCustomer(): Customer { return this.customer; }
  getTotal(): number { return this.total; }
  getStatus(): OrderStatus { return this.status; }
  getReason(): RejectionReason | undefined { return this.reason; }
  getCreatedAt(): Date { return this.createdAt; }

  validate(): string[] {
    const errors: string[] = [];

    if (!this.items || this.items.length === 0) {
      errors.push('At least one item is required');
    } else {
      this.items.forEach((item, index) => {
        if (item.quantity < OrderThresholds.MIN_QUANTITY) {
          errors.push(`Item ${index + 1}: Quantity must be at least ${OrderThresholds.MIN_QUANTITY}`);
        }
        if (item.quantity > OrderThresholds.MAX_QUANTITY) {
          errors.push(`Item ${index + 1}: Quantity cannot exceed ${OrderThresholds.MAX_QUANTITY}`);
        }
        if (item.unitPrice < 0) {
          errors.push(`Item ${index + 1}: Unit price cannot be negative`);
        }
      });
    }

    const customerErrors = this.customer.validate();
    errors.push(...customerErrors);

    return errors;
  }

  processOrder(): void {
    const errors = this.validate();
    if (errors.length > 0) {
      this.status = OrderStatus.REJECTED;
      this.reason = RejectionReason.INSUFFICIENT_ITEMS;
      return;
    }

    if (this.total > OrderThresholds.MAX_ORDER_TOTAL) {
      this.status = OrderStatus.REJECTED;
      this.reason = RejectionReason.ORDER_TOTAL_TOO_HIGH;
    } else {
      this.status = OrderStatus.CONFIRMED;
    }
  }

  toResponse() {
    const response: any = {
      orderId: this.id,
      status: this.status,
      total: this.total
    };

    if (this.reason) {
      response.reason = this.reason;
    }

    return response;
  }
}