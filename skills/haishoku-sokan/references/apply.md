# Applying a palette

With the Haishoku Sōkan tools, `get_palette` returns the finished export: use it as is. Without them, build the same shape from the palette's JSON file (`interfaceColors`). The examples use palette `#012` (Isabella Color, Green Blue).

## Names

Each Wada colour's `id` names its variables: `isabella-color`, `green-blue`. The neutral roles are `background`, `surface`, `border`, `border-strong`, `text`, `text-muted`. Each colour has `<id>` (the fill), `<id>-on`, `<id>-ui`, `<id>-text` and `<id>-subtle`. If the project namespaces its variables, add its prefix (`--hs-background`).

## Header

Start every file with this comment. It credits the Wada colours and marks everything else as derived:

```css
/*
 * Haishoku Sōkan palette #012
 * Wada colors (Isabella Color, Green Blue) are unchanged,
 * from Sanzō Wada, A Dictionary of Color Combinations.
 * Every value except the Wada colors is derived by Haishoku Sōkan from this
 * palette and is not a Wada color. Derived values: CC0 1.0, no credit required.
 */
```

For a Volume 2 palette, write "A Dictionary of Color Combinations Vol. 2".

## CSS custom properties

Light values on `:root`, dark values for the dark preference unless the page chose light, and again for an explicit dark choice:

```css
:root {
  color-scheme: light;
  --background: #faf6f1;
  --surface: #fffdfa;
  --border: #e1ddd7;
  --border-strong: #968e82;
  --text: #241e14;
  --text-muted: #696257;
  --isabella-color: #c5a56e;
  --isabella-color-on: #120f0b;
  --isabella-color-ui: #a98a54;
  --isabella-color-text: #856731;
  --isabella-color-subtle: #ffeccd;
  /* …the same five for green-blue */
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    color-scheme: dark;
    /* interfaceColors.dark values */
  }
}

:root[data-theme="dark"] {
  color-scheme: dark;
  /* interfaceColors.dark values again */
}
```

If the project already switches themes another way (a `.dark` class, `data-mode`), use its selector instead of `data-theme`.

## Tailwind CSS v4

Write the CSS variables above, then expose them to Tailwind in `@theme inline`, so `bg-surface`, `text-text-muted` and `bg-green-blue text-green-blue-on` work and follow dark mode:

```css
@theme inline {
  --color-background: var(--background);
  --color-surface: var(--surface);
  --color-border: var(--border);
  --color-border-strong: var(--border-strong);
  --color-text: var(--text);
  --color-text-muted: var(--text-muted);
  --color-isabella-color: var(--isabella-color);
  --color-isabella-color-on: var(--isabella-color-on);
  --color-isabella-color-ui: var(--isabella-color-ui);
  --color-isabella-color-text: var(--isabella-color-text);
  --color-isabella-color-subtle: var(--isabella-color-subtle);
}
```

Put it in the stylesheet that has `@import "tailwindcss"`. Tailwind v3 projects (`tailwind.config.js`) take the same variables under `theme.extend.colors`.

## Design tokens (W3C format)

Group the Wada colours, the light roles and the dark roles, with `$type: "color"`. Give each Wada colour a `$description` that credits Wada, and each derived role one that says it is derived by Haishoku Sōkan and is not a Wada colour.

## Native apps

- **SwiftUI:** one colour set per role in the asset catalogue, with Any and Dark appearances from `light` and `dark`.
- **Android (Compose or XML):** `values/colors.xml` and `values-night/colors.xml`, or the light and dark colour schemes.
- **Flutter:** two `ColorScheme`s, or a `ThemeExtension` for the per-colour variants.

Keep the role names, and put the header's credit in a comment beside them.

## Mapping roles

Match what the project already has before adding anything:

| Project role | Palette role |
| --- | --- |
| page background | `background` |
| cards, panels, inputs | `surface` |
| dividers, input borders | `border`; strong outlines `border-strong` |
| body text | `text`; secondary `text-muted` |
| primary button | the first Wada colour's fill, its label in `-on` |
| links, coloured text | `-text` of the chosen colour |
| focus rings, icons, chart strokes | `-ui` |
| badges, highlighted rows | `-subtle` background with `text` or `-text` |

The first Wada colour is the palette's most prominent; the order is Wada's. Use the others for accents and states. Don't invent colours the palette lacks. If the project needs a red for errors and the palette has none, keep the project's existing error colour and say so.
