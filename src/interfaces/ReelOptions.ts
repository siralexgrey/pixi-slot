import type { FillInput } from "pixi.js";
import type { SymbolOptions } from "./SymbolOptions";

export interface ReelOptions {
  width: number;
  height: number;
  rows: number;
  bgColor: FillInput;
  symbolsList: string[];
  symbolOptions: SymbolOptions;
}
