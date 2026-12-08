import type { Ticker } from "pixi.js";
import { Assets, Container, Graphics, Sprite } from "pixi.js";
import type { ReelOptions } from "../interfaces/ReelOptions";
import { wait } from "../utils/wait";
import gsap from "gsap";

export class Reel extends Container {
  private _options: ReelOptions;
  private _symbols: Sprite[] = [];
  private _strip: string[] = [];
  private _rawSymbolSize: number;
  private _reelPosition = 0;
  private _isSpinning = false;
  private _isQuickStop = false;
  private _stopTweens?: gsap.core.Tween[];

  constructor(options: ReelOptions) {
    super();
    this._options = options;
    this._rawSymbolSize =
      this._options.symbolOptions.size -
      this._options.symbolOptions.padding * 2;
    this._strip = this._options.strip;
    this._init();
  }

  private _init() {
    const reel = new Graphics()
      .rect(0, 0, this._options.width, this._options.height)
      .fill(this._options.bgColor);
    const mask = new Graphics()
      .rect(0, 0, this._options.width, this._options.height)
      .fill(this._options.bgColor);
    this.addChild(mask);
    this.mask = mask;
    this.addChild(reel);
    for (let rowNumber = 0; rowNumber <= this._options.rows; rowNumber++) {
      const symbol = this._createSymbol(this._strip[rowNumber]);
      symbol.position.set(
        this._options.symbolOptions.size / 2,
        rowNumber * this._options.symbolOptions.size +
          this._options.symbolOptions.size / 2,
      );
      this._symbols.push(symbol);
      this.addChild(symbol);
    }
  }

  private _createSymbol(id: string): Sprite {
    const symbol = new Sprite(Assets.get(id));
    symbol.width = this._rawSymbolSize;
    symbol.height = this._rawSymbolSize;
    symbol.anchor.set(0.5);
    return symbol;
  }

  spin() {
    this._isSpinning = true;
    this._isQuickStop = false;
    this._stopTweens = [];
  }

  async stop(delay: number): Promise<void> {
    const size = this._options.symbolOptions.size;
    const delayTween = gsap.delayedCall(delay / 1000, () => {});
    this._stopTweens?.push(delayTween);
    await delayTween;
    this._isSpinning = false;
    const animations = this._symbols.map((symbol) => {
      const row = Math.ceil((symbol.position.y - size / 2) / size);
      const tween = gsap.to(symbol, {
        y: size / 2 + row * size,
        duration: this._isQuickStop ? 0.3 : 0.5,
        ease: "back.out",
      });
      this._stopTweens?.push(tween);
      return tween.then();
    });
    await Promise.all(animations);
  }

  quickStop() {
    this._isQuickStop = true;
    this._stopTweens?.forEach((tween) => {
      tween.progress(1);
    });
  }

  update(ticker: Ticker, speed: number = 5) {
    if (!this._isSpinning) return;
    this._symbols.forEach((symbol) => {
      symbol.position.y += speed * ticker.deltaTime;
      if (symbol.position.y - this._rawSymbolSize / 2 >= this._options.height) {
        symbol.position.y -=
          this._symbols.length * this._options.symbolOptions.size;
        this._reelPosition =
          (this._reelPosition - 1 + this._strip.length) % this._strip.length;
        symbol.texture = Assets.get(this._strip[this._reelPosition]);
      }
    });
  }
}
