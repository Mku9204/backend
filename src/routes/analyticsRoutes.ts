import { Router } from 'express';
import controller from '../controllers/analyticsController';

const router = Router();

router.get('/summary', controller.summary);
router.get('/products-per-category', controller.productsPerCategory);
router.get('/top-reviewed', controller.topReviewedProducts);
router.get('/discount-distribution', controller.discountDistribution);
router.get('/avg-rating-per-category', controller.avgRatingPerCategory);

export default router;
