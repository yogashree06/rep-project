export type Level = "Bronze" | "Silver" | "Gold" | "Platinum";

export function getLevel(points: number): Level {
  if (points >= 1000) return "Platinum";
  if (points >= 500) return "Gold";
  if (points >= 200) return "Silver";
  return "Bronze";
}

export function nextLevelThreshold(points: number): number | null {
  if (points < 200) return 200;
  if (points < 500) return 500;
  if (points < 1000) return 1000;
  return null; // already max level
}

