// Local diagnostic for the two original cuts. Never fetch or overwrite media.
import { readdirSync, readFileSync, statSync } from "node:fs";

const root = new URL("../", import.meta.url);
const cut = process.argv[2];
if (cut !== "teaser" && cut !== "showcase") {
  console.error("Choose a cut with node scripts/check-inputs.mjs teaser or showcase.");
  process.exit(2);
}
const sources = cut === "teaser" ? ["Teaser.tsx"] : [
  "Showcase.tsx",
  ...readdirSync(new URL("src/scenes/", root))
    .filter((file) => file.endsWith(".tsx"))
    .map((file) => "scenes/" + file),
];
const inputs = new Set();
for (const source of sources) {
  const contents = readFileSync(new URL("src/" + source, root), "utf8");
  for (const match of contents.matchAll(/staticFile\(\s*["']([^"']+)["']\s*\)/g))
    inputs.add(match[1]);
}
for (const file of inputs) {
  const info = statSync(new URL("public/" + file, root), { throwIfNoEntry: false });
  if (!info?.isFile() || !info.size) {
    console.error("Missing or empty input: public/" + file);
    process.exitCode = 1;
  }
}
if (process.exitCode) {
  console.error("Compare the listed files with your reviewed source before restoring a copy.");
} else {
  console.log(cut + ": found " + inputs.size + " nonempty media files. Playback and captions still need review.");
}
