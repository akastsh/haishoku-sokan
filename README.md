# Haishoku Sōkan for AI agents

[![mcptry](https://mcptry.com/badge/com.haishokusokan/haishoku-sokan)](https://mcptry.com/servers/com.haishokusokan/haishoku-sokan)

Sanzō Wada's color combinations, ready for your interface. Ask your AI for "a calm palette for my habit-tracker app" or "colors that go with our brand orange #e0732c", and it finds palettes from Wada's *A Dictionary of Color Combinations* (348 palettes) and its Vol. 2 (233 palettes), recommends three, and puts the one you choose into your project as CSS variables, a Tailwind CSS v4 theme or design tokens, with light and dark modes.

This repository holds:

- **A skill**, [`skills/haishoku-sokan`](skills/haishoku-sokan/SKILL.md). It tells the AI how to find, recommend and apply palettes, and how to credit them.
- **The Haishoku Sōkan MCP server**, connected for you by the plugin: `https://www.haishokusokan.com/api/mcp` (Streamable HTTP, no sign-in, read-only). It searches palettes and returns them in any format. The skill works without it, from the site's public JSON, but searches better with it.

Browse every palette at [haishokusokan.com](https://www.haishokusokan.com).

## Install

### Claude Code

```
/plugin marketplace add akastsh/haishoku-sokan
/plugin install haishoku-sokan@haishoku-sokan
```

Or from a terminal: `claude plugin marketplace add akastsh/haishoku-sokan && claude plugin install haishoku-sokan@haishoku-sokan`.

### Claude (web, desktop and mobile)

1. Add the server: open [Haishoku Sōkan in Claude's directory](https://claude.ai/directory/haishoku-sokan) and choose **Connect**. Or add it yourself under **Settings → Connectors → Add custom connector**, with the URL `https://www.haishokusokan.com/api/mcp`.
2. Add the skill: download `haishoku-sokan.zip` from the [latest release](https://github.com/akastsh/haishoku-sokan/releases/latest) and upload it in **Settings → Capabilities → Skills**.

### Codex and the ChatGPT desktop app

```
codex plugin marketplace add akastsh/haishoku-sokan
```

Then open the Plugins Directory (`/plugins` in Codex), choose the Haishoku Sōkan marketplace and install the plugin.

### VS Code and GitHub Copilot

Run **Chat: Install Plugin from Source** from the Command Palette and enter `https://github.com/akastsh/haishoku-sokan`. Plugins need the `chat.plugins.enabled` setting.

### Cursor

```
git clone https://github.com/akastsh/haishoku-sokan ~/.cursor/plugins/local/haishoku-sokan
```

Then reload Cursor. Team admins can instead import the repository into a team marketplace.

### Antigravity

```
agy plugin install https://github.com/akastsh/haishoku-sokan
```

### Gemini CLI

```
gemini extensions install https://github.com/akastsh/haishoku-sokan
```

### Any other agent

Add the skill with [`skills`](https://skills.sh):

```
npx skills add akastsh/haishoku-sokan
```

And add the MCP server in your app's settings: `https://www.haishokusokan.com/api/mcp`, Streamable HTTP, no sign-in.

## Use

Just ask. For example:

- "Suggest a calm, accessible palette for my habit-tracker app."
- "Find palettes that work with our brand color #e0732c."
- "I need light and dark mode colors for a dashboard. Earthy, not too saturated."
- "Apply palette I-012 to this project."

The server also offers two prompts, `choose_palette` and `apply_palette`, which Claude Code and VS Code list as slash commands (in Claude Code, `/mcp__plugin_haishoku-sokan_haishoku-sokan__choose_palette`).

## Paper

The Haishoku Sōkan component for [Paper](https://paper.design) is on this repository's [`paper` branch](https://github.com/akastsh/haishoku-sokan/tree/paper/paper): pick any of the 581 palettes in its Props panel, then add its tokens, UI kit and style guide pages to the file with one command. With the desktop app open and Node.js 22:

```
git clone -b paper --depth 1 https://github.com/akastsh/haishoku-sokan haishoku-sokan-paper
cd haishoku-sokan-paper
node paper/install.mjs "<Paper file address>"
```

[Its README](https://github.com/akastsh/haishoku-sokan/blob/paper/paper/README.md) has the rest.

## Credit

The Wada colors in every palette are unchanged and credited to Sanzō Wada, color combinations from 1933, and numbered as in *A Dictionary of Color Combinations* and its Vol. 2 (`II-` palettes). The interface colors, tints, contrast checks and readings are derived by Haishoku Sōkan from each palette's own colors; they are not Wada's. Derived values are dedicated to the public domain under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The Wada color data comes from the [`dictionary-of-colour-combinations`](https://github.com/mattdesl/dictionary-of-colour-combinations) package (compiled by Dain M. Blodorn Kim, corrected by Matt DesLauriers) and the [`sanzo-color`](https://github.com/wassilyevich/sanzo-color) package (compiled by wassilyevich), both under the MIT license.

## Privacy

The skill runs in your AI app and sends nothing by itself. When the AI uses the server or reads the palette files, www.haishokusokan.com receives ordinary web requests:

- **MCP server.** No sign-in and no cookies. For each tool call the site records the tool, whether it succeeded (with the kind of error and the HTTP status when it didn't), how long it took, the client's name and version, the protocol version, the `X-Anthropic-Client` header, the first word of the user agent and, for `get_palette`, the palette's number and volume. It never records the rest of what was asked or the result.
- **Pages and palette files.** When an AI agent that names itself in its user agent (such as Claude-User or ChatGPT-User) fetches a page or file, the site records the agent's name, its full user agent, the page's address, the request method, the referring site and the IP address the request came from.

These records go to PostHog, for the site's own statistics. The full privacy policy, including the website's own analytics, is at https://www.haishokusokan.com/privacy, and the terms of use at https://www.haishokusokan.com/terms.

## Maintaining

This repository holds only what installs: the skill, the plugin manifests, and the MCP Registry entry. The Paper component and its commands, on the `paper` branch, are built from the site's repository. The skill's evals and build scripts live with the site, beside the MCP server, and the site serves the skill over MCP from a pinned copy, so a change to the skill here is pulled there again.

## License

The skill and manifests are under the [MIT license](LICENSE). The palette data keeps the credit and terms above.
