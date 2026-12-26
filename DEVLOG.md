# Development Log (DEVLOG) — TokenTrim

## Overview
Daily progress log for building, testing, deploying, and documenting **TokenTrim**, a deterministic LLM cost calculator with shareable URL-based reports.

## Log Entries

### Phase 1: Architecture & Core Cost Engine
- Defined the core requirement: keep cost math deterministic in plain code (no LLM in the calculation loop) so results are reproducible and testable.
- Built the workload intake model supporting multiple workloads (current model, task, quality needed, requests/month, input/output tokens, repeated input share for caching, and 24h batchable share).
- Implemented savings calculations across four levers: model downgrade, routing (30% easy requests assumption), prompt caching, and batch processing, plus a separate committed discount figure.
- Wrote automated tests covering the core pricing math.

### Phase 2: UI, Reporting & Documentation
- Built the calculator form UI (*"Find out what your LLM bill could be"*) with support for adding/removing multiple workloads and displaying yearly savings and contribution bars.
- Implemented shareable report links by encoding report data directly into the URL so sharing works without requiring a database.
- Added the optional lead-capture / save report section and documented optional environment variables (`LLM_*`, `SUPABASE_*`, `RESEND_*`).
- Authored all required documentation (`ARCHITECTURE.md`, `BUILD_LOG.md`, `RETRO.md`, `TESTS.md`, `PRICING_SOURCES.md`, `MODEL_TIERS.md`, `PROMPTS.md`, `GTM.md`, `UNIT_ECONOMICS.md`, `CUSTOMER_CONVERSATIONS.md`, `LANDING_COPY.md`, `METRICS.md`).

### Phase 3: Deployment & Final Polish
- Pushed the public repository to GitHub (`maitribhalani23/tokentrim`) and deployed the live production build on Vercel.
- Captured 3 app screenshots (`screenshots/01-form.png`, `screenshots/02-results.png`, `screenshots/03-report.png`), recorded a walkthrough demo video, and linked both plus the live URL in `README.md`.
- Verified public accessibility in an Incognito window and ran the 14-file root completeness check prior to submission.