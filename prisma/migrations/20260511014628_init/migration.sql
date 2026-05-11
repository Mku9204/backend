-- CreateTable
CREATE TABLE "Product" (
    "id" SERIAL NOT NULL,
    "product_id" TEXT NOT NULL,
    "product_name" TEXT,
    "category" TEXT,
    "discounted_price" DOUBLE PRECISION,
    "actual_price" DOUBLE PRECISION,
    "discount_pct" DOUBLE PRECISION,
    "rating" DOUBLE PRECISION,
    "rating_count" INTEGER,
    "about_product" TEXT,
    "user_name" TEXT,
    "review_title" TEXT,
    "review_content" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Product_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Product_product_id_key" ON "Product"("product_id");
