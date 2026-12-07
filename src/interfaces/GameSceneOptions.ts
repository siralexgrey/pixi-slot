import type { ReelOptions } from "./ReelOptions";
import type { SpinButtonOptions } from "./SpinButtonOptions";

export interface GameSceneOptions {
  columns: number;
  gap: number;
  padding: number;
  reel: Omit<ReelOptions, "strip">;
  spinButton: SpinButtonOptions;
  screen: {
    width: number;
    height: number;
  };
}
