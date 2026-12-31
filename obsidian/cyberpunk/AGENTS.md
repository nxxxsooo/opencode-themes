# obsidian-cyberpunk-theme

## Overview
Cyberpunk neon theme for Obsidian. Ported from channingwalton's Typora Cyberpunk theme with intense neon glow, grid backgrounds, glitch effects.

## Architecture
Single-file theme: `theme.css` + `manifest.json`. No build step.

## Key Files
- `theme.css` — All styles (CSS variables + rules)
- `manifest.json` — Theme metadata and version

## Patterns & Conventions
- CSS variables declared in `.theme-dark {}` block (lines 16-254)
- Style rules organized by section with `═══` comment headers
- Colors: cyan (#00f5ff), pink (#ff006e), purple (#b300ff), green (#39ff14), yellow (#ffed00)
- Font: Rajdhani (Google Fonts import) + PingFang SC fallback

## Deployment
- **Source**: `obsidian/cyberpunk/` in `opencode-themes`; the `obsidian-cyberpunk-theme` repository is a mirror written by `obsidian/release.sh`
- Test in a throwaway vault: copy `theme.css` and `manifest.json` to `.obsidian/themes/Cyberpunk/`
- Obsidian installs from the GitHub Release whose tag equals the manifest version (bare, `1.1.1`): attach `theme.css` and `manifest.json`

## Resolved Issues
- **v1.1.0**: Sidebar collapse/expand cumulative indentation shift. Root cause: `transition: all` on nav items caused Obsidian JS to read mid-animation `padding-inline-start` values and accumulate them. Fix: explicit transition properties only.
- **v1.1.0**: Active nav item `border-left: 3px` caused layout shift. Fix: `box-shadow: inset 3px 0 0`.
- **v1.1.1**: Property names no longer look like input boxes; tag and inline code colors match between reading view and live preview.
