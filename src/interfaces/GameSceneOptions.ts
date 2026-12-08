import type { ButtonOptions } from "./ButtonOptions";
import type { ReelOptions } from "./ReelOptions";

export interface GameSceneOptions {
  columns: number;
  gap: number;
  padding: number;
  reel: Omit<ReelOptions, "strip">;
  spinButton: ButtonOptions;
  stopButton: ButtonOptions;
  screen: {
    width: number;
    height: number;
  };
}
