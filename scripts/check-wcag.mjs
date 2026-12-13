import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const GLOBALS_CSS = path.join(ROOT, "src", "app", "globals.css");
const SRC_DIR = path.join(ROOT, "src");

function hexToRgb(hex) {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function relativeLuminance([r, g, b]) {
  const [rs, gs, bs] = [r, g, b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function contrastRatio(hexA, hexB) {
  const rgbA = hexToRgb(hexA);
  const rgbB = hexToRgb(hexB);
  if (!rgbA || !rgbB) return null;
  const l1 = relativeLuminance(rgbA);
  const l2 = relativeLuminance(rgbB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

function parseThemeBlocks(css) {
  const blocks = [
    { name: "emerald-light", regex: /:root,\s*:root\[data-theme="emerald"\]\s*\{([\s\S]*?)\n\}/ },
    { name: "emerald-dark", regex: /\.dark,\s*:root\[data-theme="emerald"\]\.dark\s*\{([\s\S]*?)\n\}/ },
    { name: "charlotte-light", regex: /:root\[data-theme="charlotte"\]\s*\{([\s\S]*?)\n\}/ },
    { name: "charlotte-dark", regex: /:root\[data-theme="charlotte"\]\.dark\s*\{([\s\S]*?)\n\}/ },
  ];

  const parsed = {};
  for (const { name, regex } of blocks) {
    const match = css.match(regex);
    if (!match) continue;
    const vars = {};
    for (const line of match[1].split("\n")) {
      const m = line.match(/^\s*(--[a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{3,6})\s*;/i);
      if (m) vars[m[1]] = m[2];
    }
    parsed[name] = vars;
  }
  return parsed;
}

const TOKEN_PAIRS = [
  { fg: "--theme-on-primary", bg: "--theme-primary", min: 4.5, label: "on-primary / primary" },
  { fg: "--theme-on-primary-fixed", bg: "--theme-primary-fixed", min: 4.5, label: "on-primary-fixed / primary-fixed" },
  { fg: "--theme-on-primary-container", bg: "--theme-primary-container", min: 4.5, label: "on-primary-container / primary-container" },
  { fg: "--theme-on-secondary-container", bg: "--theme-secondary-container", min: 4.5, label: "on-secondary-container / secondary-container" },
  { fg: "--theme-on-surface", bg: "--theme-surface", min: 4.5, label: "on-surface / surface" },
  { fg: "--theme-on-surface", bg: "--theme-surface-container-lowest", min: 4.5, label: "on-surface / surface-container-lowest" },
  { fg: "--theme-on-surface", bg: "--theme-surface-container-low", min: 4.5, label: "on-surface / surface-container-low" },
  { fg: "--theme-on-surface-variant", bg: "--theme-surface-container-lowest", min: 4.5, label: "on-surface-variant / surface-container-lowest" },
  { fg: "--theme-on-surface-variant", bg: "--theme-surface-container-low", min: 4.5, label: "on-surface-variant / surface-container-low" },
  { fg: "--theme-secondary", bg: "--theme-surface-container-lowest", min: 4.5, label: "secondary / surface-container-lowest" },
  { fg: "--theme-primary", bg: "--theme-surface-container-lowest", min: 4.5, label: "primary / surface-container-lowest" },
  { fg: "--theme-on-error", bg: "--theme-error", min: 4.5, label: "on-error / error" },
  { fg: "--theme-on-error-container", bg: "--theme-error-container", min: 4.5, label: "on-error-container / error-container" },
  { fg: "--theme-on-tertiary-fixed", bg: "--theme-tertiary-fixed", min: 4.5, label: "on-tertiary-fixed / tertiary-fixed" },
  { fg: "--theme-inverse-on-surface", bg: "--theme-inverse-surface", min: 4.5, label: "inverse-on-surface / inverse-surface" },
];

function walkTsx(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkTsx(full, acc);
    } else if (entry.name.endsWith(".tsx") && !entry.name.endsWith(".test.tsx")) {
      acc.push(full);
    }
  }
  return acc;
}

const failures = [];

const css = fs.readFileSync(GLOBALS_CSS, "utf8");
const themes = parseThemeBlocks(css);

for (const [themeName, vars] of Object.entries(themes)) {
  for (const pair of TOKEN_PAIRS) {
    const fgHex = vars[pair.fg];
    const bgHex = vars[pair.bg];
    if (!fgHex || !bgHex) continue;
    const ratio = contrastRatio(fgHex, bgHex);
    if (ratio !== null && ratio < pair.min) {
      failures.push(
        `[TOKEN] ${themeName} · ${pair.label} (${fgHex} on ${bgHex}) = ${ratio.toFixed(2)}:1 (min ${pair.min}:1)`
      );
    }
  }
}

const HERO_DARK_BLOCKS = [
  {
    name: "emerald-dark .horizon-hero-card",
    regex: /\.dark \.horizon-hero-card,\s*:root\[data-theme="emerald"\]\.dark \.horizon-hero-card\s*\{([\s\S]*?)\}/,
  },
  {
    name: "charlotte-dark .horizon-hero-card",
    regex: /:root\[data-theme="charlotte"\]\.dark \.horizon-hero-card\s*\{([\s\S]*?)\}/,
  },
];

for (const block of HERO_DARK_BLOCKS) {
  const match = css.match(block.regex);
  if (!match) {
    failures.push(`[HERO] Missing CSS rule for ${block.name}`);
    continue;
  }
  const onPrimary = match[1].match(/--theme-on-primary\s*:\s*(#[0-9a-fA-F]{3,6})/i)?.[1];
  const bg = match[1].match(/background-color\s*:\s*(#[0-9a-fA-F]{3,6})/i)?.[1];
  if (!onPrimary || !bg) {
    failures.push(
      `[HERO] ${block.name} must define both --theme-on-primary and background-color so dark-mode children (text-on-primary, PaydayHorizonRing) remain legible.`
    );
    continue;
  }
  const ratio = contrastRatio(onPrimary, bg);
  if (ratio !== null && ratio < 4.5) {
    failures.push(
      `[HERO] ${block.name} (${onPrimary} on ${bg}) = ${ratio.toFixed(2)}:1 (min 4.5:1)`
    );
  }
}

const TSX_RULES = [
  {
    name: "primary-fixed-dim without horizon-hero-label",
    regex: /text-primary-fixed-dim/,
    allowIf: (line) => line.includes("horizon-hero-label"),
    message: "text-primary-fixed-dim fails contrast in Charlotte dark mode; use text-on-primary/90 + horizon-hero-label.",
  },
  {
    name: "dynamic Tailwind color class",
    regex: /(?:text|bg|border)-\$\{/,
    allowIf: () => false,
    message: "Dynamic Tailwind class interpolation gets purged; use a literal lookup map.",
  },
  {
    name: "same-token foreground on primary surface",
    regex: /(?:^|[\s"'])bg-primary(?:[\s"']|$)[^\n"']*?(?:^|[\s"'])text-primary(?:[\s"']|$)|(?:^|[\s"'])text-primary(?:[\s"']|$)[^\n"']*?(?:^|[\s"'])bg-primary(?:[\s"']|$)/,
    allowIf: () => false,
    message: "text-primary placed directly on solid bg-primary surface (invisible icon/text).",
  },
  {
    name: "hardcoded translucent white pill with text-white",
    regex: /bg-white\/\d+[^\n"']*text-white|text-white[^\n"']*bg-white\/\d+/,
    allowIf: () => false,
    message: "Hardcoded bg-white/* + text-white fails contrast on light-primary dark themes; use bg-on-primary/* + text-on-primary.",
  },
  {
    name: "translucent container paired with on-container/on-fixed foreground",
    regex: /bg-(?:primary-container|tertiary-fixed)\/\d+[^\n"']*text-on-(?:primary-container|tertiary-fixed)|text-on-(?:primary-container|tertiary-fixed)[^\n"']*bg-(?:primary-container|tertiary-fixed)\/\d+/,
    allowIf: () => false,
    message: "Translucent bg-primary-container/* or bg-tertiary-fixed/* with on-* text fails WCAG AA; use opaque container bg or text-on-surface.",
  },
  {
    name: "outline-variant used as placeholder text color",
    regex: /placeholder(?:-|:text-)outline-variant/,
    allowIf: () => false,
    message: "outline-variant is a border token and fails placeholder contrast; use placeholder:text-on-surface-variant/70.",
  },
  {
    name: "shadcn destructive button variant in dark themes",
    regex: /variant="destructive"/,
    allowIf: () => false,
    message: "variant=\"destructive\" applies translucent dark:bg-destructive/20; use variant=\"danger\" for WCAG-verified error-container contrast.",
  },
];

for (const file of walkTsx(SRC_DIR)) {
  const lines = fs.readFileSync(file, "utf8").split("\n");
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  lines.forEach((line, idx) => {
    for (const rule of TSX_RULES) {
      if (rule.regex.test(line) && !rule.allowIf(line)) {
        failures.push(`[JSX] ${rel}:${idx + 1} · ${rule.name} — ${rule.message}`);
      }
    }
  });
}

if (failures.length > 0) {
  console.error(`WCAG check failed (${failures.length} issue(s)):\n`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}

console.log(
  `WCAG check passed: ${Object.keys(themes).length} themes x ${TOKEN_PAIRS.length} token pairs + JSX contrast guards.`
);
