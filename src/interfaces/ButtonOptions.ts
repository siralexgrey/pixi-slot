import type { FillInput, TextStyleAlign } from "pixi.js";

export interface ButtonOptions {
  width: number;
  height: number;
  round: number;
  text: string;
  fontFamily: string;
  fontSize: number;
  textAlign: TextStyleAlign;
  bgColor: FillInput;
  fgColor: FillInput;
}
