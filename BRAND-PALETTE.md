# Royal Dynamic palette alignment

Verified October 19, 2026 against the public website at https://www.royal-dynamic.com/ and its linked stylesheet:
https://cdn.prod.website-files.com/60d6a6b6a20746aa724df0e9/css/royaldynamic.webflow.shared.b98a91ed0.css

The site's `:root` tokens include:

| Website token | Value | Application use |
|---|---|---|
| midnight-blue | `#001632` | Primary ink, shipment-pulse background, sent-message surfaces |
| background | `#0A1B2B` | Dark-theme canvas |
| midnight-blue-2 | `#132433` | Dark-theme panels |
| royal-dark | `#0B1321` | Brand dark token |
| steel-blue | `#1D70B7` | Navigation, links, charts, gauge and information states |
| yellow-green | `#8BC53F` | Primary buttons and pulse-chart accents |
| slate-grey | `#546681` | Secondary text in the light theme |
| dark-magenta | `#90278E` | Royal Copilot identity |
| orange | `#FFB607` | Warning family, adapted to readable foreground/background variants |
| red | `#EC1C24` | Urgency family, adapted to readable foreground/background variants |

The site's `.sg-button-standard` and `.button-download` use yellow-green backgrounds with midnight-blue text. The app follows that treatment for primary actions. It retains the dashboard layout and assistance interactions, with a white/blue-gray light theme and a navy dark theme. Operational status colors remain labeled and distinct. Lighter/darker supporting shades are application adaptations, not additional claimed website tokens.

`dist/royal-brand.css` centralizes the brand treatment after the layout stylesheet. It supersedes the earlier sage/purple demonstration palette while preserving semantic warning, urgency and confirmation distinctions.
