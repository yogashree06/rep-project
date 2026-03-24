import mongoose from "mongoose";
import { User } from "../models/User.js";
import { PointsHistory } from "../models/PointsHistory.js";
import { getLevel } from "../utils/levels.js";
import { appEvents } from "./events.js";

export type ActivityType =
  | "profile_completion"
  | "daily_login"
  | "job_application"
  | "referral_signup"
  | "mock_test_participation"
  | "skill_test_passed";

const activityPointsMap: Record<ActivityType, number> = {
  profile_completion: 50,
  daily_login: 5,
  job_application: 10,
  referral_signup: 100,
  mock_test_participation: 30,
  skill_test_passed: 20
};

export async function addPoints(userId: string, activityType: ActivityType): Promise<{ totalPoints: number; level: string; levelChanged: boolean; points: number; }>{
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const points = activityPointsMap[activityType];
    if (typeof points !== "number") {
      throw new Error("Invalid activity type");
    }

    const user = await User.findById(userId).session(session);
    if (!user) throw new Error("User not found");

    const previousLevel = user.level;
    const newTotal = user.totalPoints + points;
    const newLevel = getLevel(newTotal);

    user.totalPoints = newTotal;
    user.level = newLevel;
    await user.save({ session });

    await PointsHistory.create([{ userId: user._id, activityType, pointsEarned: points }], { session });

    const levelChanged = previousLevel !== newLevel;
    if (levelChanged) {
      appEvents.emit("levelUp", { userId: String(user._id), newLevel, totalPoints: newTotal });
    }

    await session.commitTransaction();
    session.endSession();
    return { totalPoints: newTotal, level: newLevel, levelChanged, points };
  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    throw err;
  }
}

export const RewardCatalog: Record<string, number> = {
  resume_review: 150,
  interview_coaching: 300,
  mock_test_pro: 200
};

export async function redeemReward(userId: string, rewardName: string): Promise<{ remainingPoints: number; rewardName: string; }>{
  const cost = RewardCatalog[rewardName];
  if (typeof cost !== "number") {
    throw new Error("Invalid reward");
  }
  const user = await User.findById(userId);
  if (!user) throw new Error("User not found");
  if (user.totalPoints < cost) throw new Error("Insufficient points");

  user.totalPoints -= cost;
  user.level = getLevel(user.totalPoints);
  await user.save();

  await PointsHistory.create({ userId: user._id, activityType: `redeem:${rewardName}`, pointsEarned: -cost });

  return { remainingPoints: user.totalPoints, rewardName };
}

