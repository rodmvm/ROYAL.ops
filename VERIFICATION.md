# Prototype verification — October 19, 2026

Verified in the Codex in-app browser against the local static server. JavaScript syntax checked with `node --check dist/app.js`.

- Initial control tower: 9 total shipments, 8 active, 3 priority deadlines, 2 stale shipment updates, $1,050 illustrative daily exposure. Shared LCL equipment contributes once to exposure.
- Recorded demo pickup booking. Deadline remained open and explicitly stated that evidence was still required.
- Recorded gate-out reference `DEMO-GATE-OUT-1042`. Container deadline resolved and both linked LCL records changed from port to transit. Priority count decreased from 3 to 2; exposure became $600.
- Generated BOL-2026-0001 with prefilled ground-shipment parties, cargo, package units, ETD, equipment, freight terms and an added instruction. Preview matched form data. Demo approval changed the watermark/status and exposed Print / Save PDF.
- Generated DO-2026-0002 after switching the source to an ocean shipment. Container, consignee, quantities and route were prefilled correctly.
- Updated shipment status and added a carrier confirmation. Milestone history reflected the change. The unapproved delivery order was marked `Shipment changed · Re-check`; the approved BOL retained its snapshot.
- Simulated carrier event appeared in milestone history and triggered rule processing.
- Simulated WhatsApp reply remained in its shipment-linked conversation. Calls filter opened the phone thread; a call note saved locally. No external sends occurred.
- Re-running rules after event processing created zero new duplicate tasks. Follow-up activity identified owners and shipments. Final code exposes the corresponding queue with review links.
- Created RDS-26-03047 through the form. Search by `DEMO-TRUCK-1` returned only that shipment.
- Future empty-return actual timestamp was rejected with a clear demo-clock message. A past timestamp and `DEMO-EIR-2201` resolved the return deadline.
- English/Spanish switching and dark theme were exercised. Dark Spanish control tower screenshot captured.
- At a 390px viewport, DOM inspection confirmed no document-level horizontal overflow (375px document width with scrollbar) and all seven navigation buttons available. Mobile screenshot capture failed; mobile visual QA is incomplete. Viewport override was reset.
- Reset sample data through the in-app confirmation. Initial 8/3/$1,050/2 control-tower values restored. Light English presentation screenshot captured.

Not verified: actual native print-to-PDF output, external integrations, production authentication, persistence beyond browser-local storage, real tariff calculations, background scheduling or performance under enterprise load. These are outside the prototype implementation.

## AI dashboard update

- Inspected eight sampled frames of the supplied 10.89-second reference video plus three original-resolution frames. Documented design observations and domain adaptations in DESIGN-ALIGNMENT.md.
- Both JavaScript files passed Node syntax checks. Browser error log inspection after briefing interaction returned no errors.
- At 1440px, the dashboard and persistent right-side assistant fit without horizontal page overflow. Verified active counts: 8 shipments, 3 priority deadlines, 2 stale statuses, $1,050 illustrative exposure. Status health was 6/8 = 75%; mode bars showed Ocean 5, Ground 2, Air 1.
- Deadline assistance ranked UETU5734903 (7h) and TCLU6833358 (8h) separately from the unverified EGSU2666522 date, with source links.
- Follow-up assistance inserted a carrier-specific draft with the verified terminal cutoff into the communication composer. The draft stayed unsent. Theme switching preserved the inserted draft.
- Shipment detail > Ask Copilot produced an RDS-26-02554 summary with parties, route, ETA caveat and deadline links.
- A typed readiness question for RDS-26-03039 returned the correct field checklist. Its action opened the prefilled BOL form; a generated draft retained the shipment data and watermark.
- Dashboard customization hid the documents/communication cards and restored them through Restore defaults.
- English/Spanish assistance and dark theme were exercised. A Spanish dark dashboard with source-linked deadline reasoning was captured.
- At 390px, all cards fit in the page width (375px document width with scrollbar; no page-level horizontal overflow). The shipment table remained horizontally scrollable in its own card. Mobile visual QA succeeded in this update; a full-page screenshot was saved. Navigation exposes settings as an additional mobile icon.
- Mobile settings navigation and expanded desktop navigation were exercised. An unsupported insurance-arrangement request returned the explicit local-demo limitation response rather than an invented answer or completed action.

AI responses are local templates computed from the current sample state. No external AI evaluation, accuracy benchmark, live model, carrier connection or production integration was tested or implemented.

## Royal website palette

- Read the public website's linked CSS and its declared brand tokens. Recorded exact values and application mappings in BRAND-PALETTE.md.
- Browser-computed light-theme values matched the new palette: canvas `rgb(241,245,249)`, primary button `rgb(139,197,63)` with midnight-blue `rgb(0,22,50)` text, navigation `rgb(29,112,183)` on a light-blue surface.
- Browser-computed dark-theme canvas matched Royal background `rgb(10,27,43)`; primary actions retained yellow-green with navy text and navigation used a lighter steel-blue variant.
- Opened the new-shipment dialog and verified its submit button also used the same yellow-green/navy treatment. No shipment was submitted.
- Both application JavaScript syntax checks passed; this change affects presentation styles only.

## Official ROYAL · ops artwork

- Installed the owner's supplied transparent 474 × 166 PNG byte-for-byte; verified source and deployed asset equality in the installation script.
- Removed the old reconstructed navigation mark and typed wordmark. Header and expanded navigation now display the exact supplied artwork; compact navigation and favicon use a viewport wrapper around its wave symbol.
- Browser inspection confirmed the PNG loaded at its original natural dimensions and rendered proportionally at 120 × 42 in the header. The compact SVG icon loaded at 166 × 166 and rendered at 34 × 34.
- Expanded navigation and theme switching were exercised; the full wordmark remains the supplied blue/green artwork, with a light backing in dark mode for readability.
- Updated app title to ROYAL · ops. Both JavaScript syntax checks passed.
- Earlier editable-logo download paths now contain the official raster artwork in SVG wrappers. This is documented as raster embedding, not editable vector paths.


## Shipment globe update

- Added a native WebGL Earth and canvas route overlay to Shipments, retaining the original Table view and the existing Royal shell, colors, official branding and workflows.
- Four JavaScript syntax checks passed. `node checks/globe-geometry.cjs` passed date-line routing, known spherical distance, camera projection, hemisphere occlusion, interpolation endpoints, antipodes, identical points and map coordinate bounds. Data checks cover unknown city handling, mode/delivered filtering and reduced-motion defaults.
- Desktop browser inspection reported the WebGL renderer and eight mapped active shipments. Ground showed two records; Air showed one and focused Mexico City/Chicago. Including delivered showed nine records. A search with no matches exposed a working Reset filters action. Table showed all nine original shipment rows.
- Selected El Paso/Laredo and Mexico City/Chicago routes; visual geography, labels and details matched their records. Tested keyboard arrow/zoom input, animation pause and native fullscreen entry/exit (expanded control state updated).
- Selected RDS-26-02648 and invoked contextual Copilot; the Spanish assistant summary contained its Yantian/El Paso route, owner, ETA caveat and deadline link. Open shipment from globe details opened the corresponding shipment record. RDS-26-02554's deadline action opened UETU5734903 with its source, verified cutoff, seven-hour demo horizon and two linked LCL shipments.
- Verified Spanish/dark theme visually and English/light theme earlier in this update. At 390px, the document had 375px content/scroll widths with no horizontal page overflow; cards scroll horizontally above the globe. Moved endpoint labels away from the right control rail after narrow-screen inspection.
- Browser error logs were empty during representative interactions. Navigation repeatedly disposed/recreated the globe without observed errors. No benchmark or enterprise-load claim is made.
- Simplified Canvas fallback is implemented but not visually exercised on a non-WebGL device. Live GPS, actual routes, production geocoding and tracking integrations are not connected. Route particles are explicitly illustrative.


## Sidebar refinement

- Removed the dark-theme white background from the sidebar brand button. The official transparent PNG remains unchanged. Browser-computed brand and image backgrounds were transparent in both themes.
- Introduced `--sidebar-expanded-width: 205px` for the regular desktop layout; grid tracks reserve the corresponding width and gutter. Content and header use 32px horizontal padding above 1280px. Existing compact-desktop behavior remains 174px/18px at 1280px and below; mobile retains the bottom navigation and 15px content padding at 600px and below.
- Expand/collapse now toggles the existing shell class and updates its accessible state instead of calling the full-page renderer. Added 360ms eased layout/width transitions, short label/logo fades, chevron rotation and restrained hover/press movement. Reduced-motion preferences disable transitions and movement.
- Browser measurements at the normal desktop viewport confirmed a 205px sidebar, 32px left/right content padding, and full visibility of the Spanish communication label. The live toggle retained the selected shipment and WebGL renderer, with the existing accessibility nodes preserved.
- Light/dark visuals were inspected. At 1200px the sidebar returned to the compact 174px width and 18px padding without horizontal overflow. At 390px, the bottom navigation stayed 58px tall and content padding stayed 15px; document scroll and client widths both measured 375px. Browser error log inspection was empty.
- The changed workspace JavaScript passed its Node syntax check. No new dependencies or asset transformations were required.


## Expanded logo sizing

- Applied the annotated logo button width (105.96px), height/min-height (41px), column layout and margins (7px top, 33px bottom, 32px left) to the expanded sidebar. The original transparent artwork scales proportionally within the button.
- At compact desktop widths (601–1280px), the same smaller button uses automatic horizontal margins to center within the narrower sidebar. Collapsed icon and mobile navigation rules retain their previous dimensions/visibility.
- Browser measurements at the regular desktop viewport returned 105.95px rendered width (subpixel rounding), 41px height, the exact annotated margins and column layout; the wordmark rendered proportionally at approximately 105.95 × 37.10px. Light and dark appearances were inspected. Compact-desktop centering and collapse behavior were checked.
- Added the brand button dimensions and spacing to the existing reduced-motion-aware sidebar transition so expand/collapse continues to ease between sizes. This update changes only CSS and documentation.


## Dashboard branding, sidebar alignment and globe themes

- Removed the dashboard wordmark from the heading markup and deleted its responsive display/backing rules. At 1159px the dashboard content contained zero images; the official brand remains in the sidebar.
- Eliminated the collapsed navigation gap beside zero-width labels and centered its buttons. Browser measurements at 1159px placed the brand mark, toggle, all navigation icons, settings and avatar on the sidebar's exact x=40px centreline. Expanded navigation uses a shared 20px icon column: all measured navigation/toggle/settings/avatar centres were x=42px at the compact-desktop breakpoint. Expanded wordmark is now horizontally centered as requested. The mobile-only settings button stays hidden on desktop.
- Added a light palette to the actual WebGL sphere shader and the Canvas fallback, plus themed route strokes, particles, markers, endpoint labels, map surface, controls, tooltip and legend. Light mode uses pale oceans/light land and a steel-blue selected route; dark mode retains navy/teal land and lime selection.
- Browser QA confirmed the WebGL renderer in both themes with eight active routes, no shader/runtime errors, and clearly different globe colors. Ground filtering in light mode showed two records and focused the regional route.
- At 390px, client and scroll widths both remained 375px and the bottom navigation remained 58px tall. The mobile light map rendered with its themed controls. Existing geometry/data checks and both changed JavaScript syntax checks passed.
- The fallback palette is implemented but still has not been visually tested on a browser lacking WebGL. No live-tracking or production-performance claim is made.


## Presentation workload and contained sidebar text

- Sidebar labels now use 10.5px text in the regular expanded sidebar and 10px at compact desktop widths. Width/min/max constraints and wrapping keep long translations within their grid cells. Profile text follows the same width boundary. Icon centering, logo proportions and mobile icon navigation are preserved.
- At 1159px, every measured Spanish label was inside its button; scroll and client widths matched at 100px. “Centro de comunicación” wrapped to two 13.5px lines within its 46px row. At 1480px all navigation labels fit at 10.5px. At 390px, document/client widths were both 375px, the bottom rail stayed 58px tall and all 28 active route cards remained accessible.
- Added 20 complete fictional shipments and 24 city points. The dashboard reported 29 total/28 active records with Ocean 13, Ground 9, Air 6, seven stale status follow-ups and 21/28 fresh. Existing deadline counts/rates are unchanged on fresh data.
- Globe reported 28 mapped routes using WebGL, the table contained 29 rows and the air filter contained six records. New RDS-26-03116 opened with Frankfurt/Mexico City, its carrier, 4 crates, 680 lb, owner and demo parties/reference.
- Reload kept the 29-record total. Automated migration checks passed for preserved user edits, documents, messages, resolved deadlines, duplicate prevention and colliding IDs. Fresh bootstrap retained each new sample's own departure date.
- Existing geometry/data checks and all three changed JavaScript syntax checks passed. Representative browser warning/error logs were empty. No enterprise-load benchmark or live-tracking connection is claimed.

## Motion refinement · October 19, 2026

Added coordinated page exits/entries, persistent workspace chrome and Copilot, animated panel width, dialog opacity transitions, and reduced-motion handling. The motion race checks pass alongside existing workload and globe geometry checks. Browser checks verified latest-click navigation, unsent draft retention, assistant draft handoff, and dialog reopen during a pending close. Tablet (900 px) and mobile (390 px) layouts showed no document-level horizontal overflow; the viewport override was restored. See MOTION.md for timing and responsive decisions.

## Open globe and Royal pulse artwork · October 19, 2026

Passed JavaScript syntax, globe geometry/data/selection continuity, demo workload and motion race checks. In the browser, a paused camera remained at latitude 24°, longitude −156°, zoom 1.25 after changing shipments. With rotation enabled, selection kept rotation enabled, latitude and zoom unchanged, and longitude advanced naturally rather than resetting. The scene spans the main workspace; glass instruments use 30–36 px blur. Desktop, 900 px tablet and 390 px mobile layouts were inspected, including Spanish and light/dark themes; no document-level horizontal overflow was observed. Mobile map controls remained usable and the background spans the full page height. The viewport override was restored. The original SVG illustration was inspected behind the live pulse chart.

## Communication channel colors · October 19, 2026

Browser checks confirmed distinct toolbar accents and incoming-message surfaces for all four channels in both light and dark themes; WhatsApp outgoing bubbles use the channel's strong color. All channels keeps its neutral toolbar while a selected SMS conversation retains purple. Unsent WhatsApp draft text survived switching to email and back. The 390 px Spanish mobile layout had no document-level horizontal overflow; the channel strip scrolls within its container. Channel labels and outgoing-message foreground/background pairs across all ten palettes exceeded 4.5:1, with a measured minimum of 5.17:1. No browser console errors were observed. No messages were sent or call notes created for verification.
