import type { SpinEvaluation } from "./types/SpinEvaluation";
import type { SymbolId } from "./types/SymbolId";

export function evaluateSpin(grid: SymbolId[][]): SpinEvaluation {
  const midlane = grid.map((column) => column[1]);
  const allEqual = midlane.every((symbol) => symbol === midlane[0]);
  return allEqual
    ? { kind: "win", payout: 10, symbol: midlane[0] }
    : { kind: "noWin" };
}
