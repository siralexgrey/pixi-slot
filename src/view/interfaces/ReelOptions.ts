import type { FillInput } from "pixi.js";
import type { SymbolOptions } from "./SymbolOptions";
import type { SymbolId } from "../../model/types/SymbolId";

export interface ReelOptions {
  width: number;
  height: number;
  rows: number;
  bgColor: FillInput;
  stripLength: number;
  symbolsList: SymbolId[];
  highSymbols: SymbolId[];
  symbolOptions: SymbolOptions;
  strip: readonly SymbolId[];
}
