"use client";
import { useEffect, useState } from "react";
import { analyse, type Line } from "../lib/engine";
import { parseIntake } from "../lib/intake";
import { encode } from "../lib/share";
import { Save } from "./Save";
import { MODELS } from "../lib/models";

const start: Line = { modelId: "openai-flagship", requests: 40000, inTokens: 2000, outTokens: 400, task: "chat", quality: "good", cachedShare: 0.5, batchShare: 0 };
const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
const nums = [["requests", "Requests per month"], ["inTokens", "Average input tokens"], ["outTokens", "Average output tokens"], ["cachedShare", "Repeated input share (0 to 1)"], ["batchShare", "Share that can wait 24h (0 to 1)"]] as const;
const selects = [["modelId", "Current model", MODELS.map((m) => m.id)], ["task", "Task", ["chat", "classification", "summarisation", "code", "rag", "agentic"]], ["quality", "Quality needed", ["frontier", "good", "cheapest"]]] as const;

export default function Page() {
  const [lines, setLines] = useState<Line[]>([start]);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { const s = localStorage.getItem("lines"); const v = s ? parseIntake(`{"lines":${s}}`) : null; if (v) setLines(v); } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem("lines", JSON.stringify(lines)); }, [lines, ready]);

  const [text, setText] = useState("");
  const [note, setNote] = useState("");
  async function fill() {
    setNote("Reading your description...");
    try {
      const r = await fetch("/api/intake", { method: "POST", body: JSON.stringify({ text }) });
      if (!r.ok) throw new Error();
      setLines((await r.json()).lines);
      setNote("All fields below were inferred by AI. Please check and edit them.");
    } catch { setNote("AI intake is unavailable. Please use the form below."); }
  }

  const set = (i: number, key: keyof Line, value: string | number) =>
    setLines(lines.map((l, j) => (j === i ? { ...l, [key]: value } : l)));
  const results = lines.map(analyse);
  const before = results.reduce((s, r) => s + r.before, 0);
  const after = results.reduce((s, r) => s + r.after, 0);

  return (
    <main>
      <h1>Find out what your LLM bill could be</h1>
      <p role="note"><strong>Demo uses sample prices. Do not make decisions from these figures.</strong></p>
      <label>Describe your workload
        <textarea maxLength={1000} value={text} onChange={(e) => setText(e.target.value)} />
      </label>
      <button onClick={fill} disabled={!text}>Fill the form</button>
      <p role="status">{note}</p>
      {lines.map((l, i) => (
        <fieldset key={i}>
          <legend>Workload {i + 1}</legend>
          {selects.map(([key, label, opts]) => (
            <label key={key}>{label}
              <select value={l[key]} onChange={(e) => set(i, key, e.target.value)}>
                {opts.map((o) => <option key={o}>{o}</option>)}
              </select>
            </label>
          ))}
          {nums.map(([key, label]) => (
            <label key={key}>{label}
              <input type="number" min={0} max={key.endsWith("Share") ? 1 : undefined} step="any" value={l[key]}
                onChange={(e) => set(i, key, Math.max(0, Math.min(Number(e.target.value), key.endsWith("Share") ? 1 : 1e12)))} />
            </label>
          ))}
          {lines.length > 1 && <button onClick={() => setLines(lines.filter((_, j) => j !== i))}>Remove workload</button>}
        </fieldset>
      ))}
      <p><button onClick={() => setLines([...lines, start])}>Add workload</button></p>
      <section aria-live="polite">
        <h2>Yearly savings</h2>
        <p className="big">{usd((before - after) * 12)}</p>
        <p>Monthly spend: {usd(before)} now, {usd(after)} optimised.</p>
      </section>
      {(["downgrade", "routing", "caching", "batch"] as const).map((k) => (
        <label key={k}>{k} contribution
          <meter min={0} max={before - after || 1} value={results.reduce((s, r) => s + r.levers[k], 0)} />
        </label>
      ))}
      {results.map((r, i) => (
        <section key={i}>
          <h2>Workload {i + 1}: use {r.best.id}</h2>
          <p>Model change saves {usd(r.levers.downgrade)}, routing (30% easy requests to a small model) {usd(r.levers.routing)}, caching {usd(r.levers.caching)}, batch {usd(r.levers.batch)} per month. A committed discount could add {usd(r.committed)}.</p>
          <p>Cheapest options at list price: {r.top3.map((m) => m.id).join(", ")}</p>
        </section>
      ))}
      <Save path={`/r/${encode(lines)}`} monthly={before - after} />
    </main>
  );
}
