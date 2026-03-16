import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { reviewsTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.get("/reviews", async (req, res) => {
  try {
    const productId = parseInt(req.query.productId as string);
    if (isNaN(productId)) return res.status(400).json({ error: "productId required" });

    const reviews = await db
      .select()
      .from(reviewsTable)
      .where(eq(reviewsTable.productId, productId));

    res.json(
      reviews.map((r) => ({
        ...r,
        createdAt: r.createdAt?.toISOString() ?? new Date().toISOString(),
      }))
    );
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch reviews" });
  }
});

router.post("/reviews", async (req, res) => {
  try {
    const { productId, sessionId, reviewerName, rating, comment } = req.body;
    if (!productId || !sessionId || !reviewerName || !rating || !comment) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const [review] = await db
      .insert(reviewsTable)
      .values({ productId, sessionId, reviewerName, rating, comment })
      .returning();

    res.status(201).json({
      ...review,
      createdAt: review.createdAt?.toISOString() ?? new Date().toISOString(),
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create review" });
  }
});

export default router;
