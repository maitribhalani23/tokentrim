// SAMPLE PRICES, NOT VERIFIED. Replace with official prices (USD per 1M tokens) before submitting.
export type Tier = 1 | 2 | 3; // 3 = frontier
export interface Model { id: string; tier: Tier; input: number; output: number; cachedInput: number; batchOff: number }

const m = (id: string, tier: Tier, input: number, output: number, cachedInput = input, batchOff = 0): Model =>
  ({ id, tier, input, output, cachedInput, batchOff });

export const MODELS: Model[] = [
  m("openai-flagship", 3, 5, 20, 0.5, 0.5), m("openai-mid", 2, 1, 4, 0.1, 0.5), m("openai-small", 1, 0.2, 0.8, 0.02, 0.5),
  m("anthropic-flagship", 3, 5, 25, 0.5, 0.5), m("anthropic-mid", 2, 3, 15, 0.3, 0.5), m("anthropic-small", 1, 1, 5, 0.1, 0.5),
  m("gemini-flagship", 3, 2, 12, 0.2, 0.5), m("gemini-mid", 2, 0.5, 3, 0.05, 0.5), m("gemini-small", 1, 0.1, 0.4, 0.01, 0.5),
  m("mistral-flagship", 3, 2, 6), m("mistral-mid", 2, 0.4, 2), m("mistral-small", 1, 0.1, 0.3),
  m("deepseek-flagship", 3, 0.6, 2.4), m("deepseek-mid", 2, 0.3, 1.2), m("deepseek-small", 1, 0.15, 0.6),
  m("groq-llama-large", 2, 0.6, 0.8), m("groq-llama-mid", 2, 0.3, 0.5), m("groq-llama-small", 1, 0.05, 0.08),
];
