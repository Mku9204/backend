import prisma from '../db/prismaClient';

interface ProductSummary {
  product_name: string;
  rating_count: number;
  rating: number | null;
}

interface CategoryCount {
  category: string;
  count: number;
}

interface DiscountBucket {
  bucket: string;
  count: number;
}

interface AvgRatingCategory {
  category: string;
  avg_rating: number;
  product_count: number;
}

interface SummaryResult {
  total_products: number;
  avg_rating: number | null;
  avg_discount_pct: number | null;
  total_reviews: number;
  total_categories: number;
}

class AnalyticsService {
  async productsPerCategory(): Promise<CategoryCount[]> {
    return prisma.$queryRaw<CategoryCount[]>`
      SELECT
        SPLIT_PART(category, '|', 1) AS category,
        COUNT(*)::int AS count
      FROM "Product"
      WHERE category IS NOT NULL
      GROUP BY 1
      ORDER BY count DESC
      LIMIT 15
    `;
  }

  async topReviewedProducts(limit = 10): Promise<ProductSummary[]> {
    const results = await prisma.product.findMany({
      where: { rating_count: { not: null } },
      orderBy: [{ rating_count: 'desc' }],
      select: { product_name: true, rating_count: true, rating: true },
      take: limit,
    });

    return results.map((r) => ({
      product_name: r.product_name ?? '',
      rating_count: r.rating_count ?? 0,
      rating: r.rating,
    }));
  }

  async discountDistribution(): Promise<DiscountBucket[]> {
    return prisma.$queryRaw<DiscountBucket[]>`
      SELECT
        CASE
          WHEN discount_pct < 10  THEN '0-10%'
          WHEN discount_pct < 20  THEN '10-20%'
          WHEN discount_pct < 30  THEN '20-30%'
          WHEN discount_pct < 40  THEN '30-40%'
          WHEN discount_pct < 50  THEN '40-50%'
          WHEN discount_pct < 60  THEN '50-60%'
          WHEN discount_pct < 70  THEN '60-70%'
          WHEN discount_pct < 80  THEN '70-80%'
          WHEN discount_pct < 90  THEN '80-90%'
          ELSE                         '90-100%'
        END AS bucket,
        COUNT(*)::int AS count
      FROM "Product"
      WHERE discount_pct IS NOT NULL
      GROUP BY 1
      ORDER BY MIN(discount_pct)
    `;
  }

  async avgRatingPerCategory(): Promise<AvgRatingCategory[]> {
    return prisma.$queryRaw<AvgRatingCategory[]>`
      SELECT
        SPLIT_PART(category, '|', 1) AS category,
        ROUND(AVG(rating)::NUMERIC, 2) AS avg_rating,
        COUNT(*)::int AS product_count
      FROM "Product"
      WHERE category IS NOT NULL AND rating IS NOT NULL
      GROUP BY 1
      ORDER BY avg_rating DESC
      LIMIT 15
    `;
  }

  async summary(): Promise<SummaryResult> {
    const [summary] = await prisma.$queryRaw<SummaryResult[]>`
      SELECT
        COUNT(*)::int                                     AS total_products,
        ROUND(AVG(rating)::NUMERIC, 2)                    AS avg_rating,
        ROUND(AVG(discount_pct)::NUMERIC, 2)              AS avg_discount_pct,
        COALESCE(SUM(rating_count), 0)::int               AS total_reviews,
        COUNT(DISTINCT SPLIT_PART(category,'|',1))::int   AS total_categories
      FROM "Product"
    `;
    return (
      summary ?? {
        total_products: 0,
        avg_rating: null,
        avg_discount_pct: null,
        total_reviews: 0,
        total_categories: 0,
      }
    );
  }
}

export default new AnalyticsService();
