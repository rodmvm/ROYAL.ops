# Responsive workspace

`dist/responsive-workspace.css` owns the device adaptations and loads last. `dist/responsive-workspace.js` adds modal assistant behavior, phone conversation navigation, labelled table cards, and viewport sizing for on-screen keyboards. It does not rebuild the globe on resize.

| Width | Layout |
| --- | --- |
| Up to 767px | Five labelled bottom destinations, More dialog for documents/rules/settings, single-column content, labelled shipment cards, full-screen workflow dialogs and Copilot, list-to-conversation navigation. |
| 768–1199px | Fixed labelled tablet rail, two-column dashboard, split communication hub, assistant side sheet. Portrait globe stacks map/routes/details; landscape at 1024px and above compares routes beside the map. |
| 1200–1439px | Desktop navigation with full-width content; Copilot remains a modal side sheet. |
| 1440px and above | Desktop navigation and docked assistant. |

Buttons used on touch layouts have 44px minimum target heights. Text inputs use 16px type on narrow layouts. Dialogs track `visualViewport`, use dynamic viewport units, and account for safe-area insets. Copilot modal mode locks background interaction, supports Escape and focus cycling, and restores focus on dismissal. Automatic resize dismissal does not save over the desktop preference.

Table headers become visible field labels on cards below 1024px; fields are retained. Filters and route carousels scroll inside their own containers. Phone communication threads have a back action, and carrier contact links open the corresponding conversation directly.

## Verification

Browser review covered all seven main pages at 768px, with additional portrait/landscape checks at 320, 390, 667, 820, 1024, 1180 and 1440px. Checked English and Spanish, light and dark themes, background locking and Escape dismissal, phone document forms, More navigation, conversation back navigation, and desktop-to-tablet assistant behavior. Measured page widths stayed within the viewport on reviewed screens. Browser previews are not physical-device certification.

Existing workload, globe geometry/data/selection continuity, and interrupted navigation checks pass:

```
node checks/demo-workload.cjs
node checks/globe-geometry.cjs
node checks/workspace-motion.cjs
```
