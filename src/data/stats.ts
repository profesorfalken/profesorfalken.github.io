import statsData from "./stats.json";

export interface ProjectStats {
  version: string;
  stars: number;
  releaseDate: string;
}

const stats = statsData.projects as Record<string, ProjectStats>;

export function getProjectStats(id: string): ProjectStats {
  const value = stats[id];
  if (!value?.version || typeof value.stars !== "number" || !value.releaseDate) {
    throw new Error(
      `Missing stats for "${id}". Add it to src/data/stats.json and scripts/sync-projects.mjs.`,
    );
  }
  return value;
}

export const projectStats = stats;
