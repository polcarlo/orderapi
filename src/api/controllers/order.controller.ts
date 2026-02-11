import { Request, Response } from 'express';
import { orderService } from '../../application/services/order.service';

export class OrderController {
  async createOrder(req: Request, res: Response): Promise<void> {
    try {
      const processedOrder = await orderService.processOrder(req.body);
      
      const response: any = {
        orderId: processedOrder.id,
        status: processedOrder.status,
       
      };

      if (processedOrder.reason) {
        response.reason = processedOrder.reason;
      }else {
      response.total = processedOrder.total;
    }

      res.status(200).json(response);
    } catch (error) {

      throw error;
    }
  }

}

export const orderController = new OrderController();