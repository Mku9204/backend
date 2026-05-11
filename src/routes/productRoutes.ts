import { Router } from 'express';
import { query } from 'express-validator';
import controller from '../controllers/productController';
import upload from '../middleware/upload';
import validate from '../middleware/validate';

const router = Router();

const listValidation = [
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  query('minRating').optional().isFloat({ min: 0, max: 5 }),
  query('maxRating').optional().isFloat({ min: 0, max: 5 }),
];

router.get('/', listValidation, validate, controller.list);
router.get('/categories', controller.getCategories);
router.get('/:id', controller.getById);
router.post('/import', upload.single('file'), controller.importFile);

export default router;
