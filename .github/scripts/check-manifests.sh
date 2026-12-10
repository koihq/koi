#!/usr/bin/env bash
# Checks the plugin, extension and registry manifests that Release Please versions.
set -euo pipefail

cd "$(dirname "$0")/../.."

version="$(tr -d '[:space:]' < VERSION)"
failed=0

fail() {
  echo "$1" >&2
  failed=1
}

for file in .claude-plugin/marketplace.json .agents/plugins/marketplace.json mcp.json glama.json; do
  jq empty "$file" || fail "$file is not valid JSON"
done

for file in server.json plugin.json gemini-extension.json skills/.claude-plugin/plugin.json; do
  if ! found="$(jq -r .version "$file")"; then
    fail "$file is not valid JSON"
  elif [[ "$found" != "$version" ]]; then
    fail "$file has version $found, VERSION has $version"
  fi
done

# The MCP registry rejects a description over 100 characters.
description_length="$(jq -r '.description | length' server.json)"
if (( description_length > 100 )); then
  fail "server.json description has $description_length characters; the registry allows 100"
fi

exit "$failed"
