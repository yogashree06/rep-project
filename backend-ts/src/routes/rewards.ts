import { Router, Response } from "express";
import { redeemReward, RewardCatalog } from "../services/pointsService.js";
import { authMiddleware, AuthenticatedRequest } from "../middleware/auth.js";

const router = Router();

router.get("/catalog", authMiddleware, (_req, res: Response) => {
  return res.json(RewardCatalog);
});

router.post("/redeem", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { userId, rewardName } = req.body as { userId: string; rewardName: string };
    if (!userId || !rewardName) return res.status(400).json({ error: "userId and rewardName are required" });
    if (req.userId && req.userId !== userId) return res.status(403).json({ error: "Forbidden" });
    const result = await redeemReward(userId, rewardName);
    return res.json({ userId, rewardName: result.rewardName, remainingPoints: result.remainingPoints });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to redeem";
    return res.status(400).json({ error: message });
  }
});

export default router;

