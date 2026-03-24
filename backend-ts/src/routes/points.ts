import { Router, Response } from "express";
import { addPoints } from "../services/pointsService.js";
import { authMiddleware, AuthenticatedRequest } from "../middleware/auth.js";
import { User } from "../models/User.js";
import { PointsHistory } from "../models/PointsHistory.js";
import { nextLevelThreshold } from "../utils/levels.js";

const router = Router();

router.post("/add", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { userId, activityType } = req.body as { userId: string; activityType: string };
    if (!userId || !activityType) {
      return res.status(400).json({ error: "userId and activityType are required" });
    }
    // Only allow adding to self unless an admin system is added later
    if (req.userId && req.userId !== userId) {
      return res.status(403).json({ error: "Cannot add points for another user" });
    }
    const result = await addPoints(userId, activityType as any);
    return res.json({
      userId,
      pointsAdded: result.points,
      totalPoints: result.totalPoints,
      newLevel: result.level,
      levelChanged: result.levelChanged
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to add points";
    return res.status(400).json({ error: message });
  }
});

router.get("/status/:userId", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { userId } = req.params;
    if (req.userId && req.userId !== userId) {
      return res.status(403).json({ error: "Forbidden" });
    }
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });
    const threshold = nextLevelThreshold(user.totalPoints);
    const response = {
      userId: String(user._id),
      totalPoints: user.totalPoints,
      currentLevel: user.level,
      nextLevelAt: threshold,
      message: threshold === null ? "Max level reached. Great job!" : undefined
    };
    return res.json(response);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch status";
    return res.status(400).json({ error: message });
  }
});

router.get("/history/:userId", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { userId } = req.params;
    if (req.userId && req.userId !== userId) {
      return res.status(403).json({ error: "Forbidden" });
    }
    const items = await PointsHistory.find({ userId }).sort({ createdAt: -1 });
    return res.json(items);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to fetch history";
    return res.status(400).json({ error: message });
  }
});

export default router;

