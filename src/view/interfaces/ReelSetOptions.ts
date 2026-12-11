import type { ReelOptions } from "./ReelOptions";

export interface ReelSetOptions {
  columns: number;
  gap: number;
  reel: Omit<ReelOptions, "strip">;
}
