# Presentation workload

The prototype adds 20 fictional shipment records (RDS-26-03101 through RDS-26-03120) to the original nine. Fresh/reset workspaces have 29 total shipments, 28 active: 13 ocean, 9 ground and 6 air. The extra pack contains 8 ocean, 7 ground and 5 air movements. Customers, partner names, equipment references and facilities in this pack are illustrative, not operational claims.

The routes connect hubs across Asia, Europe, the Americas, the US and Mexico. Each record includes parties, cargo, quantities, weight, equipment, a carrier reference, owner, estimated arrival and departure dates. Twenty-four additional approximate city points support all 20 routes. Geometry still represents city-to-city connections rather than real roads, shipping lanes, flight paths or live positions. Animation remains illustrative.

The pack is loaded by `dist/demo-workload.js`. `applyPresentationWorkload` adds missing seed IDs once and records `presentationWorkloadVersion: 1`. Existing records, matching IDs, edits, messages, documents, theme/language and resolved deadlines are preserved. Reloading does not duplicate samples. Reset sample data restores the full 29-record set. Original deadline obligations and their verified/unverified states are not inferred from new shipment ETAs.

Five extra samples have stale updates, so fresh workspaces show seven status follow-ups. These remain demo records using the fixed October 19, 2026 clock. Counts, mode summaries, Copilot context, document selectors, search, transport filters and the globe read the shared shipment state.

Run `node checks/demo-workload.cjs` to validate complete mapped samples, unique IDs, chronology, additive/idempotent migration, collision preservation and fresh startup totals. The original geography checks remain in `checks/globe-geometry.cjs`.
