import { Router } from 'express';
import { orderController } from '../controllers/order.controller';
import { 
  validateOrderRequest
} from '../middleware/validation.middleware';

const router = Router();

router.post('/orders', validateOrderRequest, (req, res, next) => {
  orderController.createOrder(req, res).catch(next);
});

export default router;