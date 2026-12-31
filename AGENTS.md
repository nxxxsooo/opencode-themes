# opencode-themes

## Overview
Monorepo for OpenCode-branded themes across multiple editors and terminals. Contains Obsidian, Typora, Ghostty, and website themes all synced to the OpenCode TUI default palette.

## Architecture
```
opencode-themes/
├── obsidian/          # Obsidian themes: opencode/, cyberpunk/, release.sh
├── typora/            # Typora theme
│   ├── opencode.css
│   └── opencode/      # (empty, placeholder for font assets)
├── ghostty/           # Ghostty terminal theme
│   └── OpenCode       # Ghostty user theme file
├── pi/                # Pi coding agent theme
│   └── opencode.json  # Complete Pi TUI semantic color mapping
├── opencode/          # Daruma theme for OpenCode itself; build.mjs generates tui/ and gui/
├── website/           # Landing page / showcase
└── README.md
```

## Key Files
- `typora/opencode.css` — Typora dark theme
- `ghostty/OpenCode` — Ghostty terminal theme
- `pi/opencode.json` — Pi coding agent TUI theme
- CSS download URL: `https://raw.githubusercontent.com/nxxxsooo/opencode-themes/main/typora/opencode.css`

## Patterns & Conventions
- `opencode/` (Daruma) uses the mjshao palette on a Dracula/Alucard base. Edit `opencode/build.mjs`, never the generated `tui/daruma.json` or `gui/init.ts`
- All other themes derive from OpenCode TUI palette: primary=#fab283, accent=#9d7cd8, secondary=#5c9cf5
- Obsidian themes are edited only in `obsidian/<theme>/`. Raise the version in `manifest.json`, commit, preview with `obsidian/release.sh <theme>`, then add `--publish` to push the mirror and create its release
- Cyberpunk keeps its own neon palette, not the OpenCode one
- Typora theme submitted to official gallery via PR to typora/theme.typora.io (PR #460, 2026-03-23)
- Ghostty theme can be installed to `~/.config/ghostty/themes/OpenCode` and activated via `theme = dark:OpenCode,light:Aura`
- Pi theme can be installed to `~/.pi/agent/themes/opencode.json` and selected as `opencode` in `/settings`

## Related Repos
- `obsidian-opencode-theme`, `obsidian-cyberpunk-theme` — mirrors that Obsidian's community list points at; never edit them directly

## Resolved Issues
- v1.3.0: Full palette realignment from Tokyo Night to OpenCode TUI default (opencode.json)
- Typora opencode.css rewritten as proper dark theme with complete palette
