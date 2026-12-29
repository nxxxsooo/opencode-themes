// Generates the TUI theme, the GUI plugin theme and the preview from one palette.
// Structure follows Dracula (dark) and Alucard (light); colours come from the mjshao tokens.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const here = dirname(fileURLToPath(import.meta.url))
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) =>
  "#" + rgb(a).map((v, i) => Math.round(v + (rgb(b)[i] - v) * t).toString(16).padStart(2, "0")).join("")

export const palette = {
  dark: {
    bg: "#1b1740", panel: "#14103a", high: "#2f2960", max: "#443c7d", deep: "#0f0c2c",
    text: "#fff6ea", muted: "#aaa2cc", strongText: "#ffffff",
    orange: "#ff6a3d", red: "#ff5c7c", yellow: "#ffd28a", green: "#7fe08a", lime: "#c9f13d",
    cyan: "#8fdcf5", blue: "#8fb4ff", purple: "#b9a5ff", pink: "#ff9ecb",
    fill: "#ff6a3d", onFill: "#14103a", border: "#3b3470", addBg: "#1d3a3c", delBg: "#46183f",
  },
  light: {
    bg: "#fff6ea", panel: "#ffe9cf", high: "#fbdfbe", max: "#f2d0a8", deep: "#fdeedb",
    text: "#14103a", muted: "#5b5578", strongText: "#0c0928",
    orange: "#b5360f", red: "#b0103f", yellow: "#765200", green: "#1b6830", lime: "#4b6000",
    cyan: "#0a5d7c", blue: "#2c50a8", purple: "#5638b8", pink: "#a01f68",
    fill: "#ff6a3d", onFill: "#14103a", border: "#e3c9a8", addBg: "#dff0c8", delBg: "#ffd9dc",
  },
}

const HUES = ["red", "orange", "yellow", "green", "cyan", "blue", "purple"]
const scale = (p, c) =>
  Object.fromEntries([
    ["100", mix(c, p.strongText, 0.35)], ["200", c],
    ...[0.16, 0.32, 0.46, 0.6, 0.72, 0.83, 0.92].map((t, i) => [String((i + 3) * 100), mix(c, p.bg, t)]),
  ])

const mode = (p) => ({
  hue: {
    gray: {
      100: p.strongText, 200: p.text, 300: mix(p.text, p.muted, 0.5), 400: p.muted, 500: p.max,
      600: p.high, 700: p.panel, 800: p.bg, 900: p.deep,
    },
    ...Object.fromEntries(HUES.map((h) => [h, scale(p, p[h])])),
    accent: "$hue.cyan", interactive: "$hue.orange", neutral: "$hue.gray",
  },
  text: { action: { primary: { $focused: p.onFill }, destructive: { base: p.bg } } },
  background: { action: { primary: { $hovered: p.high, $focused: p.fill }, secondary: { $hovered: p.high } } },
  border: { base: p.border },
  scrollbar: { base: p.fill },
  diff: {
    background: { added: p.addBg, removed: p.delBg },
    lineNumber: { text: p.muted, background: { added: p.addBg, removed: p.delBg } },
  },
  syntax: { keyword: p.pink, operator: p.pink, function: p.lime, number: p.purple },
  markdown: { linkText: p.pink, imageText: p.pink, code: p.lime, strong: p.yellow },
})

const source = JSON.parse(readFileSync(join(here, "dracula-base.json"), "utf8"))
export const tui = { $schema: source.$schema, base: source.base, light: mode(palette.light), dark: mode(palette.dark) }

const gui = (p, dark) => {
  const a = dark ? "alpha-light" : "alpha-dark"
  const state = (c) => ({ bg: mix(c, p.bg, 0.86), fg: c, border: mix(c, p.bg, 0.6) })
  const states = { info: state(p.purple), success: state(p.green), danger: state(p.red), warning: state(p.yellow) }
  const v2Overrides = {
    "background-bg-base": p.bg, "background-bg-deep": dark ? p.deep : p.panel,
    "background-bg-layer-01": dark ? mix(p.bg, p.high, 0.5) : p.panel, "background-bg-layer-02": p.high,
    "background-bg-layer-03": mix(p.high, p.max, 0.5), "background-bg-layer-04": p.max,
    "background-bg-accent": p.fill, "background-bg-code-path": mix(p.orange, p.bg, 0.86),
    "text-text-base": p.text, "text-text-muted": p.muted, "text-text-faint": mix(p.muted, p.bg, 0.2),
    "text-text-accent": p.orange, "text-text-accent-hover": mix(p.orange, p.strongText, 0.3),
    "text-text-code-accent": p.orange, "text-text-code-path": p.orange,
    "icon-icon-base": p.text, "icon-icon-muted": p.muted, "icon-icon-faint": mix(p.muted, p.bg, 0.5),
    "icon-icon-accent": p.orange, "icon-icon-accent-hover": mix(p.orange, p.strongText, 0.3),
    "border-border-base": `${a}-10`, "border-border-muted": `${a}-8`, "border-border-strong": `${a}-20`,
    "border-border-focus": p.fill,
    "agent-plan-solid": p.cyan, "agent-build-solid": p.orange, "agent-explore-solid": p.yellow,
    "agent-review-solid": p.green, "agent-writer-solid": p.pink,
  }
  for (const [name, s] of Object.entries(states))
    for (const part of ["bg", "fg", "border"]) v2Overrides[`state-${part}-${name}`] = s[part]
  return {
    palette: {
      neutral: p.bg, ink: p.text, primary: p.fill, success: p.green, warning: p.yellow, error: p.red,
      info: p.purple, accent: p.orange, interactive: p.orange, diffAdd: p.green, diffDelete: p.red,
    },
    overrides: {
      "text-stronger": p.strongText, "text-strong": p.text, "text-base": p.text, "text-weak": p.muted,
      "background-stronger": p.panel, "surface-raised-stronger-non-alpha": p.high,
      "surface-raised-base-hover": p.high, "icon-interactive-base": p.fill,
      "syntax-comment": p.muted, "syntax-string": p.yellow, "syntax-keyword": p.pink, "syntax-primitive": p.lime,
      "syntax-property": p.cyan, "syntax-type": p.cyan, "syntax-constant": p.purple,
      "syntax-punctuation": p.muted, "syntax-operator": p.pink, "syntax-regexp": p.text,
      "syntax-info": p.cyan, "syntax-variable": p.text, "syntax-diff-add": p.green, "syntax-diff-delete": p.red,
    },
    v2Overrides,
  }
}
export const guiTheme = { id: "daruma", name: "Daruma", light: gui(palette.light, false), dark: gui(palette.dark, true) }

mkdirSync(join(here, "tui"), { recursive: true })
mkdirSync(join(here, "gui"), { recursive: true })
writeFileSync(join(here, "tui/daruma.json"), JSON.stringify(tui, null, 2) + "\n")
writeFileSync(
  join(here, "gui/init.ts"),
  `import plugin from "@opencode/plugin"\n\n// Generated by ../build.mjs.\nconst theme = ${JSON.stringify(guiTheme, null, 2)}\n\nexport default plugin.defineWindow((ctx) => {\n  ctx.AddTheme(theme)\n})\n`,
)
writeFileSync(
  join(here, "gui/plugin.toml"),
  `id = "daruma"\nname = "Daruma"\nversion = "0.1.0"\ncontract = "1.22"\nentry = "init.ts"\ndescription = "Dracula and Alucard retuned to the mjshao palette"\n`,
)

const lum = (h) => {
  const v = rgb(h).map((x) => x / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]
}
const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m)
  return +((x + 0.05) / (y + 0.05)).toFixed(2)
}
for (const [name, p] of Object.entries(palette)) {
  const fg = ["text", "muted", ...HUES, "lime", "pink"]
  for (const bg of ["bg", "panel", "high"])
    console.log(name, bg, fg.map((f) => `${f} ${contrast(p[f], p[bg])}`).join("  "))
  console.log(name, "onFill", contrast(p.onFill, p.fill), "add", contrast(p.green, p.addBg), "del", contrast(p.red, p.delBg))
}

const out = process.argv[2]
if (out) {
  const code = `<i class=c>// 计算本周剩余额度</i>\n<i class=k>export function</i> <i class=f>remaining</i>(used: <i class=t>number</i>) {\n  <i class=k>const</i> label <i class=k>=</i> <i class=s>"本周额度"</i>\n  <i class=k>return</i> { label, left: <i class=n>100</i> <i class=k>-</i> used }\n}`
  const diff = `<div class=del>- const theme = "dracula"</div><div class=add>+ const theme = "daruma"</div>`
  const card = (n) => `<section class="${n}"><h2>TUI · ${n === "dark" ? "Daruma" : "Amurad"}</h2><div class=tui><main><div class=user>把主题换成我的个人配色</div><p><b class=h># 配色方案</b></p><p>以 <i class=f>Dracula</i> 为基准，<i class=l>个人站色板</i>替换强调色。</p><pre>${code}</pre>${diff}<p><i class=ok>✓ 通过</i>  <i class=warn>! 警告</i>  <i class=err>✗ 错误</i>  <i class=c>次要文字</i></p><div class=input><b class=h>Build</b> <i class=c>Claude Opus 5.6</i></div></main><aside><b>会话</b><div class=sel>个人主题</div><div>额度检查</div><div class=c>博客封面</div></aside></div></section><section class="${n}"><h2>GUI · ${n === "dark" ? "Daruma" : "Amurad"}</h2><div class=gui><aside><b>Designs</b><div class=gsel>个人主题</div><div>额度检查</div><div class=c>博客封面</div></aside><main><div class=bubble>把主题换成我的个人配色</div><h3>配色方案</h3><p>以 Dracula 为基准，<i class=l2>个人站色板</i>替换强调色。</p><pre>${code}</pre>${diff}<div class=composer><span class=c>输入消息</span><button>发送</button></div></main></div></section>`
  const vars = Object.entries(palette).map(([n, p]) => `.${n}{${Object.entries(p).map(([k, v]) => `--${k}:${v}`).join(";")}}`).join("\n")
  writeFileSync(out, `<!doctype html><html lang=zh-CN><meta charset=utf-8><meta name=viewport content="width=device-width"><title>Daruma · OpenCode 主题预览</title><style>
${vars}
*{box-sizing:border-box}body{margin:0;display:grid;grid-template-columns:1fr 1fr;font:14px/1.6 "Avenir Next","PingFang SC",sans-serif}
section{background:var(--deep);color:var(--text);padding:20px}h2{font-size:13px;margin:0 0 10px;color:var(--muted)}i{font-style:normal}
.tui,.gui{display:flex;background:var(--bg);border:1px solid var(--border);min-height:460px}.gui{border-radius:12px;overflow:hidden}main{flex:1;padding:18px;min-width:0}
.tui,.tui pre,pre{font-family:Menlo,"PingFang SC",monospace;font-size:13px}aside{width:150px;padding:18px 12px;background:var(--panel)}aside div{padding:4px 8px}
pre{background:var(--panel);padding:12px;overflow:auto}.gui pre{border-radius:8px}.user{background:var(--panel);border-left:3px solid var(--fill);padding:10px}
.sel{background:var(--fill);color:var(--onFill)}.gsel{background:var(--high);border-radius:6px}.input{background:var(--high);border-left:3px solid var(--fill);padding:10px}
.bubble{background:var(--high);border-radius:12px;padding:8px 14px;width:fit-content;margin-left:auto}.composer{display:flex;justify-content:space-between;align-items:center;border:1px solid var(--border);border-radius:12px;padding:10px;margin-top:14px}
button{background:var(--fill);color:var(--onFill);border:0;border-radius:8px;padding:6px 14px;font-weight:700}
.c{color:var(--muted)}.k{color:var(--pink)}.f{color:var(--lime)}.t,.l{color:var(--cyan)}.s,.warn{color:var(--yellow)}.n{color:var(--purple)}.h,.l2{color:var(--orange)}.ok{color:var(--green)}.err{color:var(--red)}
.add{background:var(--addBg);color:var(--green)}.del{background:var(--delBg);color:var(--red)}.add,.del{font:13px/1.7 Menlo,monospace;padding:0 12px}
</style>${card("dark")}${card("light")}</html>`)
}