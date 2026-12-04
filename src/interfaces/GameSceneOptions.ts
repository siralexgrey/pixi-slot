import type { ReelOptions } from "./ReelOptions";

export interface GameSceneOptions {
  columns: number;
  gap: number;
  reel: Omit<ReelOptions, "strip">;
  screen: {
    width: number;
    height: number;
  };
}
