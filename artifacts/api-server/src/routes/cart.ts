import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { cartItemsTable, productsTable } from "@workspace/db/schema";
import { eq, and } from "drizzle-orm";

const router: IRouter = Router();

async function getCartWithProducts(sessionId: string) {
  const items = await db
    .select()
    .from(cartItemsTable)
    .where(eq(cartItemsTable.sessionId, sessionId));

  const result = [];
  for (const item of items) {
    const [product] = await db
      .select()
      .from(productsTable)
      .where(eq(productsTable.id, item.productId));
    if (product) {
      result.push({
        ...item,
        product: { ...product, price: parseFloat(product.price), averageRating: 0, reviewCount: 0 },
      });
    }
  }
  return result;
}

router.get("/cart", async (req, res) => {
  try {
    const { sessionId } = req.query as { sessionId: string };
    if (!sessionId) return res.status(400).json({ error: "sessionId required" });
    const cart = await getCartWithProducts(sessionId);
    res.json(cart);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch cart" });
  }
});

router.post("/cart", async (req, res) => {
  try {
    const { sessionId, productId, size, color, quantity } = req.body;
    if (!sessionId || !productId) return res.status(400).json({ error: "Missing required fields" });

    const [existing] = await db
      .select()
      .from(cartItemsTable)
      .where(
        and(
          eq(cartItemsTable.sessionId, sessionId),
          eq(cartItemsTable.productId, productId),
          eq(cartItemsTable.size, size),
          eq(cartItemsTable.color, color)
        )
      );

    let cartItem;
    if (existing) {
      [cartItem] = await db
        .update(cartItemsTable)
        .set({ quantity: existing.quantity + (quantity || 1) })
        .where(eq(cartItemsTable.id, existing.id))
        .returning();
    } else {
      [cartItem] = await db
        .insert(cartItemsTable)
        .values({ sessionId, productId, size, color, quantity: quantity || 1 })
        .returning();
    }

    const [product] = await db
      .select()
      .from(productsTable)
      .where(eq(productsTable.id, productId));

    res.json({
      ...cartItem,
      product: { ...product, price: parseFloat(product.price), averageRating: 0, reviewCount: 0 },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add to cart" });
  }
});

router.put("/cart/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { quantity } = req.body;
    const [updated] = await db
      .update(cartItemsTable)
      .set({ quantity })
      .where(eq(cartItemsTable.id, id))
      .returning();
    if (!updated) return res.status(404).json({ error: "Cart item not found" });

    const [product] = await db
      .select()
      .from(productsTable)
      .where(eq(productsTable.id, updated.productId));

    res.json({
      ...updated,
      product: { ...product, price: parseFloat(product.price), averageRating: 0, reviewCount: 0 },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update cart item" });
  }
});

router.delete("/cart/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await db.delete(cartItemsTable).where(eq(cartItemsTable.id, id));
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to remove cart item" });
  }
});

export default router;
