import mongoose from "mongoose";

export async function connectToDatabase(): Promise<void> {
  const mongoUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/freshersworld";
  await mongoose.connect(mongoUri, {
    autoCreate: true,
    autoIndex: true
  });
}

