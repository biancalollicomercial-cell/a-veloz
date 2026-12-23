// Gera as versões leves (webp) das fotos de fotos-originais/ em public/fotos/.
// Trocou uma foto? Substitua o original com o mesmo nome e rode: npm run fotos
import sharp from "sharp";
import { readdir, writeFile } from "node:fs/promises";
import { parse } from "node:path";

const LARGURAS = [480, 800, 1200];
const medidas = {};
for (const arquivo of await readdir("fotos-originais")) {
  const { name } = parse(arquivo);
  const origem = sharp(`fotos-originais/${arquivo}`).rotate();
  const { width, height } = await origem.metadata();
  const larguras = [...new Set(LARGURAS.map((l) => Math.min(l, width)))];
  for (const l of larguras)
    await origem.clone().resize({ width: l }).webp({ quality: 80, alphaQuality: 90 }).toFile(`public/fotos/${name}-${l}.webp`);
  medidas[name] = { width, height, larguras };
}
await writeFile("lib/fotos.json", JSON.stringify(medidas, null, 2) + "\n");
