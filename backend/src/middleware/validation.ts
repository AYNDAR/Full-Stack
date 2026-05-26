import { Request, Response, NextFunction } from 'express';

type ValidationRule = {
  field: string;
  required?: boolean;
  type?: 'string' | 'number' | 'email';
  min?: number;
  max?: number;
  enum?: string[];
  minLength?: number;
  maxLength?: number;
};

const isEmail = (val: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

const validate =
  (rules: ValidationRule[]) =>
  (req: Request, res: Response, next: NextFunction): void => {
    const errors: { field: string; message: string }[] = [];

    for (const rule of rules) {
      const value = req.body[rule.field];

      if (rule.required && (value === undefined || value === null || value === '')) {
        errors.push({ field: rule.field, message: `${rule.field} is required` });
        continue;
      }
      if (value === undefined || value === null || value === '') continue;

      if (rule.type === 'email' && !isEmail(String(value))) {
        errors.push({ field: rule.field, message: `${rule.field} must be a valid email` });
      }
      if (rule.type === 'number' && isNaN(Number(value))) {
        errors.push({ field: rule.field, message: `${rule.field} must be a number` });
      }
      if (rule.min !== undefined && Number(value) < rule.min) {
        errors.push({ field: rule.field, message: `${rule.field} must be at least ${rule.min}` });
      }
      if (rule.max !== undefined && Number(value) > rule.max) {
        errors.push({ field: rule.field, message: `${rule.field} must be at most ${rule.max}` });
      }
      if (rule.minLength !== undefined && String(value).length < rule.minLength) {
        errors.push({ field: rule.field, message: `${rule.field} must be at least ${rule.minLength} characters` });
      }
      if (rule.maxLength !== undefined && String(value).length > rule.maxLength) {
        errors.push({ field: rule.field, message: `${rule.field} must be at most ${rule.maxLength} characters` });
      }
      if (rule.enum && !rule.enum.includes(String(value))) {
        errors.push({ field: rule.field, message: `${rule.field} must be one of: ${rule.enum.join(', ')}` });
      }
    }

    if (errors.length > 0) {
      res.status(422).json({ success: false, message: 'Validation failed', errors });
      return;
    }

    next();
  };

// Prebuilt validators for each route group
export const validateMenuItem = validate([
  { field: 'name', required: true, type: 'string', minLength: 2, maxLength: 100 },
  { field: 'description', required: true, type: 'string', minLength: 5, maxLength: 500 },
  { field: 'price', required: true, type: 'number', min: 0, max: 999 },
  {
    field: 'category',
    required: true,
    enum: ['espresso', 'filter', 'specialty', 'tea', 'pastry', 'seasonal'],
  },
]);

export const validateReservation = validate([
  { field: 'name', required: true, type: 'string', minLength: 2, maxLength: 100 },
  { field: 'email', required: true, type: 'email' },
  { field: 'phone', required: true, type: 'string', minLength: 7, maxLength: 20 },
  { field: 'date', required: true },
  { field: 'time', required: true },
  { field: 'guests', required: true, type: 'number', min: 1, max: 20 },
]);

export const validateContact = validate([
  { field: 'name', required: true, type: 'string', minLength: 2, maxLength: 100 },
  { field: 'email', required: true, type: 'email' },
  { field: 'subject', required: true, type: 'string', minLength: 2, maxLength: 200 },
  { field: 'message', required: true, type: 'string', minLength: 10, maxLength: 2000 },
]);

export default validate;
