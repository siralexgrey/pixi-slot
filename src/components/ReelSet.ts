import type { Ticker } from "pixi.js";
import { Container } from "pixi.js";
import { Reel } from "./Reel";
import type { ReelSetOptions } from "../interfaces/ReelSetOptions";
import { getReelSetResult } from "../utils/getReelSetResult";
import { getRandomSymbol } from "../utils/getRandomSymbol";
import type { SymbolId } from "../types/SymbolId";
import { evaluateSpin } from "../utils/evaluateSpin";
import { isWin } from "../types/SpinResult";
import { getGrid } from "../utils/getGrid";

const ANTICIPATION_TRIGGER_REELS = [0, 1];
const ANTICIPATION_REELS = [3, 4];

export class ReelSet extends Container {
  private _reels: Reel[] = [];
  private _strips: SymbolId[][] = [];
  private _options: ReelSetOptions;
  readonly containerWidth: number = 0;
  readonly containerHeight: number = 0;
  constructor(options: ReelSetOptions) {
    super();
    this._options = options;
    for (let i = 0; i < options.columns; i++) {
      const strip: SymbolId[] = [];
      for (let j = 0; j < options.reel.stripLength; j++) {
        const id = getRandomSymbol(options.reel.symbolsList);
        strip.push(id);
      }
      this._strips.push(strip);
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

  private _shouldAnticipate(resultReels: SymbolId[][]) {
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
    const stops = this._strips.map((strip) =>
      Math.floor(Math.random() * strip.length),
    );
    const reelSetResult = getGrid(this._strips, stops, this._options.reel.rows);
    console.log(this._strips);
    console.log(stops);
    // const reelSetResult = getReelSetResult(
    //   this._options.reel.symbolsList,
    //   this._options.columns,
    //   this._options.reel.rows,
    // );
    console.log("model before", JSON.stringify(reelSetResult));
    const shouldAnticipate = this._shouldAnticipate(reelSetResult);
    const spins = this._reels.map(async (reel, index) => {
      let stopTiming = 1000 + index * 2000;
      if (ANTICIPATION_REELS.includes(index) && shouldAnticipate) {
        stopTiming += 1000;
      }
      reel.setSpinResult(stops[index]);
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
    const result = evaluateSpin(reelSetResult);
    if (isWin(result)) {
      console.log(result.symbol, result.payout);
    } else {
      console.log(result, "no win");
    }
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
