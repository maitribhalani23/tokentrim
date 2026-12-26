import { notFound } from "next/navigation";
import { analyse } from "../../../lib/engine";
import { decode } from "../../../lib/share";

export const metadata = { title: "LLM savings report", twitter: { card: "summary_large_image" as const } };

export default async function Report({ params }: { params: Promise<{ data: string }> }) {
  const lines = decode((await params).data);
  if (!lines) notFound();
  return (
    <main>
      <h1>LLM savings report</h1>
      <p><strong>Sample prices, not verified.</strong></p>
      {lines.map((l, i) => {
        const r = analyse(l);
        return <p key={i}>{l.modelId} to {r.best.id}: {l.requests} requests a month, saves ${((r.before - r.after) * 12).toFixed(2)} a year.</p>;
      })}
      <a href="/">Check your own workload</a>
    </main>
  );
}
