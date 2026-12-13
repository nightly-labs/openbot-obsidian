import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { build } from "esbuild";
import { zipSync } from "fflate";
import catalogs from "../catalogs.json" with { type: "json" };
import manifest from "../manifest.json" with { type: "json" };

const root = join(import.meta.dirname, "..");
const directory = join(root, "dist", manifest.id);
mkdirSync(directory, { recursive: true });

const source = join(root, "src");

const reactionPattern = readFileSync(
  join(root, "node_modules/emoji-test-regex-pattern/dist/emoji-17.0/javascript.txt"),
  "utf8",
).trim();
const licenses = [
  "LICENSE",
  "node_modules/effect/LICENSE",
  "node_modules/@noble/ciphers/LICENSE",
  "node_modules/@noble/curves/LICENSE",
  "node_modules/@noble/ed25519/LICENSE",
  "node_modules/@noble/hashes/LICENSE",
  "node_modules/emoji-test-regex-pattern/LICENSE",
  "node_modules/fflate/LICENSE",
].map((path) => readFileSync(join(root, path), "utf8").trim());

await build({
  entryPoints: [join(source, "main.ts")],
  outfile: join(directory, "main.js"),
  bundle: true,
  format: "cjs",
  platform: "browser",
  target: ["es2022", "safari16.4"],
  external: ["obsidian"],
  banner: {
    js: `/*!
${licenses.join("\n\n")}
*/`,
  },
  define: {
    OPENBOT_CATALOGS: JSON.stringify(catalogs),
    OPENBOT_REACTION_PATTERN: JSON.stringify(reactionPattern),
  },
  minify: true,
});

copyFileSync(join(directory, "main.js"), join(root, "main.js"));
copyFileSync(join(root, "manifest.json"), join(directory, "manifest.json"));
copyFileSync(join(root, "styles.css"), join(directory, "styles.css"));
const files = Object.fromEntries(
  ["manifest.json", "styles.css", "main.js"].map((file) => [file, readFileSync(join(directory, file))]),
);
writeFileSync(`${directory}.zip`, zipSync({ [manifest.id]: files }, { mtime: new Date(1980, 0, 1) }));
