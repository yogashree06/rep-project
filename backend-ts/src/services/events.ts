import { EventEmitter } from "events";

export const appEvents = new EventEmitter();

export type LevelUpPayload = {
  userId: string;
  newLevel: "Bronze" | "Silver" | "Gold" | "Platinum";
  totalPoints: number;
};

export type LeaderboardTopPayload = {
  weekStart: Date;
  userId: string;
  rank: number;
  totalPoints: number;
};

// Example listeners (can be replaced by email/SSE/WebSocket integrations)
appEvents.on("levelUp", (payload: LevelUpPayload) => {
  // eslint-disable-next-line no-console
  console.log(`Level Up: user ${payload.userId} -> ${payload.newLevel} (${payload.totalPoints})`);
});

appEvents.on("leaderboardTop", (payload: LeaderboardTopPayload) => {
  // eslint-disable-next-line no-console
  console.log(`Leaderboard Top: user ${payload.userId} rank ${payload.rank} with ${payload.totalPoints}`);
});

