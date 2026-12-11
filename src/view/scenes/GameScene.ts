import { Container } from "pixi.js";
import type { GameSceneOptions } from "../interfaces/GameSceneOptions";
import { Button } from "../components/Button";
import { ReelSet } from "../components/ReelSet";
import type { GameModel } from "../../model/GameModel";

export class GameScene extends Container {
  private _reelSet: ReelSet;
  private _spinButton: Button;
  private _stopButton: Button;
  private _isSpinning = false;
  constructor(options: GameSceneOptions, model: GameModel) {
    super();

    this._reelSet = new ReelSet(options.reelSet, model);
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
  }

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

  update() {
    this._reelSet.update();
  }
}
