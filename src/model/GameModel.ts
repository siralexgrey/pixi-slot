import { REEL, ROW, STRIP_LENGTH, SYMBOLS } from "../config/game";
import { getGrid } from "./utils/getGrid";
import { getRandomSymbol } from "./utils/getRandomSymbol";
import type { SpinResult } from "./types/SpinResult";
import type { SymbolId } from "./types/SymbolId";

export class GameModel {
  private _strips: SymbolId[][] = [];
  get strips(): readonly (readonly SymbolId[])[] {
    return this._strips;
  }

  constructor() {
    for (let i = 0; i < REEL; i++) {
      const strip: SymbolId[] = [];
      for (let j = 0; j < STRIP_LENGTH; j++) {
        const id = getRandomSymbol(SYMBOLS);
        strip.push(id);
      }
      this._strips.push(strip);
    }
  }

  spin(): SpinResult {
    const stops = this._strips.map((strip) =>
      Math.floor(Math.random() * strip.length),
    );
    const grid = getGrid(this._strips, stops, ROW);
    return { stops, grid };
  }
}
