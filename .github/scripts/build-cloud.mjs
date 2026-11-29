#!/usr/bin/env node
// build-cloud - the tree of the branch `cloud`: src/ of standard, whose ABAP SQL
// is written for 7.02, rewritten to what ABAP Cloud takes, then linted with
// .github/abaplint/abap_cloud.jsonc.
//
//   node .github/scripts/build-cloud.mjs           rewrite src/ in place (ci-cloud
//                                                  publishes the result as `cloud`)
//   node .github/scripts/build-cloud.mjs --check   the same on a scratch copy in
//                                                  build/cloud - src/ stays as it is
//                                                  (npm run check:cloud, the gate of
//                                                  a pull request)
//
// standard is 7.02 code (abaplint.jsonc, v702): its SELECTs name host variables
// without @ and put UP TO n ROWS behind FROM. ABAP Cloud checks ABAP SQL in
// strict mode, which wants both the other way round:
//
//   1. abaplint --fix with .github/abaplint/cloud_fix.jsonc - the quick fix of
//      sql_escape_host_variables writes the @, until no fix is left
//   2. UP TO n ROWS moves behind the target of INTO - abaplint has no quick
//      fix for it
//
// Nothing else differs: the rest of the code is the same on both branches.
// Never commit to `cloud` by hand.

import { cpSync, rmSync, mkdirSync, readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const check = process.argv.includes("--check");
const BIN = join(ROOT, "node_modules", ".bin", "abaplint");

let base = ROOT;
if (check) {
  base = join(ROOT, "build", "cloud");
  rmSync(base, { recursive: true, force: true });
  mkdirSync(join(base, ".github", "abaplint"), { recursive: true });
  cpSync(join(ROOT, "src"), join(base, "src"), { recursive: true });
  for (const f of ["abap_cloud.jsonc", "cloud_fix.jsonc"]) {
    cpSync(join(ROOT, ".github", "abaplint", f), join(base, ".github", "abaplint", f));
  }
}

const abaplint = (config, fix) => {
  try {
    return execFileSync(BIN, [...(fix ? ["--fix"] : []), config], { cwd: base, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  } catch (e) {
    if (fix) return `${e.stdout}`;
    throw Object.assign(new Error("abaplint failed"), { out: `${e.stdout}${e.stderr}` });
  }
};

// 1. the @ of the host variables
for (let i = 0; i < 10; i++) {
  if (!abaplint(".github/abaplint/cloud_fix.jsonc", true).includes("Fixes applied")) break;
}

// 2. UP TO n ROWS behind the target of INTO
const files = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".abap")) files.push(p);
  }
};
walk(join(base, "src"));

// a statement: from SELECT to its period - outside literals and comments
const statementEnd = (text, from) => {
  let quote = null;
  for (let i = from; i < text.length; i++) {
    const c = text[i];
    if (quote) { if (c === quote) quote = null; continue; }
    if (c === "'" || c === "`" || c === "|") { quote = c; continue; }
    if (c === '"') { while (i < text.length && text[i] !== "\n") i++; continue; }
    if (c === "." && (i + 1 === text.length || /\s/.test(text[i + 1]))) return i;
  }
  return -1;
};

let moved = 0;
for (const file of files) {
  let text = readFileSync(file, "utf8");
  let changed = false;
  const re = /^[ \t]*SELECT\b/gim;
  let m;
  while ((m = re.exec(text))) {
    const end = statementEnd(text, m.index);
    if (end < 0) break;
    let stmt = text.slice(m.index, end);
    const up = /\s+UP TO\s+(\S+)\s+ROWS\b/i.exec(stmt);
    const into = /\bINTO\s+(?:CORRESPONDING\s+FIELDS\s+OF\s+)?(?:TABLE\s+)?(?:\([^)]*\)|[^\s.]+)/i.exec(stmt);
    if (up && into && up.index < into.index) {
      stmt = stmt.slice(0, up.index) + stmt.slice(up.index + up[0].length);
      const target = /\bINTO\s+(?:CORRESPONDING\s+FIELDS\s+OF\s+)?(?:TABLE\s+)?(?:\([^)]*\)|[^\s.]+)/i.exec(stmt);
      const at = target.index + target[0].length;
      stmt = `${stmt.slice(0, at)} UP TO ${up[1]} ROWS${stmt.slice(at)}`;
      text = text.slice(0, m.index) + stmt + text.slice(end);
      changed = true;
      moved++;
    }
    re.lastIndex = m.index + stmt.length;
  }
  if (changed) writeFileSync(file, text);
}
console.log(`build-cloud: UP TO n ROWS moved behind INTO in ${moved} SELECT(s)`);

// 3. the ABAP Cloud check
try {
  process.stdout.write(abaplint(".github/abaplint/abap_cloud.jsonc", false).split("\n").slice(-2).join("\n"));
} catch (e) {
  process.stdout.write(e.out);
  process.exit(1);
}
