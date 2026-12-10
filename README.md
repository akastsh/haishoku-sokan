# Haishoku Sōkan for AI agents

[![mcptry](https://mcptry.com/badge/com.haishokusokan/haishoku-sokan)](https://mcptry.com/servers/com.haishokusokan/haishoku-sokan)

Sanzō Wada's colour combinations, ready for your interface. Ask your AI for "a calm palette for my habit-tracker app" or "colours that go with our brand orange #e0732c", and it finds palettes from Wada's *A Dictionary of Color Combinations* (348 palettes) and its Vol. 2 (233 palettes), recommends three, and puts the one you choose into your project as CSS variables, a Tailwind CSS v4 theme or design tokens, with light and dark modes.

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

1. Add the server: **Settings → Connectors → Add custom connector**, with the URL `https://www.haishokusokan.com/api/mcp`.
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
- "Find palettes that work with our brand colour #e0732c."
- "I need light and dark mode colours for a dashboard. Earthy, not too saturated."
- "Apply palette #012 to this project."

The server also offers two prompts, `choose_palette` and `apply_palette`, which Claude Code and VS Code list as slash commands (in Claude Code, `/mcp__plugin_haishoku-sokan_haishoku-sokan__choose_palette`).

## Credit

The Wada colours in every palette are unchanged and credited to Sanzō Wada, *A Dictionary of Color Combinations*, and *A Dictionary of Color Combinations Vol. 2* for `II-` palettes. The interface colours, tints, contrast checks and readings are derived by Haishoku Sōkan from each palette's own colours; they are not Wada's. Derived values are dedicated to the public domain under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The Wada colour data comes from the [`dictionary-of-colour-combinations`](https://github.com/mattdesl/dictionary-of-colour-combinations) package (compiled by Dain M. Blodorn Kim, corrected by Matt DesLauriers) and the [`sanzo-color`](https://github.com/wassilyevich/sanzo-color) package (compiled by wassilyevich), both under the MIT licence.

## Privacy

The skill runs in your AI app and sends nothing by itself. When the AI uses the server or reads the palette files, www.haishokusokan.com receives ordinary web requests:

- **MCP server.** No sign-in and no cookies. For each tool call the site records the tool, whether it succeeded (with the kind of error and the HTTP status when it didn't), how long it took, the client's name and version, the protocol version, the `X-Anthropic-Client` header, the first word of the user agent and, for `get_palette`, the palette's number and volume. It never records the rest of what was asked or the result.
- **Pages and palette files.** When an AI agent that names itself in its user agent (such as Claude-User or ChatGPT-User) fetches a page or file, the site records the agent's name, its full user agent, the page's address, the request method, the referring site and the IP address the request came from.

These records go to PostHog, for the site's own statistics. The full privacy policy, including the website's own analytics, is at https://www.haishokusokan.com/privacy, and the terms of use at https://www.haishokusokan.com/terms.

## Evals

`evals/` holds cases for [`claude plugin eval`](https://code.claude.com/docs/en/plugin-evals): plain requests that never name Haishoku Sōkan, an apply case on a small Tailwind project, an attribution trap and a request the skill should ignore. `evals/check-answers.mjs` then checks each answer against the real palette data.

```
claude plugin eval . --mocks off --allow-tools "mcp__plugin_haishoku-sokan_haishoku-sokan__*" WebFetch Write Edit --scaffold --keep-temp --json evals/results/mcp.json
node evals/check-answers.mjs evals/results/mcp.json
```

Without `--mocks off` and the MCP tools, the server isn't started and the skill works from the public JSON alone:

```
claude plugin eval . --allow-tools WebFetch Write Edit --scaffold --keep-temp --json evals/results/json.json
node evals/check-answers.mjs evals/results/json.json
```

Each case also runs without the plugin, as a baseline.

## Maintaining

- `node scripts/build-palette-lists.mjs` rewrites the skill's two palette lists (`references/palettes-volume-*.md`) from the site's indexes. Wada's colours don't change, so this is needed only if the site's data does.
- `bash scripts/package-skill.sh` builds `dist/haishoku-sokan.zip` for Claude's skill upload, attached to each release.
- The site serves the skill over MCP from a pinned copy; after changing the skill here, the site's repository pulls it again.

## Licence

The skill, manifests and evals are under the [MIT licence](LICENSE). The palette data keeps the credit and terms above.
