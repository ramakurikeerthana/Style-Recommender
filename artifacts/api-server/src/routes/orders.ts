import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { ordersTable, cartItemsTable, productsTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.post("/orders", async (req, res) => {
  try {
    const { sessionId, name, email, address, city, country, zipCode } = req.body;
    if (!sessionId) return res.status(400).json({ error: "sessionId required" });

    const cartItems = await db
      .select()
      .from(cartItemsTable)
      .where(eq(cartItemsTable.sessionId, sessionId));

    if (cartItems.length === 0) return res.status(400).json({ error: "Cart is empty" });

    let total = 0;
    const itemsWithProducts = [];
    for (const item of cartItems) {
      const [product] = await db.select().from(productsTable).where(eq(productsTable.id, item.productId));
      if (product) {
        total += parseFloat(product.price) * item.quantity;
        itemsWithProducts.push({
          ...item,
          product: { ...product, price: parseFloat(product.price), averageRating: 0, reviewCount: 0 },
        });
      }
    }

    const [order] = await db
      .insert(ordersTable)
      .values({
        sessionId,
        name,
        email,
        address,
        city,
        country,
        zipCode,
        total: total.toFixed(2),
        status: "confirmed",
      })
      .returning();

    await db.delete(cartItemsTable).where(eq(cartItemsTable.sessionId, sessionId));

    res.status(201).json({
      ...order,
      total: parseFloat(order.total),
      createdAt: order.createdAt?.toISOString() ?? new Date().toISOString(),
      items: itemsWithProducts,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create order" });
  }
});

export default router;
