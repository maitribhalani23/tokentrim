// In-memory rate limit: resets on restart and is per server instance.
const hits = new Map<string, number>();

export async function POST(req: Request): Promise<Response> {
  const reply = (status: number) => Response.json({ ok: status === 200 }, { status });
  const key = `${new Date().toDateString()} ${req.headers.get("x-forwarded-for")}`;
  hits.set(key, (hits.get(key) ?? 0) + 1);
  if (hits.get(key)! > 5) return reply(429);
  const { SUPABASE_URL, SUPABASE_KEY, RESEND_KEY, MAIL_FROM, SITE_URL } = process.env;
  if (!SUPABASE_URL || !SUPABASE_KEY) return reply(503);
  try {
    const { email, company, role, spend, path } = await req.json();
    const short = (v: unknown) => typeof v === "string" && v.length <= 100;
    if (![email, company, role, spend].every(short) || !/^\S+@\S+\.\S+$/.test(email)) return reply(400);
    if (typeof path !== "string" || !/^\/r\/[\w-]{1,4000}$/.test(path)) return reply(400);
    const saved = await fetch(`${SUPABASE_URL}/rest/v1/leads`, {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, authorization: `Bearer ${SUPABASE_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({ email, company, role, spend, path }),
    });
    if (!saved.ok) return reply(502);
    if (RESEND_KEY && MAIL_FROM && SITE_URL) await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${RESEND_KEY}`, "content-type": "application/json" },
      body: JSON.stringify({ from: MAIL_FROM, to: email, subject: "Your LLM savings report", text: SITE_URL + path }),
    });
    return reply(200);
  } catch { return reply(502); }
}
