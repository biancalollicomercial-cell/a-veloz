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

// ---------- Mesmos tokens para os apps nativos (SwiftUI e Jetpack Compose) ----------
import { mkdirSync } from "node:fs";
const pascal = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const colors = Object.entries(t.color).flatMap(([g, e]) => Object.entries(e).map(([n, { value }]) => [g + pascal(n), value]));
const hex = (v) => v.replace("#", "").toUpperCase();
const head = "Gerado por scripts/build-tokens.mjs a partir de design-system/tokens/tokens.json. Não edite à mão.";

// SwiftUI
const sw = [];
sw.push(`// ${head}`, "import SwiftUI", "", "public enum AvelozColor {");
for (const [n, v] of colors) sw.push(`    public static let ${n} = Color(hex: 0x${hex(v)})`);
sw.push("}", "", "public enum AvelozSpace {");
for (const [k, v] of Object.entries(t.space)) sw.push(`    public static let s${k}: CGFloat = ${v}`);
sw.push("}", "", "public enum AvelozRadius {");
for (const [k, v] of Object.entries(t.radius)) if (typeof v === "number") sw.push(`    public static let ${k}: CGFloat = ${v}`);
sw.push(`    /// Ícone do app: ${t.radius.appIcon} do lado (use .continuous).`, "}", "", "public enum AvelozType {");
for (const [k, s] of Object.entries(t.type)) {
  const w = { 400: "Regular", 600: "SemiBold", 700: "Bold", 800: "ExtraBold", 900: "Black" }[s.weight];
  const fam = s.font === "display" ? `Exo2-${w}Italic` : `NunitoSans-${w}`;
  sw.push(`    /// ${s.role} ${s.size}/${s.line}, peso ${s.weight}${s.tracking ? `, tracking ${s.tracking}em` : ""}.`);
  sw.push(`    public static let ${k} = Font.custom("${fam}", size: ${s.size}, relativeTo: .${s.size >= 28 ? "largeTitle" : s.size >= 20 ? "title3" : s.size >= 17 ? "body" : s.size >= 15 ? "callout" : "caption"})`);
}
sw.push("}", "", "public enum AvelozMotion {");
sw.push(`    public static let fast: Double = ${t.motion.fast / 1000}`, `    public static let base: Double = ${t.motion.base / 1000}`, `    public static let screen: Double = ${t.motion.screen / 1000}`);
sw.push(`    /// ${t.motion.ease.value}`, "    public static let ease = Animation.timingCurve(0.22, 1, 0.36, 1, duration: base)", "}", "");
sw.push(`public enum AvelozLayout {`, `    /// Menor área de toque.`, `    public static let touchMin: CGFloat = ${t.touch.min}`, "}", "");
sw.push("extension Color {", "    init(hex: UInt32) {", "        self.init(red: Double((hex >> 16) & 0xFF) / 255, green: Double((hex >> 8) & 0xFF) / 255, blue: Double(hex & 0xFF) / 255)", "    }", "}", "");
mkdirSync(new URL("../design-system/tokens/ios/", import.meta.url), { recursive: true });
writeFileSync(new URL("../design-system/tokens/ios/AvelozTokens.swift", import.meta.url), sw.join("\n"));

// Jetpack Compose
const kt = [];
kt.push(`// ${head}`, "package br.com.aveloz.designsystem", "", "import androidx.compose.animation.core.CubicBezierEasing", "import androidx.compose.ui.graphics.Color", "import androidx.compose.ui.text.TextStyle", "import androidx.compose.ui.text.font.FontFamily", "import androidx.compose.ui.text.font.FontStyle", "import androidx.compose.ui.text.font.FontWeight", "import androidx.compose.ui.unit.dp", "import androidx.compose.ui.unit.em", "import androidx.compose.ui.unit.sp", "", "object AvelozColors {");
for (const [n, v] of colors) kt.push(`    val ${pascal(n)} = Color(0xFF${hex(v)})`);
kt.push("}", "", "object AvelozSpace {");
for (const [k, v] of Object.entries(t.space)) kt.push(`    val S${k} = ${v}.dp`);
kt.push("}", "", "object AvelozRadius {");
for (const [k, v] of Object.entries(t.radius)) if (typeof v === "number") kt.push(`    val ${pascal(k)} = ${v}.dp`);
kt.push("}", "", "/** Troque pelas famílias carregadas em res/font (Exo 2 e Nunito Sans). */", "class AvelozFonts(val display: FontFamily = FontFamily.Default, val text: FontFamily = FontFamily.Default)", "", "class AvelozTypography(f: AvelozFonts = AvelozFonts()) {");
for (const [k, s] of Object.entries(t.type)) {
  kt.push(`    /** ${s.role} */`);
  kt.push(`    val ${k} = TextStyle(fontFamily = f.${s.font === "display" ? "display" : "text"}, fontSize = ${s.size}.sp, lineHeight = ${s.line}.sp, fontWeight = FontWeight.W${s.weight}${s.font === "display" ? ", fontStyle = FontStyle.Italic" : ""}${s.tracking ? `, letterSpacing = ${s.tracking}.em` : ""})`);
}
kt.push("}", "", "object AvelozMotion {", `    const val FAST = ${t.motion.fast}`, `    const val BASE = ${t.motion.base}`, `    const val SCREEN = ${t.motion.screen}`, "    val Ease = CubicBezierEasing(0.22f, 1f, 0.36f, 1f)", "}", "", "object AvelozLayout {", `    val TouchMin = ${t.touch.min}.dp`, "}", "");
mkdirSync(new URL("../design-system/tokens/android/", import.meta.url), { recursive: true });
writeFileSync(new URL("../design-system/tokens/android/AvelozTokens.kt", import.meta.url), kt.join("\n"));
console.log(`nativo: ${colors.length} cores em Swift e Kotlin`);
