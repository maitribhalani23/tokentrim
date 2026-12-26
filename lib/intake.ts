import type { Line } from "./engine";
import { MODELS } from "./models";

const TASKS = ["chat", "classification", "summarisation", "code", "rag", "agentic"];
const QUALITY = ["frontier", "good", "cheapest"];
const num = (n: unknown, max: number) => typeof n === "number" && Number.isFinite(n) && n >= 0 && n <= max;

/** Validates untrusted LLM output. Returns null so the UI keeps the manual form. */
export function parseIntake(raw: string): Line[] | null {
  try {
    const data = JSON.parse(raw) as { lines?: Record<string, unknown>[] };
    const lines = data.lines;
    if (!Array.isArray(lines) || lines.length === 0 || lines.length > 10) return null;
    const ok = lines.every((l) => MODELS.some((m) => m.id === l.modelId) &&
      TASKS.includes(l.task as string) && QUALITY.includes(l.quality as string) &&
      [l.requests, l.inTokens, l.outTokens].every((n) => num(n, 1e12)) &&
      num(l.cachedShare, 1) && num(l.batchShare, 1));
    return ok ? (lines as unknown as Line[]) : null;
  } catch { return null; }
}
