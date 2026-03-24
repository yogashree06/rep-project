import express, { Application, Request, Response, NextFunction } from "express";
import morgan from "morgan";
import helmet from "helmet";
import cors from "cors";
import pointsRouter from "./routes/points.js";
import rewardsRouter from "./routes/rewards.js";
import leaderboardRouter from "./routes/leaderboard.js";

const app: Application = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok" });
});

app.use("/points", pointsRouter);
app.use("/rewards", rewardsRouter);
app.use("/leaderboard", leaderboardRouter);

// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof Error) {
    return res.status(500).json({ error: err.message });
  }
  return res.status(500).json({ error: "Unknown server error" });
});

export default app;

