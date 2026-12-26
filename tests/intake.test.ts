import { describe, expect, it } from "vitest";
import { parseIntake } from "../lib/intake";

const line = { modelId: "openai-mid", requests: 10, inTokens: 100, outTokens: 50, task: "chat", quality: "good", cachedShare: 0, batchShare: 0 };
const json = (l: object) => JSON.stringify({ lines: [l] });

describe("LLM output validation", () => {
  it("accepts a valid line", () => expect(parseIntake(json(line))).toHaveLength(1));
  it("rejects bad JSON", () => expect(parseIntake("nope")).toBeNull());
  it("rejects an unknown model", () => expect(parseIntake(json({ ...line, modelId: "x" }))).toBeNull());
  it("rejects a share above 1", () => expect(parseIntake(json({ ...line, batchShare: 2 }))).toBeNull());
});
