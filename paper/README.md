# Haishoku Sōkan for Paper

A [Paper](https://paper.design) component for building interface color systems from Sanzō Wada's palettes: 581 palettes and 184 colors, color combinations from the 1930s. Pick a palette, and your agent adds its tokens to the file and draws its style guide: a cover, the palette, a UI kit and the tokens, each in Light and Dark.

Wada's colors are unchanged and credited to him. The interface colors (backgrounds, surfaces, text, borders and the tints of each color) are derived by Haishoku Sōkan from each palette alone.

## You need

- Paper's desktop app, with the file you want to use open
- Node.js 22 or later

## Install

```sh
git clone -b paper --depth 1 https://github.com/akastsh/haishoku-sokan haishoku-sokan-paper
cd haishoku-sokan-paper
node paper/install.mjs "https://app.paper.design/file/<your file>"
```

Use your file's address from Paper's address bar. The component appears on the page in view. To update it, run `git pull` and the command again; your settings stay.

## Pick a palette

Select the component and set **Palette** in the Props panel: 1 to 348 are Volume I's palettes, 349 to 581 Volume II's. **Theme** switches Light and Dark.

## Add the tokens and the style guide

Ask your agent to "apply this palette", or run:

```sh
node paper/apply.mjs "https://app.paper.design/file/<your file>"
```

It reads the component's Palette and Theme, writes the palette's colors as Paper tokens (`--color-background`, `--color-ui-primary` and the rest, with `--color-dark-` copies for Dark), and draws the style guide to the right of the component. If the file already has a page named “Haishoku Sōkan”, the style guide goes there. Run it again after choosing another palette and the tokens update. The guide stays with its UI kit, even if you apply a palette from another page.

`kit.mjs draw` now draws the UI kit with Paper components for buttons, tags, order rows and cards. A file with the earlier kit keeps it until you run `node paper/kit.mjs draw <fileId>`.

Choose **Medium** or **Large** for a button with a label. Turn on **Icon only** for a square button. Match **Sits on** to the card’s **Background**. Dark primary and dark support cards keep neutral outlines for contrast. On Pale accent, use a solid button.

To move an order row, select it and press the up or down arrow key. In Paper, dropping a row on another puts it inside. After you change a placed card’s **Background**, choose its new secondary text color under **Selection colors** and set **Sits on** for each button inside.

The [Haishoku Sōkan MCP server](https://www.haishokusokan.com) gives agents the same palettes and the UI kit (`get_palette`, `get_ui_kit`) without a clone.
