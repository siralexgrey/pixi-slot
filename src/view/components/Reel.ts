import { Assets, Container, Graphics, Sprite } from "pixi.js";
import type { ReelOptions } from "../interfaces/ReelOptions";
import gsap from "gsap";
import type { SymbolId } from "../../model/types/SymbolId";
import { mod } from "../../model/utils/mod";

export class Reel extends Container {
  private _options: ReelOptions;
  private _symbols: Sprite[] = [];
  private _strip: readonly SymbolId[] = [];
  private _rawSymbolSize: number;
  private _reelPosition = 0;
  private _spinTween: gsap.core.Tween | null = null;
  private _delayTween: gsap.core.Tween | null = null;
  private _stopTween: gsap.core.Tween | null = null;
  private _spinResult: number = 0;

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
    this._render();
  }

  private _createSymbol(id: SymbolId): Sprite {
    const symbol = new Sprite(Assets.get(id));
    symbol.width = this._rawSymbolSize;
    symbol.height = this._rawSymbolSize;
    symbol.anchor.set(0.5);
    return symbol;
  }

  private _render() {
    const size = this._options.symbolOptions.size;
    this._symbols.forEach((symbol, index) => {
      symbol.position.y =
        size / 2 + index * size - mod(this._reelPosition, 1) * size;
      symbol.texture = Assets.get(
        this._strip[
          mod(Math.floor(this._reelPosition + index), this._strip.length)
        ],
      );
    });
  }

  spin() {
    this._spinTween = gsap.to(this, {
      repeat: -1,
      ease: "none",
      duration: 1,
      _reelPosition: this._reelPosition - this._strip.length,
    });
  }

  async stop(delay: number): Promise<void> {
    this._delayTween = gsap.delayedCall(delay / 1000, () => {});
    await this._delayTween;
    this._spinTween?.kill();
    const resultPosition: number =
      this._reelPosition -
      (2 * this._strip.length + (this._reelPosition - this._spinResult));
    this._stopTween = gsap.to(this, {
      _reelPosition: resultPosition,
      duration: 2,
      ease: "back.out",
    });
    await this._stopTween;
  }

  quickStop() {
    this._spinTween?.kill();
    this._delayTween?.progress(1);
    this._stopTween?.timeScale(2);
  }

  setSpinResult(stop: number) {
    this._spinResult = stop;
  }

  update() {
    this._render();
  }
}
