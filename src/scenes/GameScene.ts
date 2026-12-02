import type { Ticker } from "pixi.js";
import { Assets, Container, Graphics, Sprite } from "pixi.js";

interface GameSceneOptions {
  reel: {
    width: number;
    height: number;
    columns: number;
    rows: number;
    gap: number;
  };
  screen: {
    width: number;
    height: number;
  };
  symbol: SymbolOptions;
  symbolsList: string[];
}

interface SymbolOptions {
  size: number;
  padding: number;
}

export class GameScene extends Container {
  private _symbolOptions: SymbolOptions;
  private _rotatingSymbol: Container | undefined;

  constructor(options: GameSceneOptions) {
    super();
    this._symbolOptions = options.symbol;
    const gameSceneWidth =
      (options.reel.width + options.reel.gap) * options.reel.columns -
      options.reel.gap;
    this.pivot.set(gameSceneWidth / 2, options.reel.height / 2);
    this.position.set(options.screen.width / 2, options.screen.height / 2);

    for (let i = 0; i < options.reel.columns; i++) {
      const reelContainer = new Container();
      reelContainer.label = `reel-${i}`;
      reelContainer.position.set(
        i * (options.reel.width + options.reel.gap),
        0,
      );
      const reel = new Graphics()
        .rect(0, 0, options.reel.width, options.reel.height)
        .fill(0x000);
      reelContainer.addChild(reel);
      for (let j = 0; j < options.reel.rows; j++) {
        const id =
          options.symbolsList[
            Math.floor(Math.random() * options.symbolsList.length)
          ];
        const symbol = this.createSymbol(id);
        if (i === 2 && j === 1) {
          this._rotatingSymbol = symbol;
          this._rotatingSymbol.scale.set(0.9);
        }
        symbol.position.set(
          options.symbol.size / 2,
          j * options.symbol.size + options.symbol.size / 2,
        );
        reelContainer.addChild(symbol);
      }
      this.addChild(reelContainer);
    }
  }

  createSymbol(id: string): Container {
    const symbol = new Container();
    const sprite = new Sprite(Assets.get(id));
    sprite.width = this._symbolOptions.size - this._symbolOptions.padding * 2;
    sprite.height = this._symbolOptions.size - this._symbolOptions.padding * 2;
    sprite.position.set(this._symbolOptions.padding);
    symbol.addChild(sprite);
    symbol.pivot.set(this._symbolOptions.size / 2);
    return symbol;
  }

  update(ticker: Ticker) {
    if (this._rotatingSymbol) {
      this._rotatingSymbol.rotation += 0.05 * ticker.deltaTime;
    }
  }
}
