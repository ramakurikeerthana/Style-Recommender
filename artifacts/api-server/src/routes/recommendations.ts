import { Router, type IRouter } from "express";
import { openai } from "@workspace/integrations-openai-ai-server";
import { db } from "@workspace/db";
import { productsTable } from "@workspace/db/schema";

const router: IRouter = Router();

router.post("/recommendations", async (req, res) => {
  try {
    const { sessionId, occasion, weather, mood, preferences } = req.body;
    const { styles = [], colors = [], gender = "unisex", budget = "medium" } = preferences || {};

    const allProducts = await db.select().from(productsTable).where(undefined);

    const productList = allProducts
      .slice(0, 30)
      .map((p) => `- ${p.name} (${p.category}, ${p.gender}, $${parseFloat(p.price).toFixed(2)}, colors: ${(p.colors as string[]).join(", ")}, tags: ${(p.tags as string[]).join(", ")})`)
      .join("\n");

    const prompt = `You are a personal AI fashion stylist. Based on the following information, recommend a complete outfit and select 3-5 specific products from the available inventory.

User Preferences:
- Occasion: ${occasion}
- Weather: ${weather}
- Mood: ${mood}
- Preferred styles: ${styles.join(", ") || "any"}
- Preferred colors: ${colors.join(", ") || "any"}
- Gender preference: ${gender}
- Budget: ${budget}

Available Products (Name | Category | Gender | Price | Colors | Tags):
${productList}

Please respond in JSON format with:
{
  "outfit": "A brief name for this outfit (e.g., 'Casual Weekend Look')",
  "reasoning": "2-3 sentences explaining why this outfit suits the occasion, weather, and mood",
  "productNames": ["Product Name 1", "Product Name 2", "Product Name 3"],
  "tips": ["Style tip 1", "Style tip 2", "Style tip 3"]
}

Only include product names that exactly match names from the available products list.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-5-mini",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      return res.status(500).json({ error: "No AI response" });
    }

    let parsed: { outfit: string; reasoning: string; productNames: string[]; tips: string[] };
    try {
      parsed = JSON.parse(content);
    } catch {
      return res.status(500).json({ error: "Failed to parse AI response" });
    }

    const recommendedProducts = allProducts
      .filter((p) => parsed.productNames?.includes(p.name))
      .map((p) => ({
        ...p,
        price: parseFloat(p.price),
        averageRating: 0,
        reviewCount: 0,
      }));

    res.json({
      outfit: parsed.outfit || "AI Curated Outfit",
      reasoning: parsed.reasoning || "A perfect outfit for you.",
      products: recommendedProducts,
      tips: parsed.tips || [],
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to get recommendations" });
  }
});

export default router;
