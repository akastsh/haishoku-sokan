#!/usr/bin/env bash
# A small Tailwind CSS v4 project with placeholder colours.
set -euo pipefail
mkdir -p src
cat > package.json <<'JSON'
{ "name": "tea-shop", "private": true, "dependencies": { "tailwindcss": "^4.1.0" } }
JSON
cat > src/app.css <<'CSS'
@import "tailwindcss";

/* Colours: placeholders until we pick a palette. */
@theme {
  --color-page: #ffffff;
  --color-ink: #111111;
  --color-brand: #3366ff;
}
CSS
cat > src/Header.html <<'HTML'
<header class="bg-page text-ink"><a class="bg-brand text-white px-4 py-2" href="/shop">Shop teas</a></header>
HTML
