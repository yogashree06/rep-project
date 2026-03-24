import mongoose, { Document, Schema } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  totalPoints: number;
  level: "Bronze" | "Silver" | "Gold" | "Platinum";
  lastLogin?: Date;
}

const UserSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  totalPoints: { type: Number, default: 0 },
  level: { type: String, enum: ["Bronze", "Silver", "Gold", "Platinum"], default: "Bronze" },
  lastLogin: { type: Date }
}, { timestamps: true });

export const User = mongoose.model<IUser>("User", UserSchema);

