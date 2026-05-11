import { Request, Response, NextFunction } from 'express';
import analyticsService from '../services/analyticsService';
import { success } from '../utils/responseHelper';

const summary = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await analyticsService.summary();
    return success(res, data);
  } catch (err) {
    return next(err);
  }
};

const productsPerCategory = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await analyticsService.productsPerCategory();
    return success(res, data);
  } catch (err) {
    return next(err);
  }
};

const topReviewedProducts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const limitValue = typeof req.query.limit === 'string' ? req.query.limit : undefined;
    const limit = Number.parseInt(limitValue ?? '10', 10) || 10;
    const data = await analyticsService.topReviewedProducts(limit);
    return success(res, data);
  } catch (err) {
    return next(err);
  }
};

const discountDistribution = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await analyticsService.discountDistribution();
    return success(res, data);
  } catch (err) {
    return next(err);
  }
};

const avgRatingPerCategory = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await analyticsService.avgRatingPerCategory();
    return success(res, data);
  } catch (err) {
    return next(err);
  }
};

export default {
  summary,
  productsPerCategory,
  topReviewedProducts,
  discountDistribution,
  avgRatingPerCategory,
};
