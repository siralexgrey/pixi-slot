import type { SymbolId } from "./SymbolId";

export type Win = {
  kind: "win";
  symbol: SymbolId;
  payout: number;
};

export type NoWin = {
  kind: "noWin";
};

export type SpinResult = Win | NoWin;

export function isWin(result: SpinResult): result is Win {
  return result.kind === "win";
}
