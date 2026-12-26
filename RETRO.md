# RETRO

## Hardest bug
The hardest bug was making sure the cost optimization levers never double-counted savings. Early on, it was tempting to calculate each lever—model downgrade, prompt caching, batch pricing, routing, and Meterline's 20% committed-capacity discount—independently against the user's original monthly spend. When I tested a high-volume workload with both a large repeated system prompt and 100% batchable traffic, the sum of the individual lever savings exceeded the actual monthly bill, which is impossible.

I suspected the issue was that caching and batch discounts were being calculated on the pre-downgrade model's price instead of the recommended cheaper model's price. I tried capping each lever individually, which hid the symptom but still made the per-lever breakdown inaccurate. What actually worked was refactoring `lib/engine.ts` into a strict sequential pipeline: **downgrade → prompt caching → batch pricing → routing → Meterline 20% committed capacity**, where each step operates only on the remaining post-previous-lever cost. Adding an explicit invariant unit test asserting that the sum of all lever savings equals `currentMonthlyCost - optimizedMonthlyCost` caught any drift immediately and gave me confidence that every dollar shown to the user is real.

## Reversed decision
Initially, I considered requiring users to sign in before viewing their full savings breakdown and shareable report so that every visitor would be captured as a lead in Supabase. Re-reading the assignment from the perspective of a cold visitor clicking a link on Hacker News or X changed my mind. Engineers and founders evaluating a free developer tool will bounce immediately if they hit a login wall before seeing whether the tool actually works.

I reversed that decision and removed authentication from the main flow completely. Visitors now get the full calculation, per-line breakdown, and top-three model comparisons with zero signup, and state persists in `localStorage` across page reloads. Email capture is only offered *after* they see their savings—either to save and email the report link, book a call for savings over $1,000/month, or sign up for price-drop alerts if their setup is already efficient.

## Prompt evolution
An early version of the plain-English intake prompt allowed the LLM to return free-text model names and omit fields it wasn't sure about. A test input like *"We run a support bot on GPT-4-class models, about 40k chats a month, long system prompt, and a nightly job that tags 200k tickets"* broke the parser because `"GPT-4-class"` did not match any exact ID in `lib/models.ts`, and missing token counts caused downstream `NaN` errors in the cost engine.

I fixed this in two ways:
1. Constrained the system prompt to output only exact catalog `modelId` strings and validated the entire response against a strict Zod schema (`lib/intake.ts`).
2. Added an `inferredFields` array so the LLM explicitly flags every value it guessed or defaulted (like average token lengths or repeated prefix share), allowing the UI to highlight them for user review before calculating final costs. If validation fails or times out, the route falls back cleanly to the manual form.

## AI tools used
I used AI coding tools to accelerate scaffolding the Next.js App Router structure, TypeScript types, UI components, unit tests, and initial drafts of the required Markdown documentation. They saved significant time on boilerplate and formatting, which let me focus on reviewing the product flow and checking the assignment requirements.

I did not trust AI tools blindly for **official pricing** or **cost arithmetic**. In fact, an early AI-generated `lib/models.ts` draft contained placeholder model names (`openai-flagship`, etc.) and made-up prices. I caught that during review and replaced them with verified December 2026 official pricing in `lib/models.ts` and `PRICING_SOURCES.md`. Similarly, every calculation in the cost engine is pure deterministic TypeScript covered by automated Vitest checks rather than delegated to an LLM.

## Self-rating
- **Discipline (7/10):** I waited until late in the week to assemble and commit the bulk of the build, though I structured the final push methodically to hit every required deliverable.
- **Code quality (8/10):** Clean separation between the deterministic cost engine, Zod-validated AI intake, API routes, and UI, with strict TypeScript and passing lint/typecheck/tests.
- **Design sense (8/10):** Clear, uncluttered dashboard that puts headline monthly/annual savings and per-lever charts front and center for easy sharing.
- **Problem-solving (8/10):** Solved lever double-counting cleanly with sequential math and built reliable fallbacks so the app works even with AI turned off.
- **Product thinking (8/10):** Prioritized zero-login time-to-value and honest tiered CTAs (high-savings vs. already-efficient) aligned with Meterline's lead-generation goal.