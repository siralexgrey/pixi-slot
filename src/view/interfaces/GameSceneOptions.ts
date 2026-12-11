import type { ButtonOptions } from "./ButtonOptions";
import type { ReelSetOptions } from "./ReelSetOptions";

export interface GameSceneOptions {
  padding: number;
  reelSet: ReelSetOptions;
  spinButton: ButtonOptions;
  stopButton: ButtonOptions;
  screen: {
    width: number;
    height: number;
  };
}
