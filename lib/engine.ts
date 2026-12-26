import { MODELS, type Model, type Tier } from "./models";

export type Quality = "frontier" | "good" | "cheapest";
export type Task = "chat" | "classification" | "summarisation" | "code" | "rag" | "agentic";
export interface Line { modelId: string; requests: number; inTokens: number; outTokens: number; task: Task; quality: Quality; cachedShare: number; batchShare: number }

/** Judgement call: harder tasks need a higher tier when "good enough" is chosen. */
export function minTier(task: Task, quality: Quality): Tier {
  if (quality === "frontier") return 3;
  if (quality === "cheapest") return 1;
  return task === "classification" || task === "summarisation" ? 1 : 2;
}

export function cost(model: Model, l: Line, cached = 0, batched = 0): number {
  const input = l.inTokens * ((1 - cached) * model.input + cached * model.cachedInput);
  const full = (l.requests * (input + l.outTokens * model.output)) / 1e6;
  return full * (1 - batched * model.batchOff);
}

export function analyse(l: Line) {
  const current = MODELS.find((x) => x.id === l.modelId);
  if (!current) throw new Error(`Unknown model: ${l.modelId}`);
  const options = MODELS.filter((x) => x.tier >= minTier(l.task, l.quality))
    .sort((a, b) => cost(a, l) - cost(b, l));
  const before = cost(current, l);
  // Routing assumption: 30% of requests are easy. Only for "good enough" quality.
  const small = MODELS.filter((x) => x.tier === 1).sort((a, b) => cost(a, l) - cost(b, l))[0]!;
  const share = l.quality === "good" ? 0.3 : 0;
  const mix = (m: Model, cached = 0, batched = 0) => {
    const own = cost(m, l, cached, batched);
    return Math.min(own, (1 - share) * own + share * cost(small, l, cached, batched));
  };
  // Order: downgrade, routing, caching, batch. Each is measured on the previous step.
  const best = [current, ...options].reduce((a, b) =>
    mix(b, l.cachedShare, l.batchShare) < mix(a, l.cachedShare, l.batchShare) ? b : a);
  const switched = cost(best, l);
  const routed = mix(best);
  const cached = mix(best, l.cachedShare);
  const after = mix(best, l.cachedShare, l.batchShare);
  return {
    before, after, best, top3: options.slice(0, 3),
    levers: { downgrade: before - switched, routing: switched - routed, caching: routed - cached, batch: cached - after },
    committed: after * 0.2, // assumed flat 20% off list, shown separately
  };
}
