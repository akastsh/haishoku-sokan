# Haishoku Sōkan palette data

Every file is public JSON, served with `Access-Control-Allow-Origin: *`. Links inside the files always point at `https://www.haishokusokan.com`.

## Labels and addresses

| Label | Volume | Page | JSON |
| --- | --- | --- | --- |
| `I-012` | 1 (`I-001`–`I-348`) | `/palettes/12` | `/palettes/12.json` |
| `II-037` | 2 (`II-001`–`II-233`) | `/palettes/v2/37` | `/palettes/v2/37.json` |

Drop the leading zeros in addresses. `I-012` and `II-012` are different palettes; the older `#012` still reads as `I-012`.

## Indexes: `/palettes.json` and `/palettes/v2.json`

About 120 KB and 105 KB, one palette per line: more than many fetch tools return whole. `palettes-volume-1.md` and `palettes-volume-2.md`, beside this file, list the same palettes and Wada colors in about 27 KB each.

```json
{
  "count": 348,
  "palettes": [
    {
      "number": 12,
      "label": "I-012",
      "size": 2,
      "url": "https://www.haishokusokan.com/palettes/12",
      "json": "https://www.haishokusokan.com/palettes/12.json",
      "wadaColors": [
        { "id": "isabella-color", "name": "Isabella Color", "hex": "#c5a56e" },
        { "id": "green-blue", "name": "Green Blue", "hex": "#099197" }
      ]
    }
  ]
}
```

`wadaColors` are in Wada's order, the first the most prominent. The indexes also carry `source`, `license` and `notes`, which say how the colors are credited.

## One palette: `/palettes/N.json` and `/palettes/v2/N.json`

- `label`, `number`, `size`, `url`, and `volume: 2` in Volume 2.
- `wadaColors`: each Wada color's `id`, `name`, `hex` and the book's `cmyk`. Unchanged, Sanzō Wada's.
- `interfaceColors.light` and `interfaceColors.dark`, derived by Haishoku Sōkan:
  - `neutral`: `background`, `surface`, `border`, `borderStrong`, `text`, `textMuted`.
  - `colors`: one entry per Wada color, by `color` id: `fill` (the Wada color itself), `onFill` (text on that fill), `ui` (borders, icons and controls, at least 3:1), `text` (text in that hue, at least 4.5:1 on background, surface and subtle) and `subtle` (a tint for quiet backgrounds).
- `pairs`: the contrast of each pair of Wada colors as printed, with `wcag`, `apca` and `level`: `text` (at least 4.5:1), `ui` (at least 3:1) or `decorative`.
- `targets`: the standard used, WCAG 2.2 AA.

```json
"interfaceColors": {
  "light": {
    "neutral": { "background": "#faf6f1", "surface": "#fffdfa", "border": "#e1ddd7", "borderStrong": "#968e82", "text": "#241e14", "textMuted": "#696257" },
    "colors": [
      { "color": "isabella-color", "fill": "#c5a56e", "onFill": "#120f0b", "ui": "#a98a54", "text": "#856731", "subtle": "#ffeccd" }
    ]
  }
}
```

## Reading a palette by eye

To match a request without the search tool, judge each candidate's Wada colors: hue (red, orange, yellow, green, teal, blue, purple, pink, brown, gray), lightness and saturation. "Calm" usually means muted or light colors, "bold" vivid ones, "earthy" browns, olives and ochres. For a brand color, prefer palettes with a Wada color close to it in hue and lightness. These readings are yours, not Wada's.
