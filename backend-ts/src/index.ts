import "dotenv/config";
import http from "http";
import mongoose from "mongoose";
import app from "./app.js";
import { connectToDatabase } from "./config/db.js";
import "./jobs/weeklyLeaderboard.js";

const port = Number(process.env.PORT || 4000);

async function start(): Promise<void> {
  await connectToDatabase();

  const server = http.createServer(app);
  server.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`Server listening on http://localhost:${port}`);
  });

  const handleShutdown = async (signal: string) => {
    // eslint-disable-next-line no-console
    console.log(`Received ${signal}. Shutting down...`);
    await mongoose.connection.close();
    server.close(() => process.exit(0));
  };

  process.on("SIGINT", () => void handleShutdown("SIGINT"));
  process.on("SIGTERM", () => void handleShutdown("SIGTERM"));
}

void start();

