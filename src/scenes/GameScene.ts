import type { Ticker } from "pixi.js";
import { Container } from "pixi.js";
import type { GameSceneOptions } from "../interfaces/GameSceneOptions";
import { Reel } from "../Reel";

export class GameScene extends Container {
  private _reels: Reel[] = [];
  constructor(options: GameSceneOptions) {
    super();
    const gameSceneWidth =
      (options.reel.width + options.gap) * options.columns - options.gap;
    this.pivot.set(gameSceneWidth / 2, options.reel.height / 2);
    this.position.set(options.screen.width / 2, options.screen.height / 2);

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
  }

  update(ticker: Ticker) {
    this._reels.forEach((reel) => {
      reel.update(ticker);
    });
  }
}
