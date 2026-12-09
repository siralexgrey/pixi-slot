import { getRandomSymbol } from "./getRandomSymbol";

export function getReelSetResult(
  symbols: string[],
  columns: number,
  rows: number,
) {
  const resultArray: string[][] = [];
  for (let i = 0; i < columns; i++) {
    const column: string[] = [];
    for (let j = 0; j < rows; j++) {
      column.push(getRandomSymbol(symbols));
    }
    resultArray.push(column);
  }
  return resultArray;
}
