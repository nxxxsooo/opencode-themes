#!/usr/bin/env bash
# Mirror obsidian/<theme> to its standalone repository, which Obsidian's community list points at.
# Usage: obsidian/release.sh <opencode|cyberpunk> [--publish]
# Without --publish it only shows what would change.
set -euo pipefail

theme="${1:-}"
mode="${2:-}"
case "$theme" in opencode | cyberpunk) ;; *) echo "usage: $0 <opencode|cyberpunk> [--publish]" >&2; exit 2 ;; esac
case "$mode" in "" | --publish) ;; *) echo "unknown option: $mode" >&2; exit 2 ;; esac

root="$(git -C "$(dirname "$0")" rev-parse --show-toplevel)"
repo="nxxxsooo/obsidian-$theme-theme"
source="obsidian/$theme"

if [ -n "$(git -C "$root" status --porcelain -- "$source")" ]; then
  echo "commit the changes in $source first" >&2
  exit 1
fi

work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
git clone --quiet "https://github.com/$repo.git" "$work/repo"
git -C "$work/repo" rm -rq .
git -C "$root" archive "HEAD:$source" | tar -x -C "$work/repo"
git -C "$work/repo" add -A

version="$(node -p 'JSON.parse(require("fs").readFileSync(process.argv[1], "utf8")).version' "$work/repo/manifest.json")"
released=no
if git -C "$work/repo" rev-parse -q --verify "refs/tags/$version" >/dev/null; then released=yes; fi

git -C "$work/repo" --no-pager diff --cached --stat
echo "$repo: version $version, already released: $released"

if [ "$released" = yes ] && ! git -C "$work/repo" diff --cached --quiet "$version" -- theme.css manifest.json; then
  echo "theme.css or manifest.json changed since $version; raise the version in $source/manifest.json" >&2
  exit 1
fi
[ "$mode" = --publish ] || { echo "preview only; add --publish to push"; exit 0; }

if ! git -C "$work/repo" diff --cached --quiet; then
  git -C "$work/repo" commit --quiet -m "Sync from opencode-themes $(git -C "$root" rev-parse --short HEAD)"
  git -C "$work/repo" push --quiet origin HEAD:main
fi
if [ "$released" = no ]; then
  gh release create "$version" "$work/repo/theme.css" "$work/repo/manifest.json" \
    --repo "$repo" --target "$(git -C "$work/repo" rev-parse HEAD)" --title "$version" --generate-notes
fi
