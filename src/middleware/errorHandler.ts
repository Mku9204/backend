import { Request, Response, NextFunction } from 'express';
import { error } from '../utils/responseHelper';

const errorHandler = (err: any, _req: Request, res: Response, _next: NextFunction) => {
  // eslint-disable-next-line no-console
  console.error('[ErrorHandler]', err);

  if (err.code === '23505') {
    return error(res, 'Duplicate entry – record already exists.', 409);
  }
  if (err.code === '23503') {
    return error(res, 'Foreign key constraint violation.', 409);
  }
  if (err.type === 'entity.too.large') {
    return error(res, 'Payload too large.', 413);
  }

  const statusCode = err.statusCode || err.status || 500;
  const message = err.message || 'Internal server error';
  return error(res, message, statusCode);
};

export default errorHandler;
