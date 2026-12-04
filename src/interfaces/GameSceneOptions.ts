import type { ReelOptions } from "./ReelOptions";

export interface GameSceneOptions {
  columns: number;
  gap: number;
  reel: ReelOptions;
  screen: {
    width: number;
    height: number;
  };
}
