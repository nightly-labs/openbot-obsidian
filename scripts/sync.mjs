import { copyFileSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import ts from "typescript";
import config from "../tsconfig.json" with { type: "json" };

if (!process.argv[2]) throw new Error("Specify the path to the tested OpenBot checkout.");
const root = join(import.meta.dirname, "..");
const checkout = resolve(process.argv[2]);
const packages = join(checkout, "packages");
const plugin = join(checkout, "apps/obsidian-plugin");
const files = new Map([
  ["manifest.json", join(plugin, "manifest.json")],
  ["styles.css", join(plugin, "styles.css")],
  ["catalogs.json", join(plugin, "dist/catalogs.json")],
]);
const paths = config.compilerOptions.paths;
for (const [name, values] of Object.entries(paths)) {
  paths[name] = values.map((value) => (value.startsWith("./shared/") ? join(packages, value.slice(9)) : value));
}
const { options } = ts.parseJsonConfigFileContent(config, ts.sys, root);
const program = ts.createProgram([join(plugin, "src/main.ts"), join(root, "catalogs.ts")], options);
for (const { fileName } of program.getSourceFiles()) {
  if (fileName.startsWith(packages + sep)) files.set(join("shared", relative(packages, fileName)), fileName);
  if (fileName.startsWith(join(plugin, "src") + sep)) files.set(relative(plugin, fileName), fileName);
}
files.set("shared/team-client/src/client-runtime.ts", join(plugin, "adapters/client-runtime.ts"));
files.set("shared/contracts/src/reaction-pattern.ts", join(plugin, "adapters/reaction-pattern.ts"));
for (const [name, input] of files) {
  const output = join(root, name);
  mkdirSync(dirname(output), { recursive: true });
  copyFileSync(input, output);
}
for (const dir of ["src", "shared"]) {
  for (const name of readdirSync(join(root, dir), { recursive: true, encoding: "utf8" })) {
    const path = join(dir, name);
    if (path.endsWith(".ts") && !files.has(path)) throw new Error(`Check the unused source file ${path}`);
  }
}
