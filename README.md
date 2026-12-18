# Royal Operations

Official product identity: **ROYAL · ops**. The owner-supplied `Frame 407.png` is used unchanged in `dist/assets/royal-ops-logo.png`. Navigation and favicon use an SVG viewport wrapper around that exact artwork. The earlier prototype SVG exports are now wrappers for the official PNG; they do not provide independently editable vector paths or type. The original supplied PNG is included in `logo/ROYAL-ops-Official.png`.

Interactive client-presentation prototype for Royal Dynamic Solutions. All integrations and operational records are simulated. The presentation dataset now contains 29 shipments (28 active), including 20 additional fictional records across ocean, ground and air. Existing browser progress is preserved when the pack is added; see [DEMO-WORKLOAD.md](DEMO-WORKLOAD.md). The application is frontend-only and stores edits in the current browser.

The updated dashboard follows the supplied AI Dashboard video's modular cards, floating navigation rail, subtle motion and integrated assistant layout. Its color scheme now uses Royal's own website palette: midnight/navy, steel blue, yellow-green primary actions and magenta Copilot accents. See [DESIGN-ALIGNMENT.md](DESIGN-ALIGNMENT.md) for the reference analysis and [BRAND-PALETTE.md](BRAND-PALETTE.md) for verified website tokens and theme mappings.

Royal Copilot is a deterministic interactive demonstration, not a connected language model. It can summarize the current records, prioritize verified deadlines, flag unverified dates, check document fields and prepare reviewable follow-up drafts. Unsupported questions receive an explicit limitation response. It does not send messages or perform operational changes automatically.

## Open

Run `python -m http.server 4174 --directory dist` from this folder and visit `http://localhost:4174`. A static server is required for loading the locally bundled globe geography and gives consistent storage and download behavior. There are no application dependencies or build step. Fonts use Google Fonts when reachable, with system-font fallbacks.

## Presentation path

Start with **Give me my operations briefing** in Royal Copilot. The metric cards and shipment-mode bars are computed from the current demo state. Use **Help me prioritize** to see deadline reasoning and source links. Inside a shipment, **Ask Copilot** opens its contextual summary. **Review in communication hub** inserts a suggested follow-up without sending it. Customize optional dashboard cards, expand the navigation rail or collapse Copilot to suit the available space. On small screens, Copilot opens in a compact panel.

1. Open **Shipments → Globe** to explore active routes. Drag or use arrow keys to rotate; zoom, filter modes, search, or select a shipment to focus. Open its record, deadline, carrier conversation, or contextual Copilot summary. **Table** retains the original operational list. See [GLOBE-VIEW.md](GLOBE-VIEW.md) for map sources and limits.
2. Begin in Control tower. Explain the three priority exceptions and color language: red = action required, amber = watch/verify, green = confirmed, blue = navigation/information. Written labels accompany colors.
3. Open UETU5734903 from Deadline center. It is shared by two LCL shipment records. Show the terminal time zone and source. Record a booking: the alert stays open. Enter `DEMO-GATE-1042`, use the default 08:50 actual event, and confirm evidence. The shared deadline resolves once, both linked shipments update, and illustrative exposure falls by $450/day. This is not a claim of realized savings.
4. Open RDS-26-02648. Record a carrier update to clear stale follow-up. Shipment milestones remain separate from container deadline confirmation.
5. Create a BOL from RDS-26-03039 or a delivery order from RDS-26-02554. Inspect prefilled parties, route, equipment, departure date, package units, freight terms and cargo. Generate, review, approve for demo, then print/save PDF or download HTML. Drafts are re-flagged when status changes; approved documents retain snapshots.
6. Open Communication hub: filter WhatsApp/email/SMS/calls; sort threads; simulate a reply or add a call note; jump to its shipment. Nothing is sent externally.
7. Run demo automation rules and inspect the follow-up queue and activity trail. Repeat runs do not duplicate existing tasks. Toggle language and theme.
8. Workspace contains the two commercial models and Reset sample data, which requires an explicit in-app confirmation.

## Scope and evidence

The four supplied images informed shipment lists, carrier/equipment/cargo fields, estimated/actual milestones and linked records. Six sampled frames per supplied tutorial were inspected; no complete audio transcript was produced. The BOL and delivery order videos informed carrier/equipment prerequisites, quantities, ETD, freight terms, generated previews and event traces. Expense and supplier videos were sampled to understand future modules; those modules are outside this first agreed prototype scope.

Public context was checked at https://www.royal-dynamic.com/ and https://www.itforze.com/. Integration feasibility, API availability, permissions and commercial arrangements remain unverified. No connection to either company's operational systems exists.

Demo date is fixed at October 19, 2026, 09:00 PDT. Sample terminal deadlines use America/Los_Angeles and the October 2026 UTC−07 offset. ETA is shown in destination local time. The demonstration uses illustrative flat per-container daily exposure rates, not tariff calculations, accrued charges or forecasts. Shared container deadlines are counted once. Production must use timestamped authoritative terminal/carrier data, full IANA time-zone conversion, versioned tariff/free-time rules, event reconciliation and evidence retention.

## Technology and production path

This portable prototype uses semantic HTML, CSS with restrained translucent glass surfaces, and dependency-free JavaScript. This makes it easy to demonstrate, hand over and iterate without backend setup. It is not the production architecture decision.

A production implementation should be scoped after system discovery: typed web frontend, an authenticated API, relational shipment/container/document data, durable workflow queues, integration adapters and audit/evidence storage. Separate logical shipments from equipment movements and deadline obligations. Use idempotent event processing, retry/dead-letter handling, freshness indicators and human verification when sources conflict. Establish roles, tenant boundaries, encryption, monitoring, backups, retention and access controls before real data or communications are connected.

Royal and its existing IT provider should validate integration and migration boundaries together. Software ownership licensing would define IP/source rights, implementation, maintenance and support. An enterprise subscription would define user tiers, hosting, integrations and SLAs. Pricing needs validated volumes, integrations and service requirements; no invented ROI or price appears here.

## Prototype limits

- No authentication, server database, actual background scheduling, live tracking, uploads, calls or messaging.
- Rules run on explicit demo actions. Task keys and browser storage are demonstration mechanisms.
- BOL/DO output is prominently watermarked and is not valid for carriage. Carrier/legal/compliance templates, release authorization, multiple cargo lines, signatures and multi-container document sets require discovery and production work.
- English and Spanish interface and assistant templates; typed messages remain in the language entered. AI queries use limited local intent matching. No live AI or external model connection exists.
- Local edits persist per origin and browser, so local and hosted previews have separate data.
- Research media and QA screenshots are excluded from publication.

## Motion and navigation

See MOTION.md for fade timings, persistent Copilot behavior, responsive panel widths, reduced-motion handling, and validation. Run `node checks/workspace-motion.cjs` for navigation/dialog interruption checks.
