import type { SymbolId } from "../types/SymbolId";

export function getRandomSymbol(symbols: SymbolId[]): SymbolId {
  return symbols[Math.floor(Math.random() * symbols.length)];
}
