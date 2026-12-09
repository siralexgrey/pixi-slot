import type { FillInput } from "pixi.js";
import type { SymbolOptions } from "./SymbolOptions";

export interface ReelOptions {
  width: number;
  height: number;
  rows: number;
  bgColor: FillInput;
  stripLength: number;
  symbolsList: string[];
  highSymbols: string[];
  symbolOptions: SymbolOptions;
  strip: string[];
}
