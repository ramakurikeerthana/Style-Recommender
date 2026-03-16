import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { userProfilesTable } from "@workspace/db/schema";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.get("/profile", async (req, res) => {
  try {
    const { sessionId } = req.query as { sessionId: string };
    if (!sessionId) return res.status(400).json({ error: "sessionId required" });

    const [profile] = await db
      .select()
      .from(userProfilesTable)
      .where(eq(userProfilesTable.sessionId, sessionId));

    if (!profile) return res.status(404).json({ error: "Profile not found" });
    res.json(profile);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch profile" });
  }
});

router.post("/profile", async (req, res) => {
  try {
    const { sessionId, name, email, preferredStyles, preferredColors, gender, size, budget } =
      req.body;
    if (!sessionId) return res.status(400).json({ error: "sessionId required" });

    const [existing] = await db
      .select()
      .from(userProfilesTable)
      .where(eq(userProfilesTable.sessionId, sessionId));

    if (existing) {
      const [updated] = await db
        .update(userProfilesTable)
        .set({ name, email, preferredStyles, preferredColors, gender, size, budget, updatedAt: new Date() })
        .where(eq(userProfilesTable.sessionId, sessionId))
        .returning();
      return res.json(updated);
    }

    const [created] = await db
      .insert(userProfilesTable)
      .values({ sessionId, name, email, preferredStyles, preferredColors, gender, size, budget })
      .returning();
    res.json(created);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save profile" });
  }
});

export default router;
