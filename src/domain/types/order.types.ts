import { OrderStatus } from '../enums/order.enum';

export interface OrderItemRequest {
  id: string;
  quantity: number;
}

export interface CustomerRequest {
  name: string;
  email: string;
}

export interface OrderRequest {
  items: OrderItemRequest[];
  customer: CustomerRequest;
}

export interface OrderResponse {
  orderId: string;
  status: OrderStatus;
  total?: number;
  reason?: string;
}

export interface ItemPrice {
  id: string;
  name: string;
  price: number; // in cents to avoid floating point issues
}

export interface ProcessedOrder {
  id: string;
  items: OrderItem[];
  customer: Customer;
  total: number;
  status: OrderStatus;
  createdAt: Date;
  reason?: string;
}


export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}


export interface Customer {
  name: string;
  email: string;
}