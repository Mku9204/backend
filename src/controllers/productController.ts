import { Request, Response, NextFunction } from 'express';
import productService from '../services/productService';
import importService from '../services/importService';
import { success, created, notFound, badRequest } from '../utils/responseHelper';

const list = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { page, limit, category, minRating, maxRating, search } = req.query;
    const pageValue = typeof page === 'string' ? page : undefined;
    const limitValue = typeof limit === 'string' ? limit : undefined;
    const categoryValue = typeof category === 'string' ? category : undefined;
    const minRatingValue = typeof minRating === 'string' ? minRating : undefined;
    const maxRatingValue = typeof maxRating === 'string' ? maxRating : undefined;
    const searchValue = typeof search === 'string' ? search : undefined;

    const result = await productService.findAll({
      page: Number.parseInt(pageValue ?? '1', 10) || 1,
      limit: Number.parseInt(limitValue ?? '20', 10) || 20,
      ...(categoryValue ? { category: categoryValue } : {}),
      ...(minRatingValue ? { minRating: Number.parseFloat(minRatingValue) } : {}),
      ...(maxRatingValue ? { maxRating: Number.parseFloat(maxRatingValue) } : {}),
      ...(searchValue ? { search: searchValue } : {}),
    });

    return success(res, result.data, 200, {
      pagination: {
        total: result.total,
        page: result.page,
        limit: result.limit,
        totalPages: Math.ceil(result.total / result.limit),
      },
    });
  } catch (err) {
    return next(err);
  }
};

const getById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const product = await productService.findById(Number(req.params.id));
    if (!product) return notFound(res, 'Product not found');
    return success(res, product);
  } catch (err) {
    return next(err);
  }
};

const getCategories = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const categories = await productService.getCategories();
    return success(res, categories);
  } catch (err) {
    return next(err);
  }
};

const importFile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    if (!req.file) return badRequest(res, 'No file uploaded');

    const products = importService.parseBuffer(req.file.buffer);
    if (!products.length) return badRequest(res, 'No valid rows found in file');

    const count = await productService.upsertMany(products);
    return created(res, { imported: count, total: products.length });
  } catch (err) {
    return next(err);
  }
};

export default { list, getById, getCategories, importFile };
