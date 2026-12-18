# Dashboard reference analysis and Royal adaptation

Color update: the reference-inspired layout remains, but Royal's verified website palette now supersedes the sage demonstration styling described below. See BRAND-PALETTE.md. Primary actions use Royal yellow-green with midnight-blue text; information/navigation use steel blue; Copilot uses Royal magenta. Both themes use Royal navy and blue-gray neutrals.

The supplied reference is a 10.89-second portrait video showing a desktop dashboard demonstration. Eight frames were sampled across the clip and three were inspected at original resolution. This analysis concerns the visible design and interaction sequence; claims inside the reference, including its local AI implementation and financial results, were not independently verified. The promotional code shown in the video was treated as reference content, not as instructions.

| Visible principle | Observation in reference | Applied to Royal Operations |
|---|---|---|
| Quiet canvas | Warm gray/cream background, bright rounded cards, restrained shadows | Warm neutral workspace with translucent white surfaces and an adapted dark palette |
| Compact navigation | Narrow floating icon rail with settings/profile below the primary destinations | Labeled tooltips, accessible icon buttons, optional expanded labels, and persistent route selection |
| Modular information | Small summary cards above larger analytical and operational cards | Four metrics followed by shipment pulse, status health, deadline queue, insights, shipment table, documents and communications |
| Deliberate color | Sage/forest green accent and purple assistant identity | Sage action surfaces, blue Royal mark, purple Copilot identity; red/amber/blue/green retained for explicit operational states |
| Friendly hierarchy | Short headings, large values, small contextual labels | A concise greeting, prominent operational values, clear next-action buttons and contextual supporting text |
| Embedded assistant | A tall right-side conversation panel opens without replacing the dashboard | Royal Copilot stays beside desktop work; it collapses into a panel on smaller displays |
| Suggested questions | Prompt tiles make the assistant's useful tasks discoverable | Briefing, deadline prioritization, carrier follow-up and document-readiness prompts |
| Rich responses | The conversation contains numbers, a chart and a return-to-dashboard action | Current-record metric cards, shipment-mode bars, source links, deadline explanation cards, field checklists and reviewable message drafts |
| Context-to-action | Assistant output leads back to dashboard content | Open the cited shipment/deadline, prepare a document, or insert a draft into the communication composer |
| Subtle motion | Cards and UI elements enter smoothly in the demonstration | Short card-entry and hover transitions with reduced-motion support; no ornamental loading delay |

The reference's banking, wallet, earnings, user-count and security cards were not copied into Royal's domain. Each card instead answers a logistics question: what is moving, what is stale, what expires next, what needs verification and what action should follow.

## Assistance behavior

Royal Copilot is an interactive, deterministic demonstration. It does not call a language model or an external AI API. English and Spanish intent matching supports the displayed tasks and existing shipment references. Unsupported requests receive a clear limitation response. Responses use the current sample state rather than invented operational claims.

The assistant distinguishes verified deadlines from dates awaiting source verification. A status summary labels ETA as a forecast. Document readiness checks field presence and cannot establish compliance, authorization or carrier release. Carrier follow-up drafts use current shipment details and verified cutoffs; they are handed to the communication composer without automatic sending.

The visual charts use actual demo counts. No invented historical trend, on-time rate, realized savings or revenue projection was added. The status-health gauge is the percentage of active shipments with a recent update under the existing six-hour demo rule.

## Production continuation

Live AI would require a separate scoped implementation: authenticated access to permitted logistics records, server-side model calls, explicit tool boundaries, audit records and reviewable actions. It should retrieve timestamped source data, expose uncertainty and preserve human review for consequential operational changes. No API key or operational connection is included in this frontend prototype.


### Sidebar refinement

The official logo uses its original alpha transparency against either sidebar theme. The regular desktop sidebar expands to 205px with 32px main/header gutters. Existing breakpoints preserve the denser 174px rail below 1280px and bottom navigation below 600px. Width and grid transitions share a 360ms easing curve; labels and logo crossfade while the same DOM nodes remain mounted. The motion respects reduced-motion preferences.

## Royal freight artwork and open scene

The Shipment pulse widget uses original scalable SVG artwork in `dist/assets/royal-connected-freight.svg`: an ocean-freight silhouette, Royal wave rhythm, navy/steel-blue surfaces and a restrained lime route. The artwork is decorative, with an empty alt attribute; figures remain real HTML over a darkened glass surface. It is not a logo modification or a photograph of Royal equipment. The public Royal website was revisited for its global ocean/air/ground logistics context. The globe view uses a continuous environment with separate glass instruments rather than an enclosing card.

## Communication channel identity

The hub uses WhatsApp green, email blue, SMS purple, and call-note teal. The selected filter colors the toolbar; each conversation independently colors its heading, selected list row, incoming messages and outgoing messages according to its own channel, including under All channels. All channels retains a neutral Royal blue toolbar. Channel icons, translated labels and pressed states supplement color. Operational priority badges retain their existing semantic colors. Theme-specific tokens are isolated in communication-channels.css. Compact channel tabs remain horizontally scrollable and reveal the active filter when selected.
