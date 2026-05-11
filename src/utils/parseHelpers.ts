const toFloat = (value: unknown): number | null => {
  if (value === null || value === undefined || value === '') return null;
  const normalized = String(value).replace(/[₹,% ]/g, '');
  const numberValue = parseFloat(normalized);
  return Number.isNaN(numberValue) ? null : numberValue;
};

const toInt = (value: unknown): number | null => {
  if (value === null || value === undefined || value === '') return null;
  const normalized = String(value).replace(/[,]/g, '');
  const numberValue = parseInt(normalized, 10);
  return Number.isNaN(numberValue) ? null : numberValue;
};

const toStr = (value: unknown): string | null =>
  value != null ? String(value).trim() : null;

export interface ProductRow {
  product_id: string | null;
  product_name: string | null;
  category: string | null;
  discounted_price: number | null;
  actual_price: number | null;
  discount_pct: number | null;
  rating: number | null;
  rating_count: number | null;
  about_product: string | null;
  user_name: string | null;
  review_title: string | null;
  review_content: string | null;
}

export const mapRowToProduct = (row: Record<string, unknown>): ProductRow => ({
  product_id: toStr(row.product_id),
  product_name: toStr(row.product_name),
  category: toStr(row.category),
  discounted_price: toFloat(row.discounted_price),
  actual_price: toFloat(row.actual_price),
  discount_pct:
    toFloat(row.discount_percentage) != null
      ? toFloat(row.discount_percentage)! *
        (toFloat(row.discount_percentage)! > 1 ? 1 : 100)
      : null,
  rating: toFloat(row.rating),
  rating_count: toInt(row.rating_count),
  about_product: toStr(row.about_product),
  user_name: toStr(row.user_name),
  review_title: toStr(row.review_title),
  review_content: toStr(row.review_content),
});
