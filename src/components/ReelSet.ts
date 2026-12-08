import type { Ticker } from "pixi.js";
import { Container } from "pixi.js";
import { Reel } from "./Reel";
import type { ReelSetOptions } from "../interfaces/ReelSetOptions";

export class ReelSet extends Container {
  private _reels: Reel[] = [];
  readonly containerWidth: number = 0;
  readonly containerHeight: number = 0;
  constructor(options: ReelSetOptions) {
    super();
    for (let i = 0; i < options.columns; i++) {
      const strip = [];
      for (let j = 0; j < options.reel.stripLength; j++) {
        const id =
          options.reel.symbolsList[
            Math.floor(Math.random() * options.reel.symbolsList.length)
          ];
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

  async spin() {
    const spins = this._reels.map(async (reel, index) => {
      reel.spin();
      await reel.stop(1000 + index * 2000);
      console.log(reel.label);
    });
    const settledSpins = await Promise.allSettled(spins);
    settledSpins.forEach((result, index) => {
      if (result.status === "rejected") {
        console.error(this._reels[index].label, result.reason);
      }
    });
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
