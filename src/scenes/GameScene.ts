import type { DestroyOptions, Ticker } from "pixi.js";
import { Container } from "pixi.js";
import type { GameSceneOptions } from "../interfaces/GameSceneOptions";
import { Button } from "../components/Button";
import { ReelSet } from "../components/ReelSet";

const MIN_SPEED = 1;
const MAX_SPEED = 5;

export class GameScene extends Container {
  private _reelSet: ReelSet;
  private _reelSpeed = MAX_SPEED;
  private _spinButton: Button;
  private _stopButton: Button;
  private _isSpinning = false;
  constructor(options: GameSceneOptions) {
    super();

    this._reelSet = new ReelSet(options.reelSet);
    this.addChild(this._reelSet);

    const gameSceneWidth = this._reelSet.containerWidth;
    const gameSceneHeight =
      this._reelSet.containerHeight +
      options.padding +
      options.spinButton.height;

    this._spinButton = new Button(options.spinButton);
    this._spinButton.pivot.set(
      options.spinButton.width / 2,
      options.spinButton.height / 2,
    );
    this._spinButton.position.set(
      this._reelSet.containerWidth / 2,
      this._reelSet.containerHeight +
        options.spinButton.height / 2 +
        options.padding,
    );
    this.addChild(this._spinButton);
    this._spinButton.on("pointerdown", this._spin, this);

    this._stopButton = new Button(options.stopButton);
    this._stopButton.pivot.set(
      options.stopButton.width / 2,
      options.stopButton.height / 2,
    );
    this._stopButton.position.set(
      this._reelSet.containerWidth / 2 +
        options.spinButton.width +
        options.padding,
      this._reelSet.containerHeight +
        options.stopButton.height / 2 +
        options.padding,
    );
    this._stopButton.disable();
    this.addChild(this._stopButton);
    this._stopButton.on("pointerdown", this._quickStop, this);

    this.pivot.set(gameSceneWidth / 2, gameSceneHeight / 2);
    this.position.set(options.screen.width / 2, options.screen.height / 2);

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
    await this._reelSet.spin();
    this._spinButton.enable();
    this._stopButton.disable();
    this._isSpinning = false;
  }

  private _quickStop() {
    if (!this._isSpinning) return;
    this._stopButton.disable();
    this._reelSet.quickStop();
  }

  update(ticker: Ticker) {
    this._reelSet.update(ticker, this._reelSpeed);
  }

  destroy(options?: DestroyOptions): void {
    super.destroy(options);
    document.removeEventListener("keydown", this._onKeyDown);
  }
}
