<p align="center">
  <img src="obsidian/opencode/screenshot.png" alt="OpenCode Themes" width="600" />
</p>

<h1 align="center">OpenCode Themes</h1>

<p align="center">
  <strong>Terminal-inspired dark themes for <a href="https://obsidian.md">Obsidian</a>, <a href="https://typora.io">Typora</a>, <a href="https://ghostty.org">Ghostty</a>, and <a href="https://github.com/earendil-works/pi">Pi</a>.</strong><br/>
  Plus <a href="#opencode-daruma">Daruma</a>, dark and light, for OpenCode itself.<br/>
  Deep blacks · Precise contrast · Built for focus.
</p>

<p align="center">
  <a href="https://mjshao.fun/opencode-themes/"><img src="https://img.shields.io/badge/🌐_Landing_Page-Visit-8a6cc4?style=flat-square" alt="Landing Page" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/nxxxsooo/opencode-themes?style=flat-square&color=5fd4bb" alt="License" /></a>
  <a href="https://github.com/nxxxsooo/opencode-themes/stargazers"><img src="https://img.shields.io/github/stars/nxxxsooo/opencode-themes?style=flat-square&color=f0a830" alt="Stars" /></a>
</p>

---

## Design Philosophy

> Write in the dark. Focus on the code.

OpenCode Themes bring the terminal to your writing tools — deep blacks, precise contrast, and a palette tuned for extended reading and writing sessions. Inspired by [OpenCode](https://github.com/sst/opencode) and [Ghostty](https://ghostty.org) terminal aesthetics.

---

## Editors

| Editor | Status | Source |
|--------|--------|--------|
| <img src="https://img.shields.io/badge/Obsidian-d19af8?style=flat-square&logo=obsidian&logoColor=white" /> | ✅ Published to Community Themes | [`obsidian/`](obsidian/): OpenCode and Cyberpunk |
| <img src="https://img.shields.io/badge/Typora-5fd4bb?style=flat-square" /> | ✅ Ready | [`typora/`](typora/) |
| <img src="https://img.shields.io/badge/Ghostty-fab283?style=flat-square" /> | ✅ Ready | [`ghostty/`](ghostty/) |
| <img src="https://img.shields.io/badge/Pi-5c9cf5?style=flat-square" /> | ✅ Ready | [`pi/`](pi/) |
| <img src="https://img.shields.io/badge/OpenCode-ff6a3d?style=flat-square" /> | ✅ Ready: Daruma in three variants, dark and light | [`opencode/`](opencode/) |

---

## Color Palette

| | Element | Hex | Role |
|---|---------|-----|------|
| 🟠 | **Primary / Cursor** | `#fab283` | Links, cursor, primary actions |
| 🟣 | **Accent** | `#9d7cd8` | Headings, keywords |
| 🔵 | **Secondary** | `#5c9cf5` | Lists, focused states |
| 🟢 | **Green** | `#7fd88f` | Strings, success |
| 🟡 | **Yellow** | `#e5c07b` | Emphasis, warnings |
| 🟠 | **Orange** | `#f5a742` | Strong text, numbers |
| 🔴 | **Red** | `#e06c75` | Errors, deletions |
| 🩵 | **Cyan** | `#56b6c2` | Operators, tags, info |
| ⬛ | **Background** | `#0a0a0a` | Deep black base |
| ◼️ | **Panel** | `#141414` | Secondary surfaces |
| ⬜ | **Text** | `#eeeeee` | High contrast foreground |

---

## Features

#### ⌨️ Terminal-First Design
Color scheme derived from OpenCode/Ghostty terminal — feels native to developers.

#### 👁️ High Contrast
`#eeeeee` on `#0a0a0a` — optimized for readability in dark environments.

#### 📝 Full Syntax Highlighting
Complete token coverage — keywords, strings, functions, properties, operators all precisely colored.

#### 🖨️ Print Ready (Typora)
Clean light export for PDF and print output.

#### 🀄 CJK Optimized
PingFang SC / Noto Sans SC for beautiful Chinese/Japanese/Korean text.

---

## Installation

### Obsidian

**From Community Themes:**

1. Open **Settings** → **Appearance** → **Themes**
2. Click **Manage** → **Browse**
3. Search for `OpenCode`
4. Click **Install and use**

**Manual:**

1. Download `theme.css` and `manifest.json` from the [latest release](https://github.com/nxxxsooo/obsidian-opencode-theme/releases/latest)
2. Create folder: `{vault}/.obsidian/themes/OpenCode/`
3. Place both files in the folder
4. Enable in **Settings** → **Appearance** → **Themes**

### Typora

1. Download [`opencode.css`](typora/opencode.css)
2. Open Typora → **Preferences** → **Appearance** → **Open Theme Folder**
3. Copy `opencode.css` into the theme folder
4. Restart Typora and select **OpenCode** from the theme menu

### Ghostty

1. Download [`OpenCode`](ghostty/OpenCode)
2. Copy it into your Ghostty user themes folder:
   ```bash
   mkdir -p ~/.config/ghostty/themes
   cp OpenCode ~/.config/ghostty/themes/OpenCode
   ```
3. Add this to `~/.config/ghostty/config`:
   ```conf
   theme = dark:OpenCode,light:Aura
   ```
4. Reload Ghostty with `Cmd + Shift + ,` or restart it.

### Pi

1. Download [`opencode.json`](pi/opencode.json)
2. Copy it into Pi's global themes folder:
   ```bash
   mkdir -p ~/.pi/agent/themes
   cp opencode.json ~/.pi/agent/themes/opencode.json
   ```
3. Open `/settings` in Pi and select `opencode`, or set `"theme": "opencode"` in `~/.pi/agent/settings.json`

To try it without installing:

```bash
pi --theme ./pi/opencode.json
```

### OpenCode: Daruma

![Daruma Lime, Daruma and Daruma Indigo in the OpenCode desktop app, dark and light](opencode/preview.png)

A theme for OpenCode itself, in three variants. Each has a dark and a light mode. The captures above are from the desktop app.

| Theme | Dark | Light |
|-------|------|-------|
| **Daruma Lime** (`daruma-lime`) | Violet ink, hot pink links, lime buttons and list selection | Near white with lime selection and ink buttons |
| **Daruma** (`daruma`) | Indigo ink with orange accents | White with orange selection |
| **Daruma Indigo** (`daruma-indigo`) | Deep blue with lime buttons | White with lime selection |

The TUI and the desktop app load themes separately, so install the one you use.

**TUI**

```bash
mkdir -p ~/.config/opencode/themes
for t in daruma daruma-lime daruma-indigo; do
  curl -fsSL https://raw.githubusercontent.com/nxxxsooo/opencode-themes/main/opencode/tui/$t.json -o ~/.config/opencode/themes/$t.json
done
```

Restart OpenCode, run `/themes` and select one. To update, run the same commands again and restart.

**Desktop app** (uses the experimental GUI plugin API, contract 1.22)

1. Clone this repository.
2. Add the absolute path of its `opencode/gui` folder to `plugins` in `~/.config/opencode/opencode.jsonc`:
   ```jsonc
   "plugins": ["/path/to/opencode-themes/opencode/gui"]
   ```
3. Enable the **Daruma** plugin when the app asks, then select a theme in **Settings** → **Appearance** → **Theme**.

To update, run `git pull` in the clone. The app asks to enable the plugin again because its file changed.

**Known limits**

- An agent with its own `color` in your OpenCode config keeps that colour, whatever the theme. Check that it reads on the input area: a lime agent colour nearly disappears on Daruma Lime light.
- In Daruma Lime dark, the TUI draws the description on a selected dialog row in pale lavender on lime (1.58:1), for example in the agent picker.

To change colors, edit `palette` in `opencode/build.mjs` and run `node opencode/build.mjs`. It regenerates both themes and fails if Daruma Lime dark text drops below its contrast ratios.

### 🤖 For AI Agents (One-liner)

```bash
# Obsidian
VAULT="$(find ~/Library/Application\ Support/obsidian -name '.obsidian' -maxdepth 3 2>/dev/null | head -1)" && \
mkdir -p "$VAULT/themes/OpenCode" && \
curl -sL https://raw.githubusercontent.com/nxxxsooo/obsidian-opencode-theme/main/theme.css -o "$VAULT/themes/OpenCode/theme.css" && \
curl -sL https://raw.githubusercontent.com/nxxxsooo/obsidian-opencode-theme/main/manifest.json -o "$VAULT/themes/OpenCode/manifest.json" && \
echo "✅ Obsidian OpenCode theme installed"

# Typora
TYPORA_THEMES="$(find ~/Library/Application\ Support/abnerworks.Typora/themes -maxdepth 0 2>/dev/null || echo '')" && \
[ -n "$TYPORA_THEMES" ] && \
curl -sL https://raw.githubusercontent.com/nxxxsooo/opencode-themes/main/typora/opencode.css -o "$TYPORA_THEMES/opencode.css" && \
echo "✅ Typora OpenCode theme installed"

# Ghostty
mkdir -p "$HOME/.config/ghostty/themes" && \
curl -sL https://raw.githubusercontent.com/nxxxsooo/opencode-themes/main/ghostty/OpenCode -o "$HOME/.config/ghostty/themes/OpenCode" && \
grep -q '^theme = ' "$HOME/.config/ghostty/config" 2>/dev/null \
  && perl -0pi -e 's/^theme = .*$/theme = dark:OpenCode,light:Aura/m' "$HOME/.config/ghostty/config" \
  || printf '\ntheme = dark:OpenCode,light:Aura\n' >> "$HOME/.config/ghostty/config" && \
echo "✅ Ghostty OpenCode theme installed"

# Pi
mkdir -p "$HOME/.pi/agent/themes" && \
curl -sL https://raw.githubusercontent.com/nxxxsooo/opencode-themes/main/pi/opencode.json -o "$HOME/.pi/agent/themes/opencode.json" && \
echo "✅ Pi OpenCode theme installed — select opencode in /settings"
```

> macOS paths shown. On Linux/Windows, adjust vault/theme folder paths accordingly.

---

## Typography

| Element | Font |
|---------|------|
| Body text | PingFang SC, system sans-serif |
| Code | JetBrains Mono, Fira Code, Cascadia Code |
| Display (web) | Space Grotesk |

> **Tip**: Install [JetBrains Mono](https://www.jetbrains.com/lp/mono/) for the best code block experience.

---

## Repository Structure

```
opencode-themes/
├── obsidian/           # Obsidian themes
│   ├── opencode/       # OpenCode
│   ├── cyberpunk/      # Cyberpunk
│   └── release.sh      # Mirrors a theme to its own repository
├── typora/             # Typora theme
│   ├── opencode.css    # Main theme stylesheet
│   └── opencode/       # Asset folder (fonts/images)
├── ghostty/            # Ghostty terminal theme
│   └── OpenCode        # Ghostty user theme file
├── pi/                 # Pi coding agent theme
│   └── opencode.json   # Complete Pi TUI color mapping
├── opencode/           # Daruma, a theme for OpenCode itself
│   ├── build.mjs       # Palette and generator
│   ├── tui/            # TUI theme files
│   └── gui/            # Desktop app plugin
├── website/            # Landing page
│   └── index.html      # Static site for GitHub Pages
└── README.md
```

---

## Credits

- Terminal aesthetic from [OpenCode](https://github.com/sst/opencode)
- Font rendering tuned for [Ghostty](https://ghostty.org)
- Daruma builds on [Dracula](https://draculatheme.com) and its light counterpart, Alucard
- Pi theme format from [Pi](https://github.com/earendil-works/pi)
- README format inspired by [Bloom Theme](https://github.com/webkubor/typora-Bloom-theme)

---

## License

[MIT](LICENSE) © [nxxxsooo](https://github.com/nxxxsooo)
