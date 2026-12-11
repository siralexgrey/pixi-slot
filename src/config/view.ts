import { ROW } from "./game";

export const APP = {
  width: 1284,
  height: 768,
  background: 0x1b1e2b,
};

export const SPIN_BUTTON = {
  width: 150,
  height: 40,
  round: 25,
  bgColor: 0x000000,
  fgColor: 0xffffff,
  text: "SPIN!",
  textAlign: "center",
  fontFamily: "Arial",
  fontSize: 24,
} as const;

export const STOP_BUTTON = {
  width: 150,
  height: 40,
  round: 25,
  bgColor: 0x000000,
  fgColor: 0xffffff,
  text: "STOP!",
  textAlign: "center",
  fontFamily: "Arial",
  fontSize: 24,
} as const;

export const LOADING = {
  width: 400,
  height: 20,
  bgColor: 0x2b3042,
  fgColor: 0xd4a84b,
};

export const SYMBOL_SIZE = 150;
export const SYMBOL_PADDING = 5;

export const REEL_PADDING = 20;
export const REEL_WIDTH = SYMBOL_SIZE;
export const REEL_HEIGHT = ROW * SYMBOL_SIZE;
export const REEL_BG_COLOR = 0x2b3042;

export const GAP = 10;
