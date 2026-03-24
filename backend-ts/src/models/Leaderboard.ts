import mongoose, { Document, Schema } from "mongoose";

export interface ILeaderboard extends Document {
  weekStart: Date;
  weekEnd: Date;
  userId: mongoose.Types.ObjectId;
  totalPoints: number;
  rank: number;
}

const LeaderboardSchema = new Schema<ILeaderboard>({
  weekStart: { type: Date, required: true },
  weekEnd: { type: Date, required: true },
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  totalPoints: { type: Number, required: true },
  rank: { type: Number, required: true }
}, { timestamps: true });

LeaderboardSchema.index({ weekStart: 1, userId: 1 }, { unique: true });

export const Leaderboard = mongoose.model<ILeaderboard>(
  "Leaderboard",
  LeaderboardSchema
);

