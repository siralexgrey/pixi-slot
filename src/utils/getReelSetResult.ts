import type { SymbolId } from "../types/SymbolId";
import { getRandomSymbol } from "./getRandomSymbol";

export function getReelSetResult(
  symbols: SymbolId[],
  columns: number,
  rows: number,
): SymbolId[][] {
  const resultArray: SymbolId[][] = [];
  for (let i = 0; i < columns; i++) {
    const column: SymbolId[] = [];
    for (let j = 0; j < rows; j++) {
      column.push(getRandomSymbol(symbols));
    }
    resultArray.push(column);
  }
  return resultArray;
  // return [
  //   ["q", "a", "k"],
  //   ["a", "a", "skull"],
  //   ["q", "a", "j"],
  //   ["k", "a", "q"],
  //   ["k", "a", "q"],
  // ];
}
