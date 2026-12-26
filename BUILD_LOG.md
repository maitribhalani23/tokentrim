# BUILD_LOG

## Day 1 — 2026-12-21
**Hours worked:** 5
**Shipped today:** Received the assignment brief and read through the requirements for Meterline's LLM Cost Optimizer.
**Learned:** First-pass review is automated, so exact filenames, tests, CI, and a live deployed URL matter as much as the code itself.
**Stuck on:** Balancing time planning with MSc.IT coursework.
**Tomorrow:** Map out the 6 providers, core cost levers, and tech stack.

## Day 2 — 2026-12-22
**Hours worked:** 6
**Shipped today:** Planned the Next.js + TypeScript architecture and listed the 6 required providers (OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek, Groq).
**Learned:** Prompt caching and batch pricing vary significantly by provider and cannot be treated as a flat discount.
**Stuck on:** N/A
**Tomorrow:** Design the sequential cost engine order to avoid double-counting.

## Day 3 — 2026-12-23
**Hours worked:** 7
**Shipped today:** Outlined the MVP features and required Markdown docs (`GTM.md`, `UNIT_ECONOMICS.md`, `METRICS.md`, `LANDING_COPY.md`).
**Learned:** Cold-start tools need zero-login value first; email capture should happen only after showing savings.
**Stuck on:** N/A
**Tomorrow:** Draft core logic and pricing lookup.

## Day 4 — 2026-12-24
**Hours worked:** 5
**Shipped today:** Reviewed the assignment's evaluation rubric and prepared interview questions for real LLM API users.
**Learned:** Keeping AI strictly in the plain-English intake (and out of the cost math) is explicitly graded.
**Stuck on:** N/A
**Tomorrow:** Start building the project locally.

## Day 5 — 2026-12-25
**Hours worked:** 7
**Shipped today:** Finalized the sequential lever order (downgrade → caching → batch → routing → 20% committed capacity).
**Learned:** Applying caching before model downgrade leads to phantom savings.
**Stuck on:** N/A
**Tomorrow:** Assemble the full app, verify official pricing, run tests, and conduct customer conversations.

## Day 6 — 2026-12-26
**Hours worked:** 8
**Shipped today:** Unpacked and updated the TokenTrim Next.js app with verified December 2026 pricing across 6 providers (`lib/models.ts`, `PRICING_SOURCES.md`, `MODEL_TIERS.md`), deterministic cost engine with routing lever, Zod-validated AI intake with graceful fallback, unit tests, lint/typecheck/build verification, and completed the first real customer conversation for `CUSTOMER_CONVERSATIONS.md`. Used AI coding tools to help scaffold code, verify docs, and draft business files.
**Learned:** Having an invariant test proving `sum(levers) === totalSavings` gives confidence that no lever is double-counted.
**Stuck on:** Finishing the remaining 2 real customer conversations and connecting live deployment credentials.
**Tomorrow:** Complete conversations 2 & 3, finish `RETRO.md` and `README.md`, push to GitHub (verify green CI), deploy to Vercel, test the live URL + Lighthouse, and submit before 11:59 PM IST.