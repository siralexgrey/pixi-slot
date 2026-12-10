import type { Ticker } from "pixi.js";
import { Container } from "pixi.js";
import { Reel } from "./Reel";
import type { ReelSetOptions } from "../interfaces/ReelSetOptions";
import { getReelSetResult } from "../utils/getReelSetResult";
import { getRandomSymbol } from "../utils/getRandomSymbol";

const ANTICIPATION_TRIGGER_REELS = [0, 1];
const ANTICIPATION_REELS = [3, 4];

export class ReelSet extends Container {
  private _reels: Reel[] = [];
  private _options: ReelSetOptions;
  readonly containerWidth: number = 0;
  readonly containerHeight: number = 0;
  constructor(options: ReelSetOptions) {
    super();
    this._options = options;
    for (let i = 0; i < options.columns; i++) {
      const strip = [];
      for (let j = 0; j < options.reel.stripLength; j++) {
        const id = getRandomSymbol(options.reel.symbolsList);
        strip.push(id);
      }
      const reel = new Reel({ ...options.reel, strip });
      reel.label = `reel-${i}`;
      reel.position.set(i * (options.reel.width + options.gap), 0);
      this._reels.push(reel);
      this.addChild(reel);
    }
    this.containerWidth =
      (options.reel.width + options.gap) * options.columns - options.gap;
    this.containerHeight = options.reel.height;
  }

  private _shouldAnticipate(resultReels: string[][]) {
    let shouldAnticipate = false;
    const anticipationTriggerReels = resultReels.filter((_, index) =>
      ANTICIPATION_TRIGGER_REELS.includes(index),
    );
    for (let i = 0; i < this._options.reel.highSymbols.length; i++) {
      const highSymbol = this._options.reel.highSymbols[i];
      shouldAnticipate = anticipationTriggerReels.every((reel) => {
        return reel.includes(highSymbol);
      });
      if (shouldAnticipate) break;
    }
    return shouldAnticipate;
  }

  async spin() {
    const reelSetResult = getReelSetResult(
      this._options.reel.symbolsList,
      this._options.columns,
      this._options.reel.rows,
    );
    console.log("model before", JSON.stringify(reelSetResult));
    const shouldAnticipate = this._shouldAnticipate(reelSetResult);
    const spins = this._reels.map(async (reel, index) => {
      let stopTiming = 1000 + index * 2000;
      if (ANTICIPATION_REELS.includes(index) && shouldAnticipate) {
        stopTiming += 1000;
      }
      reel.setSpinResult(reelSetResult[index]);
      reel.spin();
      await reel.stop(stopTiming);
      console.log(reel.label);
    });
    const settledSpins = await Promise.allSettled(spins);
    settledSpins.forEach((result, index) => {
      if (result.status === "rejected") {
        console.error(this._reels[index].label, result.reason);
      }
    });
    console.log(reelSetResult);
  }

  quickStop() {
    this._reels.forEach((reel) => {
      reel.quickStop();
    });
  }

  update(ticker: Ticker, reelSpeed: number) {
    this._reels.forEach((reel) => {
      reel.update(ticker, reelSpeed);
    });
  }
}
