import { describe, expect, it } from "vitest";
import { analyse, cost, minTier, type Line } from "../lib/engine";
import { MODELS } from "../lib/models";

const line: Line = { modelId: "openai-flagship", requests: 1000, inTokens: 1000, outTokens: 500, task: "chat", quality: "good", cachedShare: 0.5, batchShare: 0.5 };

describe("cost engine", () => {
  it("prices tokens per million", () => expect(cost(MODELS[0]!, line)).toBeCloseTo(15));
  it("does not double-count levers", () => {
    const r = analyse(line);
    const { downgrade, routing, caching, batch } = r.levers;
    expect(downgrade + routing + caching + batch).toBeCloseTo(r.before - r.after);
  });
  it("keeps frontier quality", () => expect(analyse({ ...line, quality: "frontier" }).best.tier).toBe(3));
  it("never costs more than today", () => {
    const r = analyse({ ...line, modelId: "groq-llama-small", quality: "cheapest" });
    expect(r.after).toBeLessThanOrEqual(r.before);
  });
  it("applies 20% committed discount to the optimised cost", () => {
    const r = analyse(line);
    expect(r.committed).toBeCloseTo(r.after * 0.2);
  });
  it("does not route frontier work", () => expect(analyse({ ...line, quality: "frontier" }).levers.routing).toBe(0));
  it("sets tiers by task", () => expect(minTier("classification", "good")).toBe(1));
  it("handles zero requests", () => expect(analyse({ ...line, requests: 0 }).before).toBe(0));
  it("rejects unknown models", () => expect(() => analyse({ ...line, modelId: "x" })).toThrow());
});
