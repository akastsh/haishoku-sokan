---
name: haishoku-sokan
description: Choose and apply color palettes for apps, websites and designs from Sanzō Wada's A Dictionary of Color Combinations (581 palettes), with light and dark interface colors derived by Haishoku Sōkan. Use when someone asks for a color palette, color scheme, theme colors, brand or accent colors, or light and dark mode colors for an interface, or names a Haishoku Sōkan or Wada palette (I-012, II-037) to add to a project as CSS variables, a Tailwind CSS v4 theme or design tokens.
license: MIT
compatibility: Works best with the Haishoku Sōkan MCP server (https://www.haishokusokan.com/api/mcp). Without it, needs web access to www.haishokusokan.com.
metadata:
  homepage: https://www.haishokusokan.com
  version: 1.0.0
---

# Haishoku Sōkan palettes

Haishoku Sōkan turns Sanzō Wada's color combinations from 1933 into interface palettes, numbered as in *A Dictionary of Color Combinations*: 348 palettes from Volume 1 (`I-001` to `I-348`) and 233 from Volume 2 (`II-001` to `II-233`). Each palette has Wada's colors, unchanged, plus light and dark interface colors that Haishoku Sōkan derives from that palette alone: background, surface, borders, text, and for each Wada color an `on` (text on the fill), `ui`, `text` and `subtle` variant, all checked for contrast.

Use this skill to find palettes that fit what someone is making, recommend a few, and put the chosen one into their project.

## Find palettes

**When the Haishoku Sōkan tools are available** (`find_palettes`, `get_palette`, `list_palettes`, `list_colours`), use them. Turn the request into `find_palettes` filters:

- a brand or reference color → `near` (hex)
- "like I-012" or "something like this palette" → `similar_to`
- a mood → `tone` (`light`, `dark`, `muted`, `vivid`) and `temperature` (`warm`, `cool`, `mixed`)
- color families → `hues` (up to three of `red`, `orange`, `yellow`, `green`, `teal`, `blue`, `purple`, `pink`, `brown`, `neutral`)
- readable text in the palette's own colors → `text_pair: true`
- a number of colors → `min_colours`, `max_colours`
- a named Wada color → `colour`

If nothing matches, drop the least important filter and search again.

**Without the tools**, shortlist from the complete lists in this skill, then read each candidate's JSON from the site (no sign-in, open to any client):

- [references/palettes-volume-1.md](references/palettes-volume-1.md) (`I-001` to `I-348`) and [references/palettes-volume-2.md](references/palettes-volume-2.md) (`II-001` to `II-233`): every palette on one line, with its Wada colors by name and hex. Read both in full before choosing; they are the whole collection.
- `https://www.haishokusokan.com/palettes/12.json` (palette `I-012`) and `https://www.haishokusokan.com/palettes/v2/37.json` (palette `II-037`): one palette with its interface colors and contrast pairs.

Choose by reading the hex values against what was asked, then read each candidate's own file before recommending it. The site's indexes (`/palettes.json`, `/palettes/v2.json`) hold the same palettes but are over 100 KB, more than many fetch tools return whole. [references/data.md](references/data.md) describes the files. If the person will pick palettes often, mention once that connecting the server (`https://www.haishokusokan.com/api/mcp`) gives better search; don't wait for it.

## Recommend

Recommend three palettes unless asked for a different number. For each give:

- the label (`I-012`, `II-037`) and its page (`https://www.haishokusokan.com/palettes/12`, `https://www.haishokusokan.com/palettes/v2/37`)
- its Wada colors by name and hex
- one sentence on why it fits
- its strongest text pair, or that it has none, so text uses the derived text colors

Whenever the answer mentions the light and dark interface colors, say in the same sentence that Haishoku Sōkan derived them; never let them read as Wada's. Then ask which one to use. If the person already named a palette, skip to applying it.

## Apply

1. **Find how the project defines colors.** Tailwind CSS v4 (`@import "tailwindcss"`, `@theme`) → `tailwind`. A design-token pipeline (`tokens.json`, Style Dictionary, Tokens Studio) → `tokens`. Other web projects → `css`. Native apps (SwiftUI, Android, Flutter) → `json`, translated to the platform's color assets.
2. **Get the palette in that format.** With the tools, call `get_palette` with the label and format (and `prefix` when the project namespaces its variables: `prefix: "hs"` gives `--hs-background`). Without them, build the same output from the palette's JSON file as [references/apply.md](references/apply.md) shows.
3. **Put it where the colors live**, keeping the export's header comment: it credits the Wada colors.
4. **Map the project's roles to the palette's roles.** Background, surface, borders, text, muted text, primary and accent colors, and the text on each fill. Use the palette's roles rather than inventing colors, and keep both light and dark modes.
5. **Report** the files changed and each role you mapped, in a short table.

## Paper

For a design in [Paper](https://paper.design), the desktop app must be open with the file. The commands are on the `paper` branch of https://github.com/akastsh/haishoku-sokan. Clone it once with `git clone -b paper --depth 1 https://github.com/akastsh/haishoku-sokan haishoku-sokan-paper` and run them from that folder. They need Node.js 22 and nothing else.

- **To add the Haishoku Sōkan component to a file**, run `node paper/install.mjs "<Paper file address>"`. It places the component on the page in view; the person picks a palette in its Props panel.
- **When the file has the component and the person asks to apply its palette**, run `node paper/apply.mjs "<Paper file address>"`. It reads the component's palette and theme, writes the palette's colors as Paper tokens and draws the cover, the palette page, the UI kit and the tokens pages beside the component, in Light and Dark. Running it again after the palette changes updates them.
- **Without the component**, use `get_palette` with `format: "tokens"` for the colors and `get_ui_kit` for the UI kit drawn with them, and write those into the file with Paper's own tools.

## Rules

- **One palette at a time.** Everything shown or applied comes from that palette's own colors. Never mix palettes or add colors from elsewhere.
- **Credit Wada for his colors only.** Wada's colors are unchanged and credited to Sanzō Wada, color combinations from 1933. Every interface color, tint, step, hue family, tone and temperature is derived by Haishoku Sōkan and is never Wada's.
- **Exact values only.** Quote every hex exactly as that palette's data gives it, attached to that palette. Never round, average or invent a value, and never describe one value as shared by several palettes.
- **Text must pass contrast.** Put text on a fill in its `on` color, colored text in the `text` variant, and borders and icons in the `ui` variant. Pairs of Wada colors as printed often don't pass; use one for text only when its pair says `level: "text"`.
- **Labels are per volume.** `I-012` and `II-012` are different palettes. Older `#012` labels still work and mean `I-012`.
