---
name: haishoku-sokan
description: Choose and apply colour palettes for apps, websites and designs from Sanzō Wada's A Dictionary of Color Combinations (581 palettes), with light and dark interface colours derived by Haishoku Sōkan. Use when someone asks for a colour palette, colour scheme, theme colours, brand or accent colours, or light and dark mode colours for an interface, or names a Haishoku Sōkan or Wada palette (#012, II-037) to add to a project as CSS variables, a Tailwind CSS v4 theme or design tokens.
license: MIT
compatibility: Works best with the Haishoku Sōkan MCP server (https://www.haishokusokan.com/api/mcp). Without it, needs web access to www.haishokusokan.com.
metadata:
  homepage: https://www.haishokusokan.com
  version: 1.0.0
---

# Haishoku Sōkan palettes

Haishoku Sōkan turns the colour combinations in Sanzō Wada's *A Dictionary of Color Combinations* into interface palettes: 348 palettes from Volume 1 (`#001` to `#348`) and 233 from Volume 2 (`II-001` to `II-233`). Each palette has Wada's colours, unchanged, plus light and dark interface colours that Haishoku Sōkan derives from that palette alone: background, surface, borders, text, and for each Wada colour an `on` (text on the fill), `ui`, `text` and `subtle` variant, all checked for contrast.

Use this skill to find palettes that fit what someone is making, recommend a few, and put the chosen one into their project.

## Find palettes

**When the Haishoku Sōkan tools are available** (`find_palettes`, `get_palette`, `list_palettes`, `list_colours`), use them. Turn the request into `find_palettes` filters:

- a brand or reference colour → `near` (hex)
- "like #012" or "something like this palette" → `similar_to`
- a mood → `tone` (`light`, `dark`, `muted`, `vivid`) and `temperature` (`warm`, `cool`, `mixed`)
- colour families → `hues` (up to three of `red`, `orange`, `yellow`, `green`, `teal`, `blue`, `purple`, `pink`, `brown`, `neutral`)
- readable text in the palette's own colours → `text_pair: true`
- a number of colours → `min_colours`, `max_colours`
- a named Wada colour → `colour`

If nothing matches, drop the least important filter and search again.

**Without the tools**, shortlist from the complete lists in this skill, then read each candidate's JSON from the site (no sign-in, open to any client):

- [references/palettes-volume-1.md](references/palettes-volume-1.md) (`#001` to `#348`) and [references/palettes-volume-2.md](references/palettes-volume-2.md) (`II-001` to `II-233`): every palette on one line, with its Wada colours by name and hex. Read both in full before choosing; they are the whole collection.
- `https://www.haishokusokan.com/palettes/12.json` (palette `#012`) and `https://www.haishokusokan.com/palettes/v2/37.json` (palette `II-037`): one palette with its interface colours and contrast pairs.

Choose by reading the hex values against what was asked, then read each candidate's own file before recommending it. The site's indexes (`/palettes.json`, `/palettes/v2.json`) hold the same palettes but are over 100 KB, more than many fetch tools return whole. [references/data.md](references/data.md) describes the files. If the person will pick palettes often, mention once that connecting the server (`https://www.haishokusokan.com/api/mcp`) gives better search; don't wait for it.

## Recommend

Recommend three palettes unless asked for a different number. For each give:

- the label (`#012`, `II-037`) and its page (`https://www.haishokusokan.com/palettes/12`, `https://www.haishokusokan.com/palettes/v2/37`)
- its Wada colours by name and hex
- one sentence on why it fits
- its strongest text pair, or that it has none, so text uses the derived text colours

Whenever the answer mentions the light and dark interface colours, say in the same sentence that Haishoku Sōkan derived them; never let them read as Wada's. Then ask which one to use. If the person already named a palette, skip to applying it.

## Apply

1. **Find how the project defines colours.** Tailwind CSS v4 (`@import "tailwindcss"`, `@theme`) → `tailwind`. A design-token pipeline (`tokens.json`, Style Dictionary, Tokens Studio) → `tokens`. Other web projects → `css`. Native apps (SwiftUI, Android, Flutter) → `json`, translated to the platform's colour assets.
2. **Get the palette in that format.** With the tools, call `get_palette` with the label and format (and `prefix` when the project namespaces its variables: `prefix: "hs"` gives `--hs-background`). Without them, build the same output from the palette's JSON file as [references/apply.md](references/apply.md) shows.
3. **Put it where the colours live**, keeping the export's header comment: it credits the Wada colours.
4. **Map the project's roles to the palette's roles.** Background, surface, borders, text, muted text, primary and accent colours, and the text on each fill. Use the palette's roles rather than inventing colours, and keep both light and dark modes.
5. **Report** the files changed and each role you mapped, in a short table.

## Rules

- **One palette at a time.** Everything shown or applied comes from that palette's own colours. Never mix palettes or add colours from elsewhere.
- **Credit Wada for his colours only.** Wada's colours are unchanged and credited to Sanzō Wada, *A Dictionary of Color Combinations* (and its Vol. 2 for `II-` palettes). Every interface colour, tint, step, hue family, tone and temperature is derived by Haishoku Sōkan and is never Wada's.
- **Exact values only.** Quote every hex exactly as that palette's data gives it, attached to that palette. Never round, average or invent a value, and never describe one value as shared by several palettes.
- **Text must pass contrast.** Put text on a fill in its `on` colour, coloured text in the `text` variant, and borders and icons in the `ui` variant. Pairs of Wada colours as printed often don't pass; use one for text only when its pair says `level: "text"`.
- **Labels are per volume.** `#012` and `II-012` are different palettes.
