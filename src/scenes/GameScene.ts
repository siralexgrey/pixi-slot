import type { DestroyOptions, Ticker } from "pixi.js";
import { Container } from "pixi.js";
import type { GameSceneOptions } from "../interfaces/GameSceneOptions";
import { Reel } from "../components/Reel";
import { Button } from "../components/Button";

const MIN_SPEED = 1;
const MAX_SPEED = 5;

export class GameScene extends Container {
  private _reels: Reel[] = [];
  private _reelSpeed = MAX_SPEED;
  private _spinButton: Button;
  private _stopButton: Button;
  private _isSpinning = false;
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

    this._spinButton = new Button(options.spinButton);
    this._spinButton.pivot.set(
      options.spinButton.width / 2,
      options.spinButton.height / 2,
    );
    this._spinButton.position.set(
      gameSceneWidth / 2,
      options.reel.height + options.spinButton.height / 2 + options.padding,
    );
    this.addChild(this._spinButton);
    this._spinButton.on("pointerdown", this._spin, this);

    this._stopButton = new Button(options.stopButton);
    this._stopButton.pivot.set(
      options.stopButton.width / 2,
      options.stopButton.height / 2,
    );
    this._stopButton.position.set(
      gameSceneWidth / 2 + options.spinButton.width + options.padding,
      options.reel.height + options.stopButton.height / 2 + options.padding,
    );
    this._stopButton.disable();
    this.addChild(this._stopButton);
    this._stopButton.on("pointerdown", this._stop, this);

    document.addEventListener("keydown", this._onKeyDown);
  }

  private _onKeyDown = (e: KeyboardEvent) => {
    console.log(this._reelSpeed);
    if (e.code === "ArrowDown") {
      this._reelSpeed = Math.max(this._reelSpeed - 1, MIN_SPEED);
    }
    if (e.code === "ArrowUp") {
      this._reelSpeed = Math.min(this._reelSpeed + 1, MAX_SPEED);
    }
  };

  private async _spin() {
    if (this._isSpinning) return;
    this._isSpinning = true;
    this._spinButton.disable();
    this._stopButton.enable();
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
    this._spinButton.enable();
    this._stopButton.disable();
    this._isSpinning = false;
  }

  private async _stop() {
    if (!this._isSpinning) return;
    this._stopButton.disable();
    this._reels.forEach((reel) => {
      reel.quickStop();
    });
  }

  update(ticker: Ticker) {
    this._reels.forEach((reel) => {
      reel.update(ticker, this._reelSpeed);
    });
  }

  destroy(options?: DestroyOptions): void {
    super.destroy(options);
    document.removeEventListener("keydown", this._onKeyDown);
  }
}
