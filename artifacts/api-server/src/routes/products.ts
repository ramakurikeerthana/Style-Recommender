import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { productsTable, reviewsTable } from "@workspace/db/schema";
import { eq, sql, and, gte, lte, or, ilike } from "drizzle-orm";

const router: IRouter = Router();

router.get("/products", async (req, res) => {
  try {
    const { category, gender, minPrice, maxPrice, search } = req.query as Record<string, string>;

    const conditions = [];
    if (category) conditions.push(eq(productsTable.category, category));
    if (gender) conditions.push(eq(productsTable.gender, gender));
    if (minPrice) conditions.push(gte(productsTable.price, minPrice));
    if (maxPrice) conditions.push(lte(productsTable.price, maxPrice));
    if (search) {
      conditions.push(
        or(
          ilike(productsTable.name, `%${search}%`),
          ilike(productsTable.description, `%${search}%`)
        )!
      );
    }

    const products = await db
      .select()
      .from(productsTable)
      .where(conditions.length > 0 ? and(...conditions) : undefined);

    const productIds = products.map((p) => p.id);
    const reviewStats =
      productIds.length > 0
        ? await db
            .select({
              productId: reviewsTable.productId,
              avgRating: sql<number>`avg(${reviewsTable.rating})::float`,
              count: sql<number>`count(*)::int`,
            })
            .from(reviewsTable)
            .where(
              sql`${reviewsTable.productId} = ANY(${sql.raw(`ARRAY[${productIds.join(",")}]`)})`,
            )
            .groupBy(reviewsTable.productId)
        : [];

    const statsMap = new Map(reviewStats.map((r) => [r.productId, r]));

    const result = products.map((p) => {
      const stats = statsMap.get(p.id);
      return {
        ...p,
        price: parseFloat(p.price),
        averageRating: stats ? Math.round(stats.avgRating * 10) / 10 : 0,
        reviewCount: stats ? stats.count : 0,
      };
    });

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

router.get("/products/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [product] = await db.select().from(productsTable).where(eq(productsTable.id, id));
    if (!product) return res.status(404).json({ error: "Product not found" });

    const reviews = await db.select().from(reviewsTable).where(eq(reviewsTable.productId, id));
    const avgRating =
      reviews.length > 0 ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;

    res.json({
      ...product,
      price: parseFloat(product.price),
      averageRating: Math.round(avgRating * 10) / 10,
      reviewCount: reviews.length,
      reviews: reviews.map((r) => ({
        ...r,
        createdAt: r.createdAt?.toISOString() ?? new Date().toISOString(),
      })),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch product" });
  }
});

export default router;
