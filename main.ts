// Salt & Spice Grand Prix — entry point (Node 22, standard library only).
// The game is the static bundle in game/ (open game/index.html in a desktop
// browser; it plays offline, no network, no build step). This program hands
// the entry in: it copies game/ and screenshots/ to /output and writes
// /output/dossier.json with buildDossier from vendor/makefun-game.ts, the
// summary the judge reads. Outside the grader, MAKEFUN_OUTPUT_DIR stands
// in for /output:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, type DossierCaps } from "./vendor/makefun-game.ts";
import { SCREENSHOTS } from "./screenshots-data.ts";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (!existsSync(join(root, "game", "index.html"))) {
  console.error("missing game/index.html");
  process.exit(1);
}

mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(out, "screenshots"), {
    recursive: true,
  });
}
// Materialize any embedded screenshots missing from the checkout
// (the public repo is text-only; see screenshots-data.ts).
for (const [name, b64] of Object.entries(SCREENSHOTS)) {
  const dest = join(out, "screenshots", name);
  if (!existsSync(dest)) writeFileSync(dest, Buffer.from(b64, "base64"));
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
console.log(`Salt & Spice Grand Prix — handed in to ${out}`);
