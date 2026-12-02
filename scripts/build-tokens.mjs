// Gera design-system/tokens/tokens.css (tema do Tailwind v4) a partir de tokens.json.
import { readFileSync, writeFileSync } from "node:fs";
const t = JSON.parse(readFileSync(new URL("../design-system/tokens/tokens.json", import.meta.url)));
const kebab = (s) => s.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase());
const lines = [];
for (const [group, entries] of Object.entries(t.color))
  for (const [name, { value }] of Object.entries(entries)) lines.push(`  --color-${group}-${kebab(name)}: ${value};`);
lines.push(`  --font-display: "Exo 2", "Arial Black", sans-serif;`);
lines.push(`  --font-sans: "Nunito Sans", system-ui, sans-serif;`);
for (const [k, v] of Object.entries(t.radius)) lines.push(`  --radius-${k}: ${typeof v === "number" ? v + "px" : v};`);
for (const [k, { value }] of Object.entries(t.shadow)) lines.push(`  --shadow-${k}: ${value};`);
for (const [k, s] of Object.entries(t.type)) {
  lines.push(`  --text-${kebab(k)}: ${s.size}px;`);
  lines.push(`  --text-${kebab(k)}--line-height: ${s.line}px;`);
  lines.push(`  --text-${kebab(k)}--font-weight: ${s.weight};`);
  if (s.tracking) lines.push(`  --text-${kebab(k)}--letter-spacing: ${s.tracking}em;`);
}
lines.push(`  --ease-veloz: ${t.motion.ease.value};`);
const css = `/* Gerado por scripts/build-tokens.mjs. Não edite à mão: edite tokens.json. */\n@theme {\n  --spacing: 4px;\n${lines.join("\n")}\n}\n`;
writeFileSync(new URL("../design-system/tokens/tokens.css", import.meta.url), css);
console.log(`tokens.css: ${lines.length} variáveis`);
