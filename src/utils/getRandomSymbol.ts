export function getRandomSymbol(symbols: string[]) {
  return symbols[Math.floor(Math.random() * symbols.length)];
}
