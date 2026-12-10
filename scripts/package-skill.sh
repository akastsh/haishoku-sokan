#!/usr/bin/env bash
# Builds dist/haishoku-sokan.zip, the skill as Claude's Settings → Capabilities → Skills
# takes it: one folder named after the skill, with SKILL.md at its top.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf dist && mkdir -p dist
(cd skills && zip -qr ../dist/haishoku-sokan.zip haishoku-sokan -x '*.DS_Store')
unzip -l dist/haishoku-sokan.zip
