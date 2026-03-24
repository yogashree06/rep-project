import mongoose, { Document, Schema } from "mongoose";

export interface IPointsHistory extends Document {
  userId: mongoose.Types.ObjectId;
  activityType: string;
  pointsEarned: number;
  createdAt: Date;
}

const PointsHistorySchema = new Schema<IPointsHistory>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  activityType: { type: String, required: true },
  pointsEarned: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

export const PointsHistory = mongoose.model<IPointsHistory>(
  "PointsHistory",
  PointsHistorySchema
);

