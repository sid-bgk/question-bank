// Shared helpers for the question-bank toolkit (qb).
// Loads module data from data/universities/**, normalises text, hashes items.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
export const DATA_DIR = path.join(ROOT, "data", "universities");
export const WORK_DIR = process.env.QB_WORK_DIR ? path.resolve(process.env.QB_WORK_DIR) : path.join(ROOT, "qb-work");
export const SECTION_FILES = { mcq: "mcq.ts", brief: "brief.ts", case_study: "case-study.ts" };

export const rel = (p) => path.relative(ROOT, p).split(path.sep).join("/");

export function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8").replace(/^﻿/, ""));
}

export function writeJson(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(value, null, 2) + "\n");
}

// Evaluate a data .ts file (`export const mcq: MCQ[] = [...]`) and return its exports.
// The files are this repo's own data; imports are type-only and get elided by the transpiler.
function typescript() {
  try {
    return require("typescript");
  } catch (e) {
    // CI installs only typescript, into a separate folder (see .github/workflows/question-bank.yml).
    if (process.env.QB_TYPESCRIPT) return require(process.env.QB_TYPESCRIPT);
    throw e;
  }
}

export function loadTsExports(file) {
  const ts = typescript();
  const src = fs.readFileSync(file, "utf8");
  const js = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const cjs = { exports: {} };
  const sandbox = {
    module: cjs,
    exports: cjs.exports,
    require: (id) => {
      throw new Error(`${rel(file)}: data files must not import runtime values (tried "${id}")`);
    },
  };
  vm.runInNewContext(js, sandbox, { filename: file, timeout: 5000 });
  return cjs.exports;
}

// Every module directory (one that contains index.ts plus at least one section file).
export function listModuleDirs(base = DATA_DIR) {
  const out = [];
  (function walk(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    const names = new Set(entries.map((e) => e.name));
    if (Object.values(SECTION_FILES).some((f) => names.has(f))) out.push(dir);
    for (const e of entries) if (e.isDirectory()) walk(path.join(dir, e.name));
  })(base);
  return out.sort();
}

// university/course/semester/subject/module parts of a module dir
export function moduleParts(dir) {
  const parts = path.relative(DATA_DIR, dir).split(path.sep);
  const [university, course, semester, subject, module] = parts;
  return { university, course, semester, subject, module, key: parts.join("/") };
}

export function loadModule(dir) {
  const result = { dir, ...moduleParts(dir), mcq: [], brief: [], case_study: [], files: {} };
  for (const [section, file] of Object.entries(SECTION_FILES)) {
    const p = path.join(dir, file);
    if (!fs.existsSync(p)) continue;
    const exp = loadTsExports(p);
    const value = Object.values(exp)[0];
    result[section] = Array.isArray(value) ? value : [];
    result.files[section] = p;
  }
  const provenance = path.join(dir, "provenance.json");
  if (fs.existsSync(provenance)) result.provenance = readJson(provenance);
  return result;
}

export const collapse = (s) => String(s ?? "").replace(/\s+/g, " ").trim();

// Loose form for "does this quote appear in the PDF text": lowercase, unify quotes/dashes,
// join hyphenated line breaks, drop everything but letters and digits.
export function looseText(s) {
  return String(s ?? "")
    .toLowerCase()
    .replace(/[‘’‚‛]/g, "'")
    .replace(/[“”„]/g, '"')
    .replace(/[‐-―]/g, "-")
    .replace(/(\w)-\s*\n\s*(\w)/g, "$1$2")
    .replace(/ﬁ/g, "fi")
    .replace(/ﬂ/g, "fl")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function tokens(s) {
  return looseText(s).split(" ").filter((w) => w.length > 2);
}

export function jaccard(a, b) {
  const A = new Set(a), B = new Set(b);
  if (!A.size || !B.size) return 0;
  let inter = 0;
  for (const x of A) if (B.has(x)) inter++;
  return inter / (A.size + B.size - inter);
}

export const sha = (s, n = 12) => crypto.createHash("sha256").update(String(s)).digest("hex").slice(0, n);

// Stable id for a question: derived from its visible content, not its position.
export function itemId(item) {
  return sha(collapse(item.question ?? item.title ?? "").toLowerCase() + "|" + collapse(item.codeBlock ?? ""));
}

export function wordCount(s) {
  return String(s ?? "").replace(/```[\s\S]*?```/g, " ").split(/\s+/).filter(Boolean).length;
}

export function toIdentifier(id) {
  return id.replace(/-/g, "_").replace(/[^a-zA-Z0-9_]/g, "_");
}

// Fisher-Yates with an injectable random source (tests use a seeded one).
export function shuffle(arr, rand = Math.random) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function seededRandom(seed) {
  let h = 2166136261;
  for (const c of String(seed)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const [k, v] = a.slice(2).split("=");
      if (v !== undefined) args[k] = v;
      else if (argv[i + 1] && !argv[i + 1].startsWith("--")) args[k] = argv[++i];
      else args[k] = true;
    } else args._.push(a);
  }
  return args;
}
