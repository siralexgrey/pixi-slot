import { Container, Graphics, Text } from "pixi.js";
import type { SpinButtonOptions } from "./interfaces/SpinButtonOptions";

export class SpinButton extends Container {
  private _bg: Graphics;
  private _text: Text;
  constructor(options: SpinButtonOptions) {
    super();
    this._bg = new Graphics()
      .roundRect(0, 0, options.width, options.height, options.round)
      .fill(options.bgColor);
    this._text = new Text({
      text: options.text,
      style: {
        fontFamily: options.fontFamily,
        fontSize: options.fontSize,
        fill: options.fgColor,
        align: options.textAlign,
      },
      anchor: 0.5,
    });
    this._text.position.set(options.width / 2, options.height / 2);
    this.addChild(this._bg);
    this.addChild(this._text);

    this.eventMode = "static";
    this.cursor = "pointer";
  }

  enable() {
    this.cursor = "pointer";
    this._bg.alpha = 1;
    this._text.alpha = 1;
  }

  disable() {
    this.cursor = "not-allowed";
    this._bg.alpha = 0.4;
    this._text.alpha = 0.4;
  }
}
