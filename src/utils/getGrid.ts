import type { SymbolId } from "../types/SymbolId";
import { mod } from "./mod";

export function getGrid(
  strips: SymbolId[][],
  stops: number[],
  rows: number,
): SymbolId[][] {
  return stops.map((stop, index) => {
    const strip = strips[index];
    return Array.from(
      { length: rows },
      (_, row) => strip[mod(stop + row, strip.length)],
    );
  });
}
