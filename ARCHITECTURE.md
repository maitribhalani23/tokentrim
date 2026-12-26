# Architecture
```mermaid
flowchart LR
  T[Plain English] --> A[/api/intake/] --> L[LLM] --> V[Schema check] --> F[Editable form]
  F --> E[Deterministic engine] --> R[Results] --> S[/r/data share page + OG image/]
  R --> D[/api/lead/] --> DB[(Supabase)]
  D --> M[Resend email]
```
## Stack
Next.js and TypeScript: UI, server routes and preview images in one deploy.

## Cost and latency limits
1000 characters input, 800 output tokens, 8 s timeout, 5 requests per IP and 100 LLM calls per day.
Counters are in memory, so they are per instance. A provider-side spend limit is required.

## At 10,000 reports a day
Move counters to a shared store, store reports under short IDs, queue emails.
