"use client";
import { useState } from "react";

export function Save({ path, monthly }: { path: string; monthly: number }) {
  const [note, setNote] = useState("");
  const [f, setF] = useState({ email: "", company: "", role: "", spend: "" });
  async function save() {
    const r = await fetch("/api/lead", { method: "POST", body: JSON.stringify({ ...f, path }) }).catch(() => null);
    setNote(r?.ok ? "Saved." : "Could not save. Please try later.");
  }
  return (
    <section>
      <h2>Share or save</h2>
      <p><a href={path}>Public report link</a></p>
      {monthly > 1000 && <p><strong>You could save over $1,000 a month. Book a call with Meterline.</strong></p>}
      {monthly < 50 && <p>Your setup is already fairly efficient. Leave your email to hear about price drops.</p>}
      {Object.keys(f).map((k) => (
        <label key={k}>{k === "email" ? "Email" : `${k} (optional)`}
          <input value={f[k as keyof typeof f]} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
        </label>
      ))}
      <button onClick={save} disabled={!f.email}>Save report</button>
      <p role="status">{note}</p>
    </section>
  );
}
