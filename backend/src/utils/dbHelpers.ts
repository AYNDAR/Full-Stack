import mongoose from 'mongoose';

/**
 * Checks if a given string is a valid MongoDB ObjectId.
 */
export const isValidObjectId = (id: string): boolean =>
  mongoose.Types.ObjectId.isValid(id);

/**
 * Builds a case-insensitive partial match filter for a text field.
 */
export const buildSearchFilter = (
  field: string,
  query?: string
): Record<string, unknown> => {
  if (!query) return {};
  return { [field]: { $regex: query, $options: 'i' } };
};

/**
 * Returns a pagination object (skip + limit) from query params.
 */
export const getPagination = (
  page: string | undefined,
  limit: string | undefined
): { skip: number; limit: number; page: number } => {
  const parsedPage = Math.max(1, parseInt(page || '1', 10));
  const parsedLimit = Math.min(100, Math.max(1, parseInt(limit || '20', 10)));
  return { skip: (parsedPage - 1) * parsedLimit, limit: parsedLimit, page: parsedPage };
};

/**
 * Wraps a Mongoose query with pagination metadata.
 */
export const paginate = async <T>(
  model: mongoose.Model<T>,
  filter: Record<string, unknown>,
  page: number,
  limit: number,
  sort: Record<string, 1 | -1> = { createdAt: -1 }
): Promise<{ data: T[]; total: number; page: number; totalPages: number }> => {
  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    model.find(filter).sort(sort).skip(skip).limit(limit),
    model.countDocuments(filter),
  ]);
  return { data, total, page, totalPages: Math.ceil(total / limit) };
};

/**
 * Strips undefined keys from an update object so Mongoose $set is clean.
 */
export const cleanUpdate = (obj: Record<string, unknown>): Record<string, unknown> =>
  Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined));

/**
 * Formats a Mongoose validation error into a readable message.
 */
export const formatMongooseError = (err: unknown): string => {
  if (err instanceof mongoose.Error.ValidationError) {
    return Object.values(err.errors)
      .map((e) => e.message)
      .join(', ');
  }
  if (err instanceof Error) return err.message;
  return 'An unknown error occurred';
};
