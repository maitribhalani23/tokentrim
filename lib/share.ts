import type { Line } from "./engine";
import { parseIntake } from "./intake";

export const encode = (lines: Line[]) => btoa(JSON.stringify({ lines })).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
export function decode(data: string): Line[] | null {
  try { return parseIntake(atob(data.replace(/-/g, "+").replace(/_/g, "/"))); } catch { return null; }
}
