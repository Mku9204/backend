import prisma from '../db/prismaClient';
import { ProductRow } from '../utils/parseHelpers';

interface ProductFilterOptions {
  page?: number;
  limit?: number;
  category?: string;
  minRating?: number;
  maxRating?: number;
  search?: string;
}

class ProductService {
  async findAll({ page = 1, limit = 20, category, minRating, maxRating, search }: ProductFilterOptions) {
    const offset = (page - 1) * limit;
    const where: any = {};

    if (category) {
      where.category = { contains: category, mode: 'insensitive' };
    }
    if (minRating != null || maxRating != null) {
      where.rating = {};
      if (minRating != null) where.rating.gte = minRating;
      if (maxRating != null) where.rating.lte = maxRating;
    }
    if (search) {
      where.OR = [
        { product_name: { contains: search, mode: 'insensitive' } },
        { review_title: { contains: search, mode: 'insensitive' } },
      ];
    }

    const total = await prisma.product.count({ where });
    const data = await prisma.product.findMany({
      where,
      orderBy: [{ rating_count: 'desc' }],
      skip: offset,
      take: limit,
    });

    return { data, total, page, limit };
  }

  async findById(id: number) {
    return prisma.product.findUnique({ where: { id } });
  }

  async create(product: ProductRow) {
    const data = this.formatProductForDb(product);
    return prisma.product.create({ data });
  }

  async upsertMany(products: ProductRow[]) {
    if (!products.length) return 0;

    let inserted = 0;
    for (const product of products) {
      const data = this.formatProductForDb(product);
      await prisma.product.upsert({
        where: { product_id: product.product_id ?? '' },
        create: data,
        update: {
          product_name: data.product_name,
          category: data.category,
          discounted_price: data.discounted_price,
          actual_price: data.actual_price,
          discount_pct: data.discount_pct,
          rating: data.rating,
          rating_count: data.rating_count,
          about_product: data.about_product,
          user_name: data.user_name,
          review_title: data.review_title,
          review_content: data.review_content,
        },
      });
      inserted += 1;
    }

    return inserted;
  }

  private formatProductForDb(product: ProductRow) {
    return {
      product_id: product.product_id ?? '',
      product_name: product.product_name ?? '',
      category: product.category ?? '',
      discounted_price: product.discounted_price ?? 0,
      actual_price: product.actual_price ?? 0,
      discount_pct: product.discount_pct ?? 0,
      rating: product.rating ?? 0,
      rating_count: product.rating_count ?? 0,
      about_product: product.about_product ?? '',
      user_name: product.user_name ?? '',
      review_title: product.review_title ?? '',
      review_content: product.review_content ?? '',
    };
  }

  async getCategories() {
    const categories = await prisma.product.findMany({
      distinct: ['category'],
      where: { category: { not: null } },
      select: { category: true },
    });

    return Array.from(
      new Set(
        categories
          .map((item) => item.category?.split('|')[0]?.trim())
          .filter((c): c is string => !!c),
      ),
    ).sort((a, b) => (a ? a.localeCompare(b ?? '') : 0));
  }
}

export default new ProductService();
