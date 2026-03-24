import { Router, Response } from "express";
import { authMiddleware, AuthenticatedRequest } from "../middleware/auth.js";
import { Leaderboard } from "../models/Leaderboard.js";
import { PointsHistory } from "../models/PointsHistory.js";
import { User } from "../models/User.js";

const router = Router();

function getCurrentWeekRange(): { weekStart: Date; weekEnd: Date } {
  const now = new Date();
  const day = now.getUTCDay(); // 0 is Sunday
  const end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate(), 23, 59, 59, 999));
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - 6); // last 7 days inclusive
  return { weekStart: start, weekEnd: end };
}

router.get("/current", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { weekStart, weekEnd } = getCurrentWeekRange();

    // Prefer snapshot for current week
    const snapshot = await Leaderboard.find({ weekStart: { $gte: weekStart }, weekEnd: { $lte: weekEnd } })
      .sort({ rank: 1 })
      .limit(10)
      .populate({ path: "userId", select: "name" });

    let topUsers: Array<{ rank: number; name: string; points: number }> = [];
    if (snapshot.length > 0) {
      topUsers = snapshot.map(s => ({ rank: s.rank, name: (s as any).userId?.name || "User", points: s.totalPoints }));
    } else {
      // Fallback: compute on-the-fly from history
      const agg = await PointsHistory.aggregate([
        { $match: { createdAt: { $gte: weekStart, $lte: weekEnd } } },
        { $group: { _id: "$userId", totalPoints: { $sum: "$pointsEarned" } } },
        { $sort: { totalPoints: -1 } },
        { $limit: 10 }
      ]);
      const users = await User.find({ _id: { $in: agg.map(a => a._id) } }).select("name");
      const idToName = new Map(users.map(u => [String(u._id), u.name]));
      topUsers = agg.map((a: any, idx: number) => ({ rank: idx + 1, name: idToName.get(String(a._id)) || "User", points: a.totalPoints }));
    }

    let userRank: number | undefined;
    let userPoints: number | undefined;
    if (req.userId) {
      const doc = await Leaderboard.findOne({ userId: req.userId, weekStart: { $gte: weekStart }, weekEnd: { $lte: weekEnd } });
      if (doc) {
        userRank = doc.rank;
        userPoints = doc.totalPoints;
      } else {
        const aggUser = await PointsHistory.aggregate([
          { $match: { createdAt: { $gte: weekStart, $lte: weekEnd } } },
          { $group: { _id: "$userId", totalPoints: { $sum: "$pointsEarned" } } },
          { $sort: { totalPoints: -1 } }
        ]);
        const foundIndex = aggUser.findIndex((x: any) => String(x._id) === String(req.userId));
        if (foundIndex >= 0) {
          userRank = foundIndex + 1;
          userPoints = aggUser[foundIndex].totalPoints;
        }
      }
    }

    const formatter = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" });
    const weekLabel = `${formatter.format(weekStart)}–${formatter.format(weekEnd)}`;
    return res.json({ week: weekLabel, topUsers, userRank, userPoints });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to get leaderboard";
    return res.status(400).json({ error: message });
  }
});

router.get("/user/:id", authMiddleware, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;
    if (req.userId && req.userId !== id) return res.status(403).json({ error: "Forbidden" });
    const { weekStart, weekEnd } = getCurrentWeekRange();
    const doc = await Leaderboard.findOne({ userId: id, weekStart: { $gte: weekStart }, weekEnd: { $lte: weekEnd } });
    if (doc) return res.json({ userId: id, rank: doc.rank, weeklyPoints: doc.totalPoints });

    const agg = await PointsHistory.aggregate([
      { $match: { createdAt: { $gte: weekStart, $lte: weekEnd } } },
      { $group: { _id: "$userId", totalPoints: { $sum: "$pointsEarned" } } },
      { $sort: { totalPoints: -1 } }
    ]);
    const idx = agg.findIndex((x: any) => String(x._id) === String(id));
    if (idx === -1) return res.json({ userId: id, rank: null, weeklyPoints: 0 });
    return res.json({ userId: id, rank: idx + 1, weeklyPoints: agg[idx].totalPoints });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to get user rank";
    return res.status(400).json({ error: message });
  }
});

export default router;

