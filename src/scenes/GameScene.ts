import type { Ticker } from "pixi.js";
import { Container } from "pixi.js";
import type { GameSceneOptions } from "../interfaces/GameSceneOptions";
import { Reel } from "../Reel";

export class GameScene extends Container {
  constructor(options: GameSceneOptions) {
    super();
    const gameSceneWidth =
      (options.reel.width + options.gap) * options.columns - options.gap;
    this.pivot.set(gameSceneWidth / 2, options.reel.height / 2);
    this.position.set(options.screen.width / 2, options.screen.height / 2);

    for (let i = 0; i < options.columns; i++) {
      const reel = new Reel(options.reel);
      reel.label = `reel-${i}`;
      reel.position.set(i * (options.reel.width + options.gap), 0);
      this.addChild(reel);
    }
  }

  update(ticker: Ticker) {}
}
