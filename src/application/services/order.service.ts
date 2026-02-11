import { Customer } from '../../domain/entities/customer.entity';
import { Order } from '../../domain/entities/order.entity';
import { OrderRequest, ProcessedOrder } from '../../domain/types/order.types';
import { pricingService } from './pricing.service';
import { IdGenerator } from '../../infrastructure/utils/id.generator';
import { orderRepository } from '../../infrastructure/repositories/order.repository';
import { ValidationError } from '../../infrastructure/utils/errors';

export class OrderService {
  async processOrder(request: OrderRequest): Promise<ProcessedOrder> {
 
    this.validateRequest(request);
    const customer = new Customer(request.customer.name, request.customer.email);
    

    const total = pricingService.calculateOrderTotal(request.items);
    

    const orderItems = request.items.map(item => 
      pricingService.calculateItemTotal(item)
    );


    const order = new Order(
      IdGenerator.generateOrderId(),
      orderItems,
      customer,
      total
    );


    order.processOrder();


    const processedOrder: ProcessedOrder = {
      id: order.getId(),
      items: order.getItems(),
      customer: order.getCustomer(),
      total: order.getTotal(),
      status: order.getStatus(),
      createdAt: order.getCreatedAt(),
      reason: order.getReason()
    };


    orderRepository.save(processedOrder);

    return processedOrder;
  }

  private validateRequest(request: OrderRequest): void {
    const errors: string[] = [];

    if (!request.items || !Array.isArray(request.items) || request.items.length === 0) {
      errors.push('At least one item must be provided');
    }

    if (request.items) {
      request.items.forEach((item, index) => {
        if (!item.id) {
          errors.push(`Item ${index + 1}: ID is required`);
        }
        if (!item.quantity || item.quantity <= 0) {
          errors.push(`Item ${index + 1}: Quantity must be greater than 0`);
        }
      });
    }

    if (!request.customer) {
      errors.push('Customer information is required');
    } else {
      if (!request.customer.name?.trim()) {
        errors.push('Customer name is required');
      }
      if (!request.customer.email?.trim()) {
        errors.push('Customer email is required');
      }
    }

    if (!request.customer.email?.trim()) {
      errors.push('Customer email is required');
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(request.customer.email)) {
        errors.push('Customer email is invalid');
      }
    }


    if (errors.length > 0) {
      throw new ValidationError(errors.join(', '));
    }
  }

  getOrderById(orderId: string): ProcessedOrder | undefined {
    return orderRepository.findById(orderId);
  }

  getAllOrders(): ProcessedOrder[] {
    return orderRepository.findAll();
  }
}


export const orderService = new OrderService();