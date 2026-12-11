import { Container } from "pixi.js";
import { Reel } from "./Reel";
import type { ReelSetOptions } from "../interfaces/ReelSetOptions";
import type { SymbolId } from "../../model/types/SymbolId";
import { evaluateSpin } from "../../model/evaluateSpin";
import { isWin } from "../../model/types/SpinEvaluation";
import {
  ANTICIPATION_REELS,
  ANTICIPATION_TRIGGER_REELS,
} from "../../config/game";
import type { GameModel } from "../../model/GameModel";

export class ReelSet extends Container {
  private _reels: Reel[] = [];
  private _options: ReelSetOptions;
  private _model: GameModel;
  readonly containerWidth: number = 0;
  readonly containerHeight: number = 0;
  constructor(options: ReelSetOptions, model: GameModel) {
    super();
    this._options = options;
    this._model = model;
    for (let i = 0; i < options.columns; i++) {
      const reel = new Reel({ ...options.reel, strip: this._model.strips[i] });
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
    const { stops, grid } = this._model.spin();
    console.log("model before", JSON.stringify(grid));
    const shouldAnticipate = this._shouldAnticipate(grid);
    const spins = this._reels.map(async (reel, index) => {
      let stopTiming = 1000 + index * 2000;
      if (ANTICIPATION_REELS.includes(index) && shouldAnticipate) {
        stopTiming += 1000;
      }
      reel.setSpinResult(stops[index]);
      reel.spin();
      await reel.stop(stopTiming);
    });
    const settledSpins = await Promise.allSettled(spins);
    settledSpins.forEach((result, index) => {
      if (result.status === "rejected") {
        console.error(this._reels[index].label, result.reason);
      }
    });
    console.log(grid);
    const result = evaluateSpin(grid);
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

  update() {
    this._reels.forEach((reel) => {
      reel.update();
    });
  }
}
