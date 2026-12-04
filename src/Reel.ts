import { Assets, Container, Graphics, Sprite } from "pixi.js";
import type { ReelOptions } from "./interfaces/ReelOptions";

export class Reel extends Container {
  private _options: ReelOptions;

  constructor(options: ReelOptions) {
    super();
    this._options = options;
    this._init();
  }

  private _init() {
    const reel = new Graphics()
      .rect(0, 0, this._options.width, this._options.height)
      .fill(this._options.bgColor);
    this.addChild(reel);
    for (let rowNumber = 0; rowNumber < this._options.rows; rowNumber++) {
      const id =
        this._options.symbolsList[
          Math.floor(Math.random() * this._options.symbolsList.length)
        ];
      const symbol = this._createSymbol(id);
      symbol.position.set(
        this._options.symbolOptions.size / 2,
        rowNumber * this._options.symbolOptions.size +
          this._options.symbolOptions.size / 2,
      );
      this.addChild(symbol);
    }
  }

  private _createSymbol(id: string): Container {
    const symbol = new Container();
    const sprite = new Sprite(Assets.get(id));
    sprite.width =
      this._options.symbolOptions.size -
      this._options.symbolOptions.padding * 2;
    sprite.height =
      this._options.symbolOptions.size -
      this._options.symbolOptions.padding * 2;
    sprite.position.set(this._options.symbolOptions.padding);
    symbol.addChild(sprite);
    symbol.pivot.set(this._options.symbolOptions.size / 2);
    return symbol;
  }
}
