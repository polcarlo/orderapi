import { Request, Response, NextFunction } from 'express';
import { ValidationError } from '../../infrastructure/utils/errors';

export const validateOrderRequest = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { items, customer } = req.body;
  const errors: string[] = [];

  if (!items || !Array.isArray(items) || items.length === 0) {
    errors.push('At least one item must be provided');
  } else {
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (!item.quantity || typeof item.quantity !== 'number' || item.quantity <= 0) {
        errors.push('Item quantity must be greater than 0');
        break;
      }
    }
  }

  if (!customer) {
    errors.push('Customer name and email are required');
  } else {
    if (!customer.name || typeof customer.name !== 'string' || customer.name.trim() === '') {
      errors.push('Customer name is required');
    }
    if (!customer.email || typeof customer.email !== 'string' || customer.email.trim() === '') {
      errors.push('Customer email is required');
    }
  }

  if (errors.length > 0) {
    const errorMessage = errors.join('; ');
    return next(new ValidationError(errorMessage));
  }

  next();
};

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {

  if (error instanceof ValidationError) {
    res.status(400).json({
      error: 'VALIDATION_ERROR',
      message: error.message || 'Validation failed'
    });
  } else {
    console.error('Unhandled error:', error);
    res.status(500).json({
      error: 'INTERNAL_SERVER_ERROR',
      message: error.message || 'Internal server error'
    });
  }
};