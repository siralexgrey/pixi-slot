import type { FillInput } from "pixi.js";
import { Container, Graphics } from "pixi.js";

interface LoadingScreenOptions {
  width: number;
  height: number;
  bgColor: FillInput;
  fgColor: FillInput;
  screenWidth: number;
  screenHeight: number;
}

export class LoadingScene extends Container {
  private barFill: Graphics;

  constructor(options: LoadingScreenOptions) {
    super();
    const barBg = new Graphics()
      .rect(0, 0, options.width, options.height)
      .fill(options.bgColor);
    this.barFill = new Graphics()
      .rect(0, 0, options.width, options.height)
      .fill(options.fgColor);
    this.barFill.scale.x = 0;
    this.addChild(barBg);
    this.addChild(this.barFill);
    this.pivot.set(options.width / 2, options.height / 2);
    this.position.set(options.screenWidth / 2, options.screenHeight / 2);
  }

  onProgress(progress: number) {
    this.barFill.scale.x = progress;
  }
}
