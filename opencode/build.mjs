// Generates the TUI theme, the GUI plugin theme and the preview from one palette.
// Structure follows Dracula (dark) and Alucard (light); colours come from the mjshao tokens.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const here = dirname(fileURLToPath(import.meta.url))
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) =>
  "#" + rgb(a).map((v, i) => Math.round(v + (rgb(b)[i] - v) * t).toString(16).padStart(2, "0")).join("")

// side: desktop sidebar in light mode, panel when absent. select: selected rows in the desktop app, hover: hovered rows. button: main desktop buttons, with onButton text. code: code blocks. syntax: reduced code colours, everything else uses rest. accent: headings and links. fill: buttons, with onFill text. focus: thin lines, dots and icons.
export const variants = [
  {
    id: "daruma", name: "Daruma",
    palette: {
      dark: {
        bg: "#1a1147",
        panel: "#120b36",
        high: "#4a2fae",
        max: "#6243d6",
        deep: "#0d0729",
        text: "#fff6ea",
        muted: "#b9aee6",
        strongText: "#ffffff",
        red: "#ff5c7a",
        orange: "#ff7a45",
        yellow: "#ffd24d",
        green: "#4dea8c",
        lime: "#c9f13d",
        cyan: "#5ce1ff",
        blue: "#8fa8ff",
        purple: "#b99aff",
        pink: "#ff80c8",
        fill: "#ff6a3d",
        onFill: "#14103a",
        border: "#46349a",
        addBg: "#0d4a3a",
        delBg: "#5c1046",
        accent: "#ff7a45",
        focus: "#ff6a3d",
      },
      light: {
        bg: "#ffffff",
        panel: "#f7f5f3",
        high: "#ffc4a8",
        max: "#ff9a70",
        deep: "#fbfaf9",
        text: "#14103a",
        muted: "#453c60",
        strongText: "#0c0928",
        red: "#cc0033",
        orange: "#bf3600",
        yellow: "#805000",
        green: "#00703a",
        lime: "#3c6a00",
        cyan: "#006682",
        blue: "#1f45e0",
        purple: "#6a1fe0",
        pink: "#c00070",
        fill: "#ff6a3d",
        onFill: "#14103a",
        border: "#e4dfda",
        addBg: "#c8f5b0",
        delBg: "#ffc9d2",
        accent: "#4a1fd6",
        focus: "#4a1fd6",
        side: "#f7f5f3",
        select: "#ff8a5e",
      },
    },
  },
  {
    id: "daruma-lime", name: "Daruma Lime",
    palette: {
      dark: {
        bg: "#1a1634",
        panel: "#221d44",
        high: "#46309f",
        max: "#5a3fe0",
        deep: "#120f27",
        text: "#fcfaff",
        muted: "#b7b0da",
        strongText: "#ffffff",
        red: "#ff6b81",
        orange: "#ff9a5c",
        yellow: "#ffd35c",
        green: "#4de8a0",
        lime: "#c9f13d",
        cyan: "#62e0f5",
        blue: "#8fb4ff",
        purple: "#b7a2ff",
        pink: "#ff8ac8",
        fill: "#c9f13d",
        onFill: "#14150f",
        border: "#362f68",
        addBg: "#103d2c",
        delBg: "#4d1c2a",
        accent: "#ff9ecb",
        focus: "#c9f13d",
        select: "#5b36e6",
        hover: "#2a2453",
        code: "#13102a",
        button: "#c9f13d",
        onButton: "#14150f",
        syntax: { keyword: "#ff9ecb", string: "#c9f13d", function: "#ff9a5c", rest: "#dfdaf6" },
        // The TUI draws agent labels with step 400 of these hues, also on the violet composer.
        brightLabels: true,
      },
      light: {
        bg: "#fafaf7",
        panel: "#f1f1ec",
        high: "#dcf77f",
        max: "#c9f13d",
        deep: "#f5f5f1",
        text: "#28263a",
        muted: "#5a586c",
        strongText: "#14121f",
        red: "#cc0033",
        orange: "#bf3600",
        yellow: "#805000",
        green: "#00703a",
        lime: "#3c6a00",
        cyan: "#006682",
        blue: "#1f45e0",
        purple: "#6a1fe0",
        pink: "#c00070",
        fill: "#c9f13d",
        onFill: "#14103a",
        border: "#dcdcd4",
        addBg: "#b8f5c8",
        delBg: "#ffc9d2",
        accent: "#4a1fd6",
        focus: "#4a1fd6",
        side: "#f1f1ec",
        select: "#c9f13d",
        hover: "#e6e6df",
        code: "#f5f5f1",
        button: "#14121f",
        onButton: "#c9f13d",
        syntax: { keyword: "#4a1fd6", string: "#00703a", function: "#bf3600", rest: "#3f3d52" },
      },
    },
  },
  {
    id: "daruma-indigo", name: "Daruma Indigo",
    palette: {
      dark: {
        bg: "#10123e",
        panel: "#0a0b2c",
        high: "#2a3ad0",
        max: "#4a5cf5",
        deep: "#070820",
        text: "#f6f7ff",
        muted: "#b0b6e8",
        strongText: "#ffffff",
        red: "#ff5c7a",
        orange: "#ff7a45",
        yellow: "#ffd24d",
        green: "#4dea8c",
        lime: "#c9f13d",
        cyan: "#5ce1ff",
        blue: "#8fa8ff",
        purple: "#b99aff",
        pink: "#ff8a5c",
        fill: "#c9f13d",
        onFill: "#14103a",
        border: "#2f389c",
        addBg: "#0a4a48",
        delBg: "#561044",
        accent: "#9db0ff",
        focus: "#c9f13d",
      },
      light: {
        bg: "#ffffff",
        panel: "#f5f5f8",
        high: "#cfd8ff",
        max: "#a9b8ff",
        deep: "#fafafc",
        text: "#14103a",
        muted: "#3a3b66",
        strongText: "#0c0928",
        red: "#cc0033",
        orange: "#bf3600",
        yellow: "#805000",
        green: "#00703a",
        lime: "#3c6a00",
        cyan: "#006682",
        blue: "#1f45e0",
        purple: "#6a1fe0",
        pink: "#b83400",
        fill: "#c9f13d",
        onFill: "#14103a",
        border: "#dddde6",
        addBg: "#b8f5c8",
        delBg: "#ffc9d2",
        accent: "#1c33e6",
        focus: "#1c33e6",
        side: "#f5f5f8",
        select: "#c9f13d",
      },
    },
  },
]

const lum = (h) => {
  const v = rgb(h).map((x) => x / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]
}
const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m)
  return +((x + 0.05) / (y + 0.05)).toFixed(2)
}
const HUES = ["red", "orange", "yellow", "green", "cyan", "blue", "purple"]
// The bright 400 step is the hue itself, or its light tint where the hue is under 4.5:1 on high.
const label = (p, c) => (contrast(c, p.high) >= 4.5 ? c : mix(c, p.strongText, 0.35))

const scale = (p, c) =>
  Object.fromEntries([
    ["100", mix(c, p.strongText, 0.35)], ["200", c],
    ...[0.16, 0.32, 0.46, 0.6, 0.72, 0.83, 0.92].map((t, i) => [String((i + 3) * 100), mix(c, p.bg, t)]),
  ])

const syntax = (p) => {
  const { keyword, string, function: fn, rest } = p.syntax ?? {}
  return {
    keyword: keyword ?? p.pink, operator: rest ?? p.pink, function: fn ?? p.lime, string: string ?? p.yellow,
    number: rest ?? p.purple, type: rest ?? p.cyan, property: rest ?? p.cyan,
  }
}

const tuiSyntax = (p) => {
  const { property, ...rest } = syntax(p)
  return rest
}

const mode = (p) => ({
  hue: {
    gray: {
      100: p.strongText, 200: p.text, 300: mix(p.text, p.muted, 0.5), 400: p.muted, 500: p.max,
      600: p.high, 700: p.panel, 800: p.bg, 900: p.deep,
    },
    ...Object.fromEntries(HUES.map((h) => [h, { ...scale(p, p[h]), ...(p.brightLabels && source.base.categorical.includes(h) && { 400: label(p, p[h]) }) }])),
    accent: "$hue.cyan", interactive: scale(p, p.accent), neutral: "$hue.gray",
  },
  text: { action: { primary: { $focused: p.onFill }, destructive: { base: p.bg } } },
  background: { action: { primary: { $hovered: p.hover ?? p.high, $focused: p.fill }, secondary: { $hovered: p.hover ?? p.high } } },
  border: { base: p.border },
  scrollbar: { base: p.focus },
  diff: {
    background: { added: p.addBg, removed: p.delBg },
    lineNumber: { text: p.muted, background: { added: p.addBg, removed: p.delBg } },
  },
  syntax: p.syntax ? tuiSyntax(p) : { keyword: p.pink, operator: p.pink, function: p.lime, number: p.purple },
  markdown: { linkText: p.pink, imageText: p.pink, code: p.lime, strong: p.yellow },
})

const source = JSON.parse(readFileSync(join(here, "dracula-base.json"), "utf8"))
const tui = ({ light, dark }) => ({ $schema: source.$schema, base: source.base, light: mode(light), dark: mode(dark) })

const gui = (p, dark) => {
  const a = dark ? "alpha-light" : "alpha-dark"
  const state = (c) => ({ bg: mix(c, p.bg, 0.86), fg: c, border: mix(c, p.bg, 0.6) })
  const states = { info: state(p.purple), success: state(p.green), danger: state(p.red), warning: state(p.yellow) }
  const v2Overrides = {
    "background-bg-base": p.bg, "background-bg-deep": dark ? p.deep : p.side ?? p.panel,
    "background-bg-layer-01": dark ? mix(p.bg, p.high, 0.18) : p.code ?? mix(p.bg, p.panel, 0.35), "background-bg-layer-02": p.high,
    "background-bg-layer-03": mix(p.high, p.max, 0.5), "background-bg-layer-04": p.max,
    "background-bg-accent": p.fill, "background-bg-code-path": mix(p.accent, p.bg, 0.86),
    "text-text-base": p.text, "text-text-muted": p.muted, "text-text-faint": mix(p.muted, p.bg, 0.2),
    "text-text-accent": p.accent, "text-text-accent-hover": mix(p.accent, p.strongText, 0.3),
    "text-text-code-accent": p.accent, "text-text-code-path": p.accent,
    "icon-icon-base": p.text, "icon-icon-muted": p.muted, "icon-icon-faint": mix(p.muted, p.bg, 0.5),
    "icon-icon-accent": p.accent, "icon-icon-accent-hover": mix(p.accent, p.strongText, 0.3),
    "border-border-base": `${a}-10`, "border-border-muted": `${a}-8`, "border-border-strong": `${a}-20`,
    "border-border-focus": p.focus,
    "agent-plan-solid": p.cyan, "agent-build-solid": p.accent, "agent-explore-solid": p.yellow,
    "agent-review-solid": p.green, "agent-writer-solid": p.pink,
  }
  if (p.select) Object.assign(v2Overrides, { "overlay-simple-overlay-hover": p.hover ?? p.select + "59", "overlay-simple-overlay-pressed": p.select })
  if (p.button) Object.assign(v2Overrides, {
    "background-bg-contrast": p.button, "background-bg-icon-button-contrast": p.button, "background-bg-accent": p.button,
    "text-text-contrast": p.onButton, "icon-icon-contrast": p.onButton,
  })
  const sx = syntax(p)
  for (const [name, s] of Object.entries(states))
    for (const part of ["bg", "fg", "border"]) v2Overrides[`state-${part}-${name}`] = s[part]
  return {
    palette: {
      neutral: p.bg, ink: p.text, primary: p.fill, success: p.green, warning: p.yellow, error: p.red,
      info: p.purple, accent: p.accent, interactive: p.accent, diffAdd: p.green, diffDelete: p.red,
    },
    overrides: {
      "text-stronger": p.strongText, "text-strong": p.text, "text-base": p.text, "text-weak": p.muted,
      "background-stronger": p.code ?? p.panel, "surface-raised-stronger-non-alpha": p.high,
      "surface-raised-base-hover": p.hover ?? p.high, "icon-interactive-base": p.focus,
      "syntax-comment": p.muted, "syntax-string": sx.string, "syntax-keyword": sx.keyword, "syntax-primitive": sx.function,
      "syntax-property": sx.property, "syntax-type": sx.type, "syntax-constant": sx.number,
      "syntax-punctuation": p.muted, "syntax-operator": sx.operator, "syntax-regexp": p.text,
      "syntax-info": p.cyan, "syntax-variable": p.text, "syntax-diff-add": p.green, "syntax-diff-delete": p.red,
    },
    v2Overrides,
  }
}
const guiThemes = variants.map(({ id, name, palette }) => ({ id, name, light: gui(palette.light, false), dark: gui(palette.dark, true) }))

mkdirSync(join(here, "tui"), { recursive: true })
mkdirSync(join(here, "gui"), { recursive: true })
for (const { id, palette } of variants) writeFileSync(join(here, `tui/${id}.json`), JSON.stringify(tui(palette), null, 2) + "\n")
writeFileSync(
  join(here, "gui/init.ts"),
  `import plugin from "@opencode/plugin"\n\n// Generated by ../build.mjs.\nconst themes = ${JSON.stringify(guiThemes, null, 2)}\n\nexport default plugin.defineWindow((ctx) => {\n  for (const theme of themes) ctx.AddTheme(theme)\n})\n`,
)
writeFileSync(
  join(here, "gui/plugin.toml"),
  `id = "daruma"\nname = "Daruma"\nversion = "0.1.0"\ncontract = "1.22"\nentry = "init.ts"\ndescription = "Dracula and Alucard retuned to the mjshao palette"\n`,
)

for (const { id, palette } of variants) for (const [mode, p] of Object.entries(palette)) {
  const name = `${id} ${mode}`
  const fg = ["text", "muted", "accent", ...HUES, "lime", "pink"]
  for (const bg of ["bg", "panel", "high"])
    console.log(name, bg, fg.map((f) => `${f} ${contrast(p[f], p[bg])}`).join("  "))
  console.log(name, "onFill", contrast(p.onFill, p.fill), "add", contrast(p.green, p.addBg), "del", contrast(p.red, p.delBg))
}

// Daruma Lime dark fails the build below these ratios.
const checkDark = (p) => {
  const need = (role, fg, bg, floor = 4.5) => {
    if (contrast(fg, bg) >= floor) return
    console.error(`FAIL daruma-lime dark ${role}: ${fg} on ${bg} = ${contrast(fg, bg)}`)
    process.exitCode = 1
  }
  const composer = mix(p.bg, p.high, 0.18)
  for (const bg of [p.bg, p.deep, p.panel, p.code, composer]) {
    need("text", p.text, bg)
    need("muted", p.muted, bg)
    need("link", p.accent, bg)
    for (const c of Object.values(p.syntax)) need("code", c, bg)
    for (const h of [...HUES, "lime", "pink"]) need(h, p[h], bg)
    need("focus", p.focus, bg, 3)
  }
  for (const bg of [p.select, p.hover, p.high]) need("text", p.text, bg)
  need("muted", p.muted, p.high)
  need("button", p.onButton, p.button)
  need("onFill", p.onFill, p.fill)
  need("diff add", p.green, p.addBg)
  need("diff del", p.red, p.delBg)
  const { hue } = mode(p)
  for (const h of source.base.categorical) for (const bg of [p.bg, p.high]) need(`agent label ${h}`, hue[h][400], bg)
}
checkDark(variants.find(({ id }) => id === "daruma-lime").palette.dark)

const out = process.argv[2]
if (out) {
  const { palette } = variants.find(({ id }) => id === (process.argv[3] ?? "daruma"))
  const code = `<i class=c>// 计算本周剩余额度</i>\n<i class=k>export function</i> <i class=f>remaining</i>(used: <i class=t>number</i>) {\n  <i class=k>const</i> label <i class=k>=</i> <i class=s>"本周额度"</i>\n  <i class=k>return</i> { label, left: <i class=n>100</i> <i class=k>-</i> used }\n}`
  const diff = `<div class=del>- const theme = "dracula"</div><div class=add>+ const theme = "daruma"</div>`
  const card = (n) => `<section class="${n}"><h2>TUI · ${n === "dark" ? "Daruma" : "Amurad"}</h2><div class=tui><main><div class=user>把主题换成我的个人配色</div><p><b class=h># 配色方案</b></p><p>以 <i class=f>Dracula</i> 为基准，<i class=l>个人站色板</i>替换强调色。</p><pre>${code}</pre>${diff}<p><i class=ok>✓ 通过</i>  <i class=warn>! 警告</i>  <i class=err>✗ 错误</i>  <i class=c>次要文字</i></p><div class=input><b class=h>Build</b> <i class=c>Claude Opus 5.6</i></div></main><aside><b>会话</b><div class=sel>个人主题</div><div>额度检查</div><div class=c>博客封面</div></aside></div></section><section class="${n}"><h2>GUI · ${n === "dark" ? "Daruma" : "Amurad"}</h2><div class=gui><aside><b>Designs</b><div class=gsel>个人主题</div><div>额度检查</div><div class=c>博客封面</div></aside><main><div class=bubble>把主题换成我的个人配色</div><h3>配色方案</h3><p>以 Dracula 为基准，<i class=l2>个人站色板</i>替换强调色。</p><pre>${code}</pre>${diff}<div class=composer><span class=c>输入消息</span><button>发送</button></div></main></div></section>`
  const vars = Object.entries(palette).map(([n, p]) => `.${n}{${Object.entries({ ...p, ...Object.fromEntries(Object.entries(syntax(p)).map(([k, v]) => [`s-${k}`, v])) }).map(([k, v]) => `--${k}:${v}`).join(";")}}`).join("\n")
  writeFileSync(out, `<!doctype html><html lang=zh-CN><meta charset=utf-8><meta name=viewport content="width=device-width"><title>Daruma · OpenCode 主题预览</title><style>
${vars}
*{box-sizing:border-box}body{margin:0;display:grid;grid-template-columns:1fr 1fr;font:14px/1.6 "Avenir Next","PingFang SC",sans-serif}
section{background:var(--deep);color:var(--text);padding:20px}h2{font-size:13px;margin:0 0 10px;color:var(--muted)}i{font-style:normal}
.tui,.gui{display:flex;background:var(--bg);border:1px solid var(--border);min-height:460px}.gui{border-radius:12px;overflow:hidden}.gui aside{background:var(--side,var(--panel))}main{flex:1;padding:18px;min-width:0}
.tui,.tui pre,pre{font-family:Menlo,"PingFang SC",monospace;font-size:13px}aside{width:150px;padding:18px 12px;background:var(--panel)}aside div{padding:4px 8px}
pre{background:var(--code,var(--panel));padding:12px;overflow:auto}.gui pre{border-radius:8px}.user{background:var(--panel);border-left:3px solid var(--fill);padding:10px}
.sel{background:var(--fill);color:var(--onFill)}.gsel{background:var(--select,var(--high));border-radius:6px}.input{background:var(--high);border-left:3px solid var(--focus);padding:10px}
.bubble{background:var(--high);border-radius:12px;padding:8px 14px;width:fit-content;margin-left:auto}.composer{display:flex;justify-content:space-between;align-items:center;border:1px solid var(--border);border-radius:12px;padding:10px;margin-top:14px}
button{background:var(--button,var(--fill));color:var(--onButton,var(--onFill));border:0;border-radius:8px;padding:6px 14px;font-weight:700}
.c{color:var(--muted)}.k{color:var(--pink)}.f{color:var(--lime)}.t,.l{color:var(--cyan)}.s,.warn{color:var(--yellow)}.n{color:var(--purple)}.h,.l2{color:var(--accent)}pre .k{color:var(--s-keyword)}pre .f{color:var(--s-function)}pre .s{color:var(--s-string)}pre .t{color:var(--s-type)}pre .n{color:var(--s-number)}.ok{color:var(--green)}.err{color:var(--red)}
.add{background:var(--addBg);color:var(--green)}.del{background:var(--delBg);color:var(--red)}.add,.del{font:13px/1.7 Menlo,monospace;padding:0 12px}
</style>${card("dark")}${card("light")}</html>`)
}