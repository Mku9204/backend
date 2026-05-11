import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import { badRequest } from '../utils/responseHelper';

const validate = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const firstError = errors.array()[0];
    if (!firstError) {
      return badRequest(res, 'Invalid request payload');
    }
    return badRequest(res, firstError.msg);
  }
  return next();
};

export default validate;
