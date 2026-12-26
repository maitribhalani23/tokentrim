# TESTS
Run all: `npm test`

- tests/engine.test.ts: prices tokens per million
- tests/engine.test.ts: does not double-count levers
- tests/engine.test.ts: keeps frontier quality
- tests/engine.test.ts: never costs more than today
- tests/engine.test.ts: applies 20% committed discount to the optimised cost
- tests/engine.test.ts: does not route frontier work
- tests/engine.test.ts: sets tiers by task
- tests/engine.test.ts: handles zero requests
- tests/engine.test.ts: rejects unknown models
- tests/intake.test.ts: accepts a valid line
- tests/intake.test.ts: rejects bad JSON
- tests/intake.test.ts: rejects an unknown model
- tests/intake.test.ts: rejects a share above 1
