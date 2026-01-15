/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require("fs");
const path = require("path");

let JSON5;
try {
  JSON5 = require("next/dist/compiled/json5");
} catch {
  JSON5 = null;
}

const candidates = [
  path.resolve(__dirname, ".."),
  path.resolve(__dirname, "..", ".."),
];

const patchFile = (baseDir) => {
  const libDir = path.join(baseDir, "node_modules", "next", "dist", "lib");
  const source = path.join(libDir, "server-external-packages.jsonc");
  const target = path.join(libDir, "server-external-packages.json");

  if (!JSON5 || !fs.existsSync(source)) {
    return;
  }

  try {
    const raw = fs.readFileSync(source, "utf8");
    const parsed = JSON5.parse(raw);
    fs.writeFileSync(target, `${JSON.stringify(parsed, null, 2)}\n`, "utf8");
  } catch (error) {
    console.warn("[postinstall] Failed to patch server-external-packages.json", error);
  }
};

candidates.forEach(patchFile);
