# Workspace motion

Screen navigation fades out for 160 ms, then fades the destination in over 300 ms. Navigation is interruptible; the latest destination wins. A synchronous filter, search, or theme update cancels any pending route change, so an older destination cannot overwrite it. Local view changes fade in for 220 ms; typing does not trigger that fade.

The sidebar, top bar, Copilot composer, and assistant history remain mounted. Copilot uses an always-present third grid track (0 to 322 px, 294 px at compact desktop widths, 360 px on wide screens), with a 440 ms resize and an opacity fade. At 1000 px and below it follows the existing fixed panel layout; mobile retains the bottom navigation. Toggling Copilot does not rebuild or reset the WebGL globe. Closed panels are inert and hidden from assistive technology. Draft text and chat scroll are preserved.

Dialogs fade in for 260 ms and out for 180 ms. Replacement dialogs are inserted synchronously so existing form focus and validation keep working. A generation check prevents an older close animation from removing a newer dialog. Dialogs stay above Copilot throughout the fade. Dashboard card slide/stagger entrances and button position jumps are removed.

All transitions use opacity and a restrained cubic-bezier(.4,0,.2,1). Reduced-motion preferences disable both CSS transitions and JavaScript animation latency; hidden documents also skip JavaScript fades. Keyboard navigation moves focus to the destination heading after the transition. Interrupted exits restore content interaction.

Validation: node checks/workspace-motion.cjs covers competing navigation requests, interrupted exits, immediate reduced-motion navigation, and dialog replacement during close. Browser checks covered rapid navigation, Copilot draft retention and reopen, assistant draft handoff, dialog close/reopen, tablet and mobile layouts, and globe/table filters. This is functional verification, not a frame-rate benchmark.
