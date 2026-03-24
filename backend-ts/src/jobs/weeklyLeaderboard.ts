import cron from "node-cron";
import { PointsHistory } from "../models/PointsHistory.js";
import { Leaderboard } from "../models/Leaderboard.js";
import { User } from "../models/User.js";
import { appEvents } from "../services/events.js";

function lastWeekRange(): { weekStart: Date; weekEnd: Date } {
  const end = new Date();
  end.setUTCHours(23, 59, 59, 999);
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - 6);
  return { weekStart: start, weekEnd: end };
}

// Every Sunday at 00:00 (server local time).
cron.schedule("0 0 * * 0", async () => {
  const { weekStart, weekEnd } = lastWeekRange();
  const results = await PointsHistory.aggregate([
    { $match: { createdAt: { $gte: weekStart, $lte: weekEnd } } },
    { $group: { _id: "$userId", totalPoints: { $sum: "$pointsEarned" } } },
    { $sort: { totalPoints: -1 } },
    { $limit: 10 }
  ]);

  for (let i = 0; i < results.length; i++) {
    const rank = i + 1;
    const row = results[i];
    await Leaderboard.create({
      weekStart,
      weekEnd,
      userId: row._id,
      totalPoints: row.totalPoints,
      rank
    });
    appEvents.emit("leaderboardTop", { weekStart, userId: String(row._id), rank, totalPoints: row.totalPoints });
    if (rank <= 3) {
      await User.findByIdAndUpdate(row._id, { $inc: { totalPoints: 50 } });
    }
  }
});

