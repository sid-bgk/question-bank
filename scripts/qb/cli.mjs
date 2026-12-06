#!/usr/bin/env node
// qb: question-bank toolkit. Run `npm run qb -- help`.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { spawnSync } from "node:child_process";
import {
  ROOT, DATA_DIR, WORK_DIR, rel, readJson, writeJson, listModuleDirs, loadModule, collapse, itemId,
  toIdentifier, shuffle, seededRandom, parseArgs, wordCount,
} from "./lib.mjs";
import { checkModule, checkAcrossModules, checkCandidates, checkEvidence, loadSource, fingerprint, evidenceList, LANGUAGES } from "./checks.mjs";
import { cleanPages, summarizeRemoved } from "./clean.mjs";
import { applyRecallQuota, duplicateTarget, isRepairable, repairPending } from "./rules.mjs";
import { verifyItem, auditLegacyBlock, toolchain, execute } from "./code.mjs";
const args = parseArgs(process.argv.slice(2));
const cmd = args._[0];

const HELP = `qb - question bank toolkit

  extract pdfs/<university>/<course>/<semester>/<subject>.pdf
                                      Whole-subject PDF -> qb-work/<subject>/full.txt and a proposed
                                      chapter split in chapters.json (or pass --subject <key>).
  split --subject <subject key>       Apply chapters.json: one source.txt per module, original
                                      page numbers kept. Marks the split as checked: later extracts
                                      of the identical PDF keep it (extract --resplit to redo).
  extract <pdf> --module <key>        One-module PDF -> qb-work/<key>/source.txt
  merge <key>                         Merge qb-work/<key>/parts/*.json -> candidates.json.
  check <candidates.json> [--coding]  Strict checks on generated questions: evidence quotes,
                                      format, AI phrasing, and compiles/runs every code block.
  blind <candidates.json> [--pending] Write blind.json (no answers) for the blind reviewer.
                                      --pending: only items that have not passed review yet.
  score <candidates.json> <review.json>
                                      Compare the reviewer's answers with the key -> score.json.
  write <candidates.json> --score <score.json> [--name "Module 4: ..."] [--force | --append]
                                      Write the passing items into data/, shuffle options,
                                      wire index.ts files, save provenance.json.
  report <key>                        Write qb-work/<key>/report.md (coverage, drops, samples).
  audit <module or subject key>       Re-check every rejected item's quote against the PDF and group
                                      by reason -> rejected.md. Exit 1 if a quote is not found.
  validate [--ci] [--code] [--module <key>]
                                      Check everything in data/. --ci exits 1 on any error.
                                      --code also compiles programs that contain main().
  run <prog.c> [--stdin <file>]       Compile and run one program like check does (gcc -O0/-O2,
                                      clang + sanitizer) and print its output.
  toolchain                           Show which compilers/interpreters qb found.

<key> is the module path under data/universities, e.g.
  amity-university-online/bca/semester-3/network-basics/module-4-network-layer-ip-addressing-and-subnetting`;

function fail(msg) {
  console.error("qb: " + msg);
  process.exit(2);
}

const workDir = (key) => path.join(WORK_DIR, ...key.split("/"));

function normKey(k) {
  if (!k) fail("missing --module <key>");
  let key = String(k).replace(/\\/g, "/").replace(/\/+$/, "");
  key = key.replace(/^.*data\/universities\//, "");
  if (key.split("/").length !== 5) fail(`module key must be university/course/semester/subject/module, got "${key}"`);
  return key;
}

function printFindings(list, { limit = 400 } = {}) {
  const sorted = [...list].sort((a, b) => (a.severity === b.severity ? 0 : a.severity === "error" ? -1 : 1));
  for (const x of sorted.slice(0, limit)) console.log(`${x.severity === "error" ? "ERROR" : "warn "} [${x.check}] ${x.where}: ${x.message.split("\n")[0]}`);
  if (sorted.length > limit) console.log(`… and ${sorted.length - limit} more`);
}

function summarize(list) {
  const by = {};
  for (const x of list) by[`${x.severity} ${x.check}`] = (by[`${x.severity} ${x.check}`] || 0) + 1;
  return Object.entries(by).sort((a, b) => b[1] - a[1]);
}

// ---------------- extract / split ----------------
const PDF_DIR = path.join(ROOT, "pdfs");
// Margin labels that -layout glues onto body lines ("(c) Amity University Onlineall of the…",
// "Notes   You may compare…"). Removing them keeps sentences intact for exact-quote matching.
const MARGIN_LABELS = [
  [/\(c\)\s*Amity University Online/gi, " "],
  [/^(\s*)Notes(?=\s{2,}|\s*$)/gm, "$1"],
  [/\s{2,}Notes\s*$/gm, ""],
  [/^\s*Amity Directorate of Distance & Online Education\s*$/gm, ""],
];
const cleanPage = (body) => MARGIN_LABELS.reduce((s, [re, by]) => s.replace(re, by), body);
const pageBlock = (n, body) => `=== page ${n} ===\n${body.replace(/[ \t]+$/gm, "")}`;

function pdfPages(pdf) {
  const r = spawnSync("pdftotext", ["-layout", "-enc", "UTF-8", pdf, "-"], { encoding: "utf8", maxBuffer: 512 * 1024 * 1024 });
  if (r.error || r.status !== 0) fail("pdftotext failed (install poppler/xpdf): " + (r.stderr || r.error));
  const raw = r.stdout.split("\f");
  if (raw.length && !raw[raw.length - 1].trim()) raw.pop();
  const labelled = raw.map(cleanPage);
  // Lossless clean-up (see clean.mjs): the cleaned text is what models read; the raw text and a
  // list of everything removed are written next to it. --raw keeps the text exactly as extracted.
  if (args.raw) return { pages: labelled, raw, removed: [] };
  const { pages, removed, problems } = cleanPages(labelled);
  if (problems.length) fail("clean-up would lose words, extraction stopped:\n  " + problems.slice(0, 10).join("\n  "));
  return { pages, raw, removed };
}

// Raw text and the removal log, so every removed string can be audited.
function writeCleanupFiles(dir, base, extracted) {
  fs.writeFileSync(path.join(dir, `${base}.raw.txt`), extracted.raw.map((p, i) => pageBlock(i + 1, p)).join("\n"));
  writeJson(path.join(dir, "removed.json"), { note: "Only repeated page furniture and whitespace are removed; the words of every page are otherwise unchanged.", summary: summarizeRemoved(extracted.removed), removed: extracted.removed });
  const wc = (a) => a.join(" ").split(/\s+/).filter(Boolean).length;
  console.log(`Clean-up: ${extracted.removed.length} repeated header/watermark strings removed (listed in ${rel(path.join(dir, "removed.json"))}), ${wc(extracted.raw)} -> ${wc(extracted.pages)} words, verified word-for-word.`);
}

function pdfMeta(pdf, pages) {
  const empty = pages.map((p, i) => (p.replace(/\s/g, "").length < 40 ? i + 1 : null)).filter(Boolean);
  return {
    pdf: path.basename(pdf),
    pdfPath: rel(path.resolve(pdf)),
    sha256: crypto.createHash("sha256").update(fs.readFileSync(pdf)).digest("hex"),
    pages: pages.length,
    words: wordCount(pages.join("\n")),
    emptyPages: empty,
    extractedAt: new Date().toISOString(),
  };
}

function warnSource(meta, ownKey) {
  // Same PDF already used elsewhere? That is how subjects get mixed up.
  for (const m of listModuleDirs()) {
    const p = path.join(m, "provenance.json");
    if (fs.existsSync(p) && readJson(p).source?.sha256 === meta.sha256 && !rel(m).includes(ownKey))
      console.log(`WARNING: this PDF was already used for ${rel(m)}.`);
  }
  if (meta.emptyPages.length > meta.pages * 0.2)
    console.log(`WARNING: ${meta.emptyPages.length} of ${meta.pages} pages have almost no text. The PDF may be scanned and need OCR first.`);
}

// pdfs/<university>/<course>/<semester>/<subject>.pdf -> subject key
function subjectKeyFromPdf(pdf) {
  const r = path.relative(PDF_DIR, path.resolve(pdf)).split(path.sep);
  if (r[0] === ".." || r.length !== 4) return null;
  return [...r.slice(0, 3), r[3].replace(/\.pdf$/i, "")].join("/");
}

const slug = (s) => String(s).toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").split("-").slice(0, 8).join("-");
const ROMAN = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7, viii: 8, ix: 9, x: 10, xi: 11, xii: 12 };
const HEADING = /^\s*(module|unit|chapter|block|lesson)\s*[-:–.]?\s*(\d{1,2}|[ivx]{1,4})\b\s*[:.\-–)]?\s*(.*)$/i;

// Find where each module/unit/chapter starts. Contents pages (several headings on one page) are skipped,
// and running headers (the same heading on every page) only count where they first appear.
export function detectChapters(pages) {
  const found = [];
  pages.forEach((p, i) => {
    const lines = p.split("\n").map((l) => l.trim()).filter(Boolean);
    const heads = [];
    for (const [li, l] of lines.entries()) {
      const m = l.match(HEADING);
      if (!m || l.length > 120) continue;
      const n = /^\d+$/.test(m[2]) ? Number(m[2]) : ROMAN[m[2].toLowerCase()];
      if (!n) continue;
      // Drop dot leaders, page numbers and margin labels ("Notes") that -layout puts on the same line.
      let title = m[3].replace(/\.{3,}.*$/, "").replace(/\s{2,}(Notes|\(c\).*)$/i, "").replace(/\s+Notes$/, "").replace(/\s+\d+\s*$/, "").trim();
      if (!title && lines[li + 1] && lines[li + 1].length < 100 && !HEADING.test(lines[li + 1])) title = lines[li + 1];
      heads.push({ n, word: m[1].toLowerCase(), title, line: li, dotted: /\.{3,}|\s\d+\s*$/.test(l) });
    }
    const distinct = new Set(heads.map((h) => h.n));
    if (distinct.size >= 3 || heads.some((h) => h.dotted)) return found.push({ page: i + 1, toc: true, heads });
    const top = heads.find((h) => h.line < 15);
    if (top) found.push({ page: i + 1, ...top });
  });
  const toc = found.filter((x) => x.toc);
  const starts = [];
  for (const h of found.filter((x) => !x.toc)) {
    if (starts.some((s) => s.n === h.n)) continue; // running header or later mention
    starts.push(h);
  }
  starts.sort((a, b) => a.page - b.page);
  const tocTitles = new Map(toc.flatMap((t) => t.heads.map((h) => [h.n, h.title])));
  return {
    tocPages: toc.map((t) => t.page),
    chapters: starts.map((s, i) => ({
      number: s.n,
      // The contents page has the full title on one line; headings in the body often wrap.
      title: tocTitles.get(s.n) || s.title || "",
      pages: [s.page, (starts[i + 1]?.page ?? pages.length + 1) - 1],
    })),
  };
}

function cmdExtract() {
  const pdf = args._[1];
  if (!pdf || !fs.existsSync(pdf)) fail("give the path to a PDF (put it in pdfs/)");
  const extracted = pdfPages(pdf);
  const pages = extracted.pages;
  const meta = pdfMeta(pdf, pages);

  if (args.module) {
    // One PDF = one module.
    const key = normKey(args.module);
    const dir = workDir(key);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "source.txt"), pages.map((p, i) => pageBlock(i + 1, p)).join("\n"));
    writeJson(path.join(dir, "source.json"), { module: key, ...meta, pageRange: [1, pages.length] });
    writeCleanupFiles(dir, "source", extracted);
    warnSource(meta, key);
    console.log(`Extracted ${meta.pages} pages, ${meta.words} words -> ${rel(path.join(dir, "source.txt"))}`);
    return;
  }

  // One PDF = whole subject: extract once, propose a chapter split for `qb split`.
  const subjectKey = args.subject ? String(args.subject).replace(/\\/g, "/") : subjectKeyFromPdf(pdf);
  if (!subjectKey || subjectKey.split("/").length !== 4)
    fail("say which subject: --subject university/course/semester/subject, or put the PDF at pdfs/<university>/<course>/<semester>/<subject>.pdf");
  const dir = workDir(subjectKey);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "full.txt"), pages.map((p, i) => pageBlock(i + 1, p)).join("\n"));
  writeJson(path.join(dir, "source.json"), { subject: subjectKey, ...meta });
  writeCleanupFiles(dir, "full", extracted);
  warnSource(meta, subjectKey);

  // A split that already went through `qb split` is kept while the PDF is byte-for-byte the same.
  const chaptersFile = path.join(dir, "chapters.json");
  const saved = fs.existsSync(chaptersFile) ? readJson(chaptersFile) : null;
  if (saved?.checkedFor === meta.sha256 && !args.resplit) {
    console.log(`Extracted ${meta.pages} pages, ${meta.words} words -> ${rel(path.join(dir, "full.txt"))}`);
    for (const m of saved.modules) console.log(`  ${m.id.padEnd(60)} pages ${m.pages[0]}-${m.pages[1]}`);
    console.log(`REUSING CHECKED SPLIT: same PDF as before, ${rel(chaptersFile)} kept. No need to check it again (--resplit to redo). Next: npm run qb -- split --subject ${subjectKey}`);
    return;
  }

  const { chapters, tocPages } = detectChapters(pages);
  // Reuse existing module folder names (module-1-exploring-network) where the subject already has them.
  const subjectDir = path.join(DATA_DIR, ...subjectKey.split("/"));
  const existing = fs.existsSync(subjectDir) ? fs.readdirSync(subjectDir).filter((d) => /^module-\d+/.test(d)) : [];
  const proposal = {
    subject: subjectKey,
    note: "Proposed split. Check it against the PDF's contents page, fix numbers/titles/page ranges, then run `qb split`.",
    tocPages,
    modules: chapters.map((c) => {
      const folder = existing.find((d) => new RegExp(`^module-${c.number}(-|$)`).test(d)) ?? `module-${c.number}${c.title ? "-" + slug(c.title) : ""}`;
      return { id: folder, number: c.number, name: `Module ${c.number}${c.title ? ": " + c.title : ""}`, pages: c.pages, exists: existing.includes(folder) };
    }),
  };
  writeJson(chaptersFile, proposal);
  console.log(`Extracted ${meta.pages} pages, ${meta.words} words -> ${rel(path.join(dir, "full.txt"))}`);
  console.log(tocPages.length ? `Contents page(s): ${tocPages.join(", ")}` : "No contents page detected.");
  if (!chapters.length) console.log("No Module/Unit/Chapter headings found: edit chapters.json by hand from the PDF's contents.");
  for (const m of proposal.modules) console.log(`  ${m.id.padEnd(60)} pages ${m.pages[0]}-${m.pages[1]}${m.exists ? "  (already in data/)" : ""}`);
  console.log(`Proposed split -> ${rel(path.join(dir, "chapters.json"))}. Review it, then: npm run qb -- split --subject ${subjectKey}`);
}

function cmdSplit() {
  const subjectKey = String(args.subject ?? fail("give --subject university/course/semester/subject")).replace(/\\/g, "/");
  const dir = workDir(subjectKey);
  const plan = readJson(path.join(dir, "chapters.json"));
  const meta = readJson(path.join(dir, "source.json"));
  const { pages } = loadSource(path.join(dir, "full.txt"));
  const ranges = plan.modules.map((m) => m.pages);
  for (let i = 0; i < ranges.length; i++) {
    const [a, b] = ranges[i];
    if (!(a >= 1 && b >= a && b <= meta.pages)) fail(`${plan.modules[i].id}: bad page range ${a}-${b}`);
    if (i && a <= ranges[i - 1][1]) fail(`${plan.modules[i].id} overlaps the previous module (pages ${a}-${b})`);
  }
  for (const m of plan.modules) {
    const key = `${subjectKey}/${m.id}`;
    const mdir = workDir(key);
    fs.mkdirSync(mdir, { recursive: true });
    const body = [];
    for (let p = m.pages[0]; p <= m.pages[1]; p++) body.push(pageBlock(p, pages.get(p) ?? "")); // original page numbers kept
    fs.writeFileSync(path.join(mdir, "source.txt"), body.join("\n"));
    writeJson(path.join(mdir, "source.json"), { module: key, name: m.name, ...meta, pageRange: m.pages, words: wordCount(body.join("\n")) });
    console.log(`${m.id.padEnd(60)} pages ${m.pages[0]}-${m.pages[1]} -> ${rel(path.join(mdir, "source.txt"))}`);
  }
  writeJson(path.join(dir, "chapters.json"), { ...plan, checkedFor: meta.sha256 });
}

// ---------------- check ----------------
function walkCodeItems(cand) {
  const out = [];
  (cand.mcq ?? []).forEach((q, i) => out.push([q, `mcq[${i}]`, "mcq"]));
  (cand.brief ?? []).forEach((b, i) => out.push([b, `brief[${i}]`, "brief"]));
  (cand.case_study ?? []).forEach((cs, i) => {
    out.push([cs, `case_study[${i}]`, "case_study"]);
    (cs.mcq ?? []).forEach((q, j) => out.push([q, `case_study[${i}].mcq[${j}]`, "case_study"]));
    (cs.briefs ?? []).forEach((b, j) => out.push([b, `case_study[${i}].briefs[${j}]`, "case_study"]));
  });
  return out;
}

function cmdCheck() {
  const file = args._[1];
  if (!file) fail("give the candidates.json path");
  const cand = readJson(file);
  const key = normKey(cand.module);
  const dir = workDir(key);
  const sourceFile = path.join(dir, "source.txt");
  if (!fs.existsSync(sourceFile)) fail(`no ${rel(sourceFile)}; run qb extract first`);
  const plan = fs.existsSync(path.join(dir, "plan.json")) ? readJson(path.join(dir, "plan.json")) : {};
  const coding = args.coding === true || plan.coding === true;
  const findings = checkCandidates(cand, loadSource(sourceFile), { coding });

  // Questions must not repeat what the subject already has in other modules.
  const existing = new Map();
  for (const m of listModuleDirs()) {
    const k = rel(m).replace("data/universities/", "");
    if (k === key) continue;
    for (const q of loadModule(m).mcq) existing.set(itemId(q), k);
  }
  (cand.mcq ?? []).forEach((q, i) => {
    if (existing.has(itemId(q))) findings.push({ severity: "error", check: "exists-elsewhere", where: `mcq[${i}]`, section: "mcq", id: itemId(q), message: `Already in ${existing.get(itemId(q))}.` });
  });

  let compiled = 0;
  for (const [item, where, section] of walkCodeItems(cand)) {
    if (!collapse(item.codeBlock) && !item.verify) continue;
    if (collapse(item.codeBlock) && !item.verify && where.includes("case_study"))
      findings.push({ severity: "error", check: "verify-missing", where, section, id: itemId(item), message: "Has code but no verify block." });
    if (item.verify) {
      compiled++;
      findings.push(...verifyItem(item, where).map((x) => ({ ...x, section, id: itemId(item) })));
    }
  }
  const errors = findings.filter((x) => x.severity === "error");
  const failedIds = new Set(errors.map((x) => x.id));
  const result = {
    module: key,
    checkedAt: new Date().toISOString(),
    counts: { mcq: cand.mcq?.length ?? 0, brief: cand.brief?.length ?? 0, case_study: cand.case_study?.length ?? 0, codeRuns: compiled },
    failedItems: [...failedIds],
    findings,
  };
  writeJson(path.join(dir, "check.json"), result);
  printFindings(findings);
  const c = result.counts;
  console.log(`\nChecked ${c.mcq} MCQs, ${c.brief} briefs, ${c.case_study} case studies, ${compiled} programs compiled and run.`);
  console.log(`${errors.length} errors on ${failedIds.size} failing items, ${findings.length - errors.length} warnings -> ${rel(path.join(dir, "check.json"))}`);
  process.exit(errors.length ? 1 : 0);
}

// ---------------- blind / score ----------------
function blindItems(cand) {
  const items = [];
  const rand = seededRandom("blind:" + cand.module);
  const mcq = (q, section, extra = {}) => ({
    id: itemId(q), section, ...extra, question: q.question, codeBlock: q.codeBlock || undefined, language: q.language || undefined,
    options: shuffle(q.options, rand),
  });
  (cand.mcq ?? []).forEach((q) => items.push(mcq(q, "mcq")));
  (cand.brief ?? []).forEach((b) => items.push({ id: itemId(b), section: "brief", question: b.question, codeBlock: b.codeBlock || undefined, answer: b.answer }));
  (cand.case_study ?? []).forEach((cs) => {
    items.push({ id: itemId(cs), section: "case_study", title: cs.title, description: cs.description, codeBlock: cs.codeBlock || undefined });
    (cs.mcq ?? []).forEach((q) => items.push(mcq(q, "case_study_mcq", { caseStudy: itemId(cs) })));
    (cs.briefs ?? []).forEach((b) => items.push({ id: itemId(b), section: "case_study_brief", caseStudy: itemId(cs), question: b.question, answer: b.answer }));
  });
  return items;
}

function cmdBlind() {
  const cand = readJson(args._[1] ?? fail("give the candidates.json path"));
  const key = normKey(cand.module);
  let items = blindItems(cand);
  const scoreFile = path.join(workDir(key), "score.json");
  let alreadyPassed;
  if (args.pending && fs.existsSync(scoreFile)) {
    // Only items that have not passed review yet (new or rewritten ones get a new id).
    const prev = readJson(scoreFile).results;
    // Duplicates and over-quota recall are final unless rewritten (a new question text gets a new id).
    const open = (b) => !prev[b.id]?.pass && !prev[b.id]?.overQuota && !prev[b.id]?.duplicateOf;
    const pendingCases = new Set(items.filter((b) => b.caseStudy && open(b)).map((b) => b.caseStudy));
    const all = items;
    items = items.filter((b) => open(b) || pendingCases.has(b.id) || (b.caseStudy && pendingCases.has(b.caseStudy)));
    // So the reviewer can still spot repeats of questions that are already in. No answers here.
    const underReview = new Set(items.map((b) => b.id));
    alreadyPassed = all.filter((b) => !underReview.has(b.id) && prev[b.id]?.pass).map((b) => ({ id: b.id, section: b.section, question: b.question ?? b.title }));
  }
  const out = path.join(workDir(key), "blind.json");
  writeJson(out, { module: key, source: rel(path.join(workDir(key), "source.txt")), items, alreadyPassed });
  console.log(`${items.length} items -> ${rel(out)} (MCQ answers removed; briefs keep their answers for fact-checking)`);
}

// Merge writer outputs (qb-work/<key>/parts/*.json) into candidates.json, dropping exact repeats.
function cmdMerge() {
  const key = normKey(args._[1] ?? args.module);
  const dir = workDir(key);
  const partsDir = path.join(dir, "parts");
  if (!fs.existsSync(partsDir)) fail(`no ${rel(partsDir)}`);
  const merged = { module: key, mcq: [], brief: [], case_study: [] };
  const seen = new Set();
  let dupes = 0;
  for (const f of fs.readdirSync(partsDir).filter((f) => f.endsWith(".json")).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))) {
    const part = readJson(path.join(partsDir, f));
    for (const s of ["mcq", "brief", "case_study"])
      for (const item of part[s] ?? []) {
        const id = itemId(item);
        if (seen.has(id)) { dupes++; continue; }
        seen.add(id);
        merged[s].push(item);
      }
  }
  writeJson(path.join(dir, "candidates.json"), merged);
  console.log(`Merged ${merged.mcq.length} MCQs, ${merged.brief.length} briefs, ${merged.case_study.length} case studies (${dupes} repeats dropped) -> ${rel(path.join(dir, "candidates.json"))}`);
}

// Pass rules: the reviewer must reach the keyed answer on its own and rate the item well.
// depth 2 = recall of a key definition, capped at 30% of a module's MCQs (see rules.mjs);
// depth 1 = page trivia (years, step numbers, names) and fails.
const MIN_SCORE = { grounded: 4, clarity: 4, distractors: 3, depth: 2, accuracy: 4, completeness: 3 };

function cmdScore() {
  const cand = readJson(args._[1] ?? fail("give the candidates.json path"));
  const review = readJson(args._[2] ?? fail("give the review.json path"));
  const key = normKey(cand.module);
  const reviews = new Map((review.items ?? review).map((r) => [r.id, r]));
  const answers = new Map();
  const compilerChecked = new Set(); // output questions whose answer the compiler already proved
  for (const [item] of walkCodeItems(cand)) {
    if (item.options) answers.set(itemId(item), collapse(item.answer));
    if (item.verify?.expect === "output") compilerChecked.add(itemId(item));
  }
  const scoreFile = path.join(workDir(key), "score.json");
  const before = fs.existsSync(scoreFile) ? readJson(scoreFile) : { results: {} };
  const previous = before.results;
  const rounds = [...new Set([...(before.rounds ?? []), ...(reviews.size ? [path.basename(args._[2])] : [])])];
  const checkFile = path.join(workDir(key), "check.json");
  const failedChecks = new Set(fs.existsSync(checkFile) ? readJson(checkFile).failedItems : []);
  const results = {};
  for (const b of blindItems(cand)) {
    const r = reviews.get(b.id);
    const reasons = [];
    const notes = [];
    const prev = previous[b.id];
    if (!r && (prev?.pass || prev?.overQuota)) { // passed review in an earlier round; the quota is re-applied below
      results[b.id] = { ...prev, pass: true, overQuota: false, reasons: [] };
      continue;
    }
    if (!r && prev?.duplicateOf) { results[b.id] = prev; continue; }
    if (!r) reasons.push("not reviewed");
    else {
      if (answers.has(b.id)) {
        const wrong = collapse(r.chosen) !== answers.get(b.id);
        // The compiler is the authority on program output; a reviewer mis-trace only marks it as hard.
        if (wrong && compilerChecked.has(b.id)) notes.push(`reviewer traced "${r.chosen}" (hard question; compiler-verified)`);
        else if (wrong) reasons.push(`reviewer chose "${r.chosen}", key says "${answers.get(b.id)}"`);
        if (r.ambiguous) reasons.push("reviewer found more than one defensible option" + (r.otherDefensible?.length ? `: ${r.otherDefensible.join(" | ")}` : ""));
      }
      if (r.outsideSource) reasons.push("needs knowledge that is not in the PDF");
      for (const e of r.factualErrors ?? []) reasons.push("factual error: " + e);
      for (const [k, min] of Object.entries(MIN_SCORE)) if (r.scores && k in r.scores && r.scores[k] < min) reasons.push(`${k} ${r.scores[k]}/5`);
      if (r.verdict === "reject") reasons.push("reviewer rejected: " + (r.problems || "no reason given"));
    }
    const duplicateOf = duplicateTarget(b.id, reviews) ?? undefined;
    if (duplicateOf) reasons.push("duplicate: tests the same fact as " + duplicateOf);
    results[b.id] = { section: b.section, pass: reasons.length === 0, reasons, notes, scores: r?.scores, problems: r?.problems, duplicateOf };
  }
  // A case study only passes if its own text and all its questions pass.
  for (const b of blindItems(cand)) if (b.caseStudy && !results[b.id].pass) {
    results[b.caseStudy].pass = false;
    results[b.caseStudy].reasons.push(`its question ${b.id} failed`);
  }
  const eligible = Object.keys(results).filter((id) => results[id].section === "mcq" && results[id].pass && !failedChecks.has(id));
  const overQuota = applyRecallQuota(results, eligible);
  for (const [id, v] of Object.entries(results)) v.repairable = isRepairable(id, v, failedChecks);
  const out = path.join(workDir(key), "score.json");
  const failed = Object.entries(results).filter(([, v]) => !v.pass);
  writeJson(out, { module: key, scoredAt: new Date().toISOString(), rounds, results });
  for (const [id, v] of failed) console.log(`FAIL ${v.section} ${id}: ${v.reasons.join("; ")}`);
  console.log(`\n${Object.keys(results).length - failed.length} passed, ${failed.length} failed -> ${rel(out)}`);
  if (overQuota) console.log(`${overQuota} recall MCQs dropped by the recall quota.`);
  const todo = repairPending({ rounds, results }, failedChecks);
  if (todo.length) console.log(`REPAIR REQUIRED before write: ${todo.length} items can be fixed ("repairable": true in score.json). Fix them, then check, blind --pending, review into review-2.json, score.`);
  process.exit(failed.length ? 1 : 0);
}

// ---------------- write ----------------
const typesImport = (moduleDir) => path.relative(moduleDir, path.join(ROOT, "data", "types")).split(path.sep).join("/");

const cleanMcq = (q, rand) => ({
  question: q.question, codeBlock: q.codeBlock ?? "", language: q.codeBlock ? (q.language ?? "").toLowerCase() : "",
  options: shuffle(q.options, rand), answer: q.answer, explanation: q.explanation ?? "",
});
const cleanBrief = (b) => ({ question: b.question, answer: b.answer, codeBlock: b.codeBlock ?? "", language: b.codeBlock ? (b.language ?? "").toLowerCase() : "" });

function tsFile(moduleDir, type, name, value) {
  return `import { ${type} } from '${typesImport(moduleDir)}';\n\nexport const ${name}: ${type}[] = ${JSON.stringify(value, null, 2)};\n`;
}

// Add `ident` (imported from ./folder) to the array `field` of an index.ts, creating it if needed.
function wireIndex(indexFile, { type, exportName, id, name, field, childFolder, childIdent }) {
  const depth = path.relative(path.join(ROOT, "data"), path.dirname(indexFile)).split(path.sep).length;
  const typesPath = Array(depth).fill("..").join("/") + "/types";
  let src = fs.existsSync(indexFile)
    ? fs.readFileSync(indexFile, "utf8")
    : `import { ${type} } from '${typesPath}';\n\nexport const ${exportName}: ${type} = {\n    id: "${id}",\n    name: "${name}",\n    ${field}: []\n};\n`;
  const importLine = `import { ${childIdent} } from './${childFolder}';`;
  if (!src.includes(importLine)) {
    const lines = src.split("\n");
    let last = -1;
    lines.forEach((l, i) => { if (/^import /.test(l)) last = i; });
    lines.splice(last + 1, 0, importLine);
    src = lines.join("\n");
  }
  const re = new RegExp(`(${field}:\\s*\\[)([\\s\\S]*?)(\\])`);
  const m = src.match(re);
  if (!m) fail(`cannot find "${field}: [...]" in ${rel(indexFile)}`);
  const items = m[2].split(",").map((s) => s.trim()).filter(Boolean);
  if (!items.includes(childIdent)) {
    items.push(childIdent);
    items.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  }
  src = src.replace(re, `$1${items.join(", ")}$3`);
  fs.writeFileSync(indexFile, src);
}

function cmdWrite() {
  const cand = readJson(args._[1] ?? fail("give the candidates.json path"));
  const key = normKey(cand.module);
  const dir = workDir(key);
  const scoreFile = args.score ?? path.join(dir, "score.json");
  const checkFile = path.join(dir, "check.json");
  if (!fs.existsSync(scoreFile) || !fs.existsSync(checkFile)) fail("run qb check and qb score first");
  const score = readJson(scoreFile).results;
  const failedChecks = new Set(readJson(checkFile).failedItems);
  const ok = (item) => score[itemId(item)]?.pass === true && !failedChecks.has(itemId(item));

  const todo = repairPending(readJson(scoreFile), failedChecks);
  if (todo.length) fail(`repair round not done: ${todo.length} items can be fixed (${todo.slice(0, 5).join(", ")}${todo.length > 5 ? ", …" : ""}). Fix them, run check and blind --pending, review into review-2.json, then score.`);

  const moduleDir = path.join(DATA_DIR, ...key.split("/"));
  const hasContent = ["mcq.ts", "brief.ts", "case-study.ts"].some((f) => fs.existsSync(path.join(moduleDir, f)) && fs.statSync(path.join(moduleDir, f)).size > 200);
  if (hasContent && !args.force && !args.append) fail(`${rel(moduleDir)} already has questions. Pass --force to replace them, or --append to keep them and add the new passing ones.`);

  const rand = seededRandom("write:" + key);
  const mcq = (cand.mcq ?? []).filter(ok).map((q) => cleanMcq(q, rand));
  const brief = (cand.brief ?? []).filter(ok).map(cleanBrief);
  const case_study = (cand.case_study ?? []).filter(ok).map((cs) => ({
    title: cs.title, description: cs.description, codeBlock: cs.codeBlock ?? "", language: cs.codeBlock ? (cs.language ?? "").toLowerCase() : "",
    mcq: (cs.mcq ?? []).map((q) => cleanMcq(q, rand)), briefs: (cs.briefs ?? []).map(cleanBrief),
  }));
  if (!mcq.length) fail("no MCQ passed; nothing written");

  // --append: keep every existing question exactly as it is and add only new items that passed.
  let existingProvenance = {};
  if (args.append && hasContent) {
    const have = loadModule(moduleDir);
    const haveIds = new Set([...have.mcq, ...have.brief, ...have.case_study].map(itemId));
    const fresh = (arr) => arr.filter((x) => !haveIds.has(itemId(x)));
    const added = { mcq: fresh(mcq), brief: fresh(brief), case_study: fresh(case_study) };
    console.log(`append: ${have.mcq.length} existing MCQs kept, +${added.mcq.length} MCQs, +${added.brief.length} briefs, +${added.case_study.length} case studies`);
    mcq.splice(0, mcq.length, ...have.mcq, ...added.mcq);
    brief.splice(0, brief.length, ...have.brief, ...added.brief);
    case_study.splice(0, case_study.length, ...have.case_study, ...added.case_study);
    existingProvenance = have.provenance?.items ?? {};
  }

  fs.mkdirSync(moduleDir, { recursive: true });
  fs.writeFileSync(path.join(moduleDir, "mcq.ts"), tsFile(moduleDir, "MCQ", "mcq", mcq));
  fs.writeFileSync(path.join(moduleDir, "brief.ts"), tsFile(moduleDir, "Brief", "brief", brief));
  fs.writeFileSync(path.join(moduleDir, "case-study.ts"), tsFile(moduleDir, "CaseStudy", "case_study", case_study));

  const [, , , subject, moduleId] = key.split("/");
  const plan = fs.existsSync(path.join(dir, "plan.json")) ? readJson(path.join(dir, "plan.json")) : {};
  const moduleName = args.name ?? plan.name ?? moduleId;
  const ident = toIdentifier(moduleId); // lib/questionBank.ts getModule() relies on this exact name
  fs.writeFileSync(path.join(moduleDir, "index.ts"),
    `import { Module } from '${typesImport(moduleDir)}';\nimport { mcq } from './mcq';\nimport { brief } from './brief';\nimport { case_study } from './case-study';\n\nexport const ${ident}: Module = {\n    id: "${moduleId}",\n    name: ${JSON.stringify(moduleName)},\n    mcq,\n    brief,\n    case_study\n};\n`);

  const subjectDir = path.dirname(moduleDir);
  wireIndex(path.join(subjectDir, "index.ts"), {
    type: "Subject", exportName: toIdentifier(subject), id: subject, name: plan.subjectName ?? subject, field: "modules", childFolder: moduleId, childIdent: ident,
  });
  const semesterDir = path.dirname(subjectDir);
  wireIndex(path.join(semesterDir, "index.ts"), {
    type: "Semester", exportName: toIdentifier(path.basename(semesterDir)), id: path.basename(semesterDir),
    name: path.basename(semesterDir).replace(/^semester-(\d+)$/, "Semester $1"),
    field: "subjects", childFolder: subject, childIdent: toIdentifier(subject),
  });
  // A new semester must also be listed in the course, or the app never shows it.
  const courseIndex = path.join(path.dirname(semesterDir), "index.ts");
  if (fs.existsSync(courseIndex))
    wireIndex(courseIndex, {
      type: "Course", field: "semesters", childFolder: path.basename(semesterDir), childIdent: toIdentifier(path.basename(semesterDir)),
    });

  // Provenance: where every question came from and how it was checked. Not shown to students.
  const source = readJson(path.join(dir, "source.json"));
  const items = { ...existingProvenance };
  for (const [item, where, section] of walkCodeItems(cand)) {
    const id = itemId(item);
    if (!ok(item) || (where.includes("].") && !ok(cand.case_study[Number(where.match(/\d+/)[0])]))) continue;
    items[id] = { section, sectionRef: item.section, level: item.level, kind: item.kind, evidence: evidenceList(item), verify: item.verify, review: score[id]?.scores };
  }
  writeJson(path.join(moduleDir, "provenance.json"), {
    source: { pdf: source.pdf, sha256: source.sha256, pages: source.pages },
    generatedAt: new Date().toISOString(), generator: "generate-questions skill + qb", items,
  });
  console.log(`Wrote ${mcq.length} MCQs, ${brief.length} briefs, ${case_study.length} case studies to ${rel(moduleDir)}`);
  const dropped = walkCodeItems(cand).filter(([i, w]) => !w.includes("].") && !ok(i)).length;
  if (dropped) console.log(`${dropped} items were dropped (failed checks or review). See qb report.`);
}

// ---------------- report ----------------
function cmdReport() {
  const key = normKey(args._[1] ?? args.module);
  const dir = workDir(key);
  const cand = readJson(path.join(dir, "candidates.json"));
  const check = fs.existsSync(path.join(dir, "check.json")) ? readJson(path.join(dir, "check.json")) : { findings: [], failedItems: [] };
  const score = fs.existsSync(path.join(dir, "score.json")) ? readJson(path.join(dir, "score.json")).results : {};
  const plan = fs.existsSync(path.join(dir, "plan.json")) ? readJson(path.join(dir, "plan.json")) : { sections: [] };
  const source = readJson(path.join(dir, "source.json"));
  const failed = new Set(check.failedItems);
  const passes = (i) => score[itemId(i)]?.pass && !failed.has(itemId(i));
  const kept = (cand.mcq ?? []).filter(passes);
  const count = (arr, k) => arr.reduce((m, x) => ((m[x[k] ?? "?"] = (m[x[k] ?? "?"] || 0) + 1), m), {});
  const L = [];
  L.push(`# ${plan.name ?? key}`, "", `Source: ${source.pdf} (${source.pages} pages), sha256 ${source.sha256.slice(0, 12)}`, "");
  L.push("| | Generated | Kept |", "|---|---|---|");
  for (const s of ["mcq", "brief", "case_study"]) L.push(`| ${s} | ${(cand[s] ?? []).length} | ${(cand[s] ?? []).filter(passes).length} |`);
  L.push("", "## Coverage by section", "", "| Section | Pages | Planned MCQs | Kept MCQs |", "|---|---|---|---|");
  for (const s of plan.sections ?? []) L.push(`| ${s.id} ${s.title} | ${(s.pages ?? []).join("-")} | ${s.budget?.mcq ?? ""} | ${kept.filter((q) => q.section === s.id).length} |`);
  L.push("", `Levels: ${JSON.stringify(count(kept, "level"))}`, `Kinds: ${JSON.stringify(count(kept, "kind"))}`);
  L.push(`Programs compiled and run: ${check.counts?.codeRuns ?? 0}`);
  const dropped = [];
  for (const [item, where] of walkCodeItems(cand)) {
    if (where.includes("].")) continue;
    const id = itemId(item);
    if (passes(item)) continue;
    const why = [...check.findings.filter((x) => x.id === id && x.severity === "error").map((x) => x.message.split("\n")[0]), ...(score[id]?.reasons ?? [])];
    dropped.push(`- **${where}** ${collapse(item.question ?? item.title).slice(0, 110)}\n  - ${why.join("\n  - ") || "not scored"}`);
  }
  L.push("", `## Dropped (${dropped.length})`, "", ...(dropped.length ? dropped : ["None."]));
  const rand = seededRandom(key + source.sha256);
  L.push("", "## Spot-check sample", "", "Five random kept MCQs. Read these against the PDF pages listed.", "");
  for (const q of shuffle(kept, rand).slice(0, 5)) {
    const e = evidenceList(q)[0] ?? {};
    L.push(`**${collapse(q.question)}**`, "");
    if (q.codeBlock) L.push("```" + (q.language ?? ""), q.codeBlock, "```", "");
    L.push(...q.options.map((o) => `- ${o === q.answer ? "**✓ " + o + "**" : o}`), "", `> p.${e.page}: "${collapse(e.quote)}"`, "");
  }
  const out = path.join(dir, "report.md");
  fs.writeFileSync(out, L.join("\n") + "\n");
  console.log(`Report -> ${rel(out)}`);
}

// ---------------- audit ----------------
// Every item that does not reach data/: is it still derived from the PDF, and why was it rejected?
const AUDIT_GROUPS = {
  "quote-problem": "Quote NOT found in the PDF (not proven to come from it)",
  "claims-beyond-pdf": "Claims or knowledge beyond the PDF (reviewer)",
  "answer-disputed": "Answer disputed, ambiguous or weakly supported",
  "check-failed": "Quote is in the PDF, failed another automatic check",
  "not-reviewed": "Quote is in the PDF, never reviewed",
  "rejected-for-quality": "Supported by the PDF, rejected for quality",
  "case-study-child-failed": "Case studies dropped because one of their questions failed",
  "passed-dropped-with-case-study": "Passed everything, dropped only with their case study",
};

function auditModule(key) {
  const dir = workDir(key);
  for (const f of ["candidates.json", "source.txt", "check.json", "score.json"])
    if (!fs.existsSync(path.join(dir, f))) fail("audit " + key + ": missing " + f + "; run qb check and qb score first");
  const cand = readJson(path.join(dir, "candidates.json"));
  const source = loadSource(path.join(dir, "source.txt"));
  const check = readJson(path.join(dir, "check.json"));
  const score = readJson(path.join(dir, "score.json")).results;
  const reviews = new Map(); // later review rounds override earlier ones
  for (const f of fs.readdirSync(dir).filter((f) => /^review(-\d+)?\.json$/.test(f)).sort())
    for (const r of readJson(path.join(dir, f)).items ?? []) reviews.set(r.id, r);
  const failed = new Set(check.failedItems);
  const passes = (item) => score[itemId(item)]?.pass === true && !failed.has(itemId(item));

  const dropped = [];
  let total = 0;
  for (const [item, where] of walkCodeItems(cand)) {
    total++;
    const nested = where.includes("].");
    const parent = nested ? cand.case_study[Number(where.match(/\d+/)[0])] : null;
    if (passes(item) && (!parent || passes(parent))) continue;
    const id = itemId(item);
    const s = score[id];
    const r = reviews.get(id) ?? {};
    const quoteErrors = checkEvidence(item, where, source).map((x) => x.message);
    const checkErrors = check.findings.filter((x) => x.id === id && x.severity === "error").map((x) => x.message.split("\n")[0]);
    let group;
    if (quoteErrors.length) group = "quote-problem";
    else if (failed.has(id)) group = "check-failed";
    else if (s?.pass) group = "passed-dropped-with-case-study";
    else if (!reviews.has(id)) group = "not-reviewed";
    else if (!nested && where.startsWith("case_study") && s?.reasons?.every((x) => x.startsWith("its question"))) group = "case-study-child-failed";
    else if (r.outsideSource || r.factualErrors?.length) group = "claims-beyond-pdf";
    else if (r.ambiguous || (item.options && collapse(r.chosen) !== collapse(item.answer)) || (r.scores?.grounded ?? 5) < 4) group = "answer-disputed";
    else group = "rejected-for-quality";
    dropped.push({ id, where, group, question: collapse(item.question ?? item.title), answer: item.options ? item.answer : undefined,
      evidence: evidenceList(item), reasons: [...new Set([...quoteErrors, ...checkErrors, ...(s?.reasons ?? [])])] });
  }

  const count = (g) => dropped.filter((x) => x.group === g).length;
  const L = ["# Rejected items: " + key, "",
    dropped.length + " of " + total + " items do not reach data/. Every quote was re-checked against the PDF text: " + count("quote-problem") + " item(s) with a quote not found.",
    "", "A quote found in the PDF shows where an item came from. It does not prove the answer is right.", ""];
  for (const [g, title] of Object.entries(AUDIT_GROUPS)) {
    if (!count(g)) continue;
    L.push("## " + title + " (" + count(g) + ")", "");
    for (const x of dropped.filter((d) => d.group === g)) {
      L.push("- **" + x.where + "** (" + x.id + ") " + x.question);
      if (x.answer) L.push("  - Keyed answer: " + x.answer);
      for (const e of x.evidence) L.push("  - PDF p." + e.page + ': "' + collapse(e.quote) + '"');
      if (x.reasons.length) L.push("  - Why: " + x.reasons.join("; "));
    }
    L.push("");
  }
  fs.writeFileSync(path.join(dir, "rejected.md"), L.join("\n") + "\n");
  writeJson(path.join(dir, "audit.json"), { module: key, total, dropped });
  console.log(key.split("/").pop() + ": " + dropped.length + "/" + total + " rejected -> " + rel(path.join(dir, "rejected.md")));
  for (const [g, title] of Object.entries(AUDIT_GROUPS)) if (count(g)) console.log("  " + String(count(g)).padStart(4) + "  " + title);
  return count("quote-problem");
}

// A module key audits one module; a subject key audits every scored module of that subject.
function cmdAudit() {
  const arg = String(args._[1] ?? args.module ?? fail("give a module or subject key")).replace(/\\/g, "/").replace(/\/+$/, "");
  let keys = [arg];
  if (arg.split("/").length === 4)
    keys = fs.readdirSync(workDir(arg)).filter((d) => fs.existsSync(path.join(workDir(arg), d, "score.json"))).sort().map((d) => arg + "/" + d);
  if (!keys.length) fail("no scored modules under " + arg);
  const unproven = keys.map((k) => auditModule(normKey(k))).reduce((a, b) => a + b, 0);
  process.exit(unproven ? 1 : 0);
}

// ---------------- validate ----------------
function cmdValidate() {
  const dirs = listModuleDirs().filter((d) => !args.module || rel(d).includes(normKey(args.module)));
  const mods = [];
  const findings = [];
  for (const d of dirs) {
    try {
      mods.push(loadModule(d));
    } catch (e) {
      findings.push({ severity: "error", check: "load-failed", where: rel(d), module: rel(d), section: "", id: "load", message: e.message });
    }
  }
  for (const m of mods) findings.push(...checkModule(m));
  findings.push(...checkAcrossModules(mods));
  if (args.code) {
    for (const m of mods)
      for (const sec of ["mcq", "brief"])
        m[sec].forEach((item, i) => findings.push(...auditLegacyBlock(item, `${m.key} ${sec}[${i}]`).map((x) => ({ ...x, module: m.key, section: sec, id: itemId(item) }))));
  }
  for (const x of findings) x.fingerprint = fingerprint(x);

  const errors = findings.filter((x) => x.severity === "error");
  const qCount = mods.reduce((s, m) => s + m.mcq.length, 0);

  console.log(`Checked ${mods.length} modules, ${qCount} MCQs.\n\nSummary:`);
  for (const [k, n] of summarize(findings)) console.log(`  ${String(n).padStart(5)}  ${k}`);
  if (args.ci) {
    console.log(`\n${errors.length} errors.`);
    if (errors.length) {
      console.log("");
      printFindings(errors, { limit: 200 });
      process.exit(1);
    }
  } else {
    console.log("");
    printFindings(errors, { limit: Number(args.limit ?? 60) });
  }
  if (args.json) writeJson(args.json, findings);
}

// Compile and run one program the way `check` does, for writers testing their code.
function cmdRun() {
  const file = args._[1] ?? fail("give a .c, .cpp, .py or .java file");
  const lang = file.endsWith(".cpp") ? "cpp" : file.endsWith(".py") ? "python" : file.endsWith(".java") ? "java" : "c";
  const stdin = args.stdin ? fs.readFileSync(args.stdin, "utf8") : "";
  const r = execute(fs.readFileSync(file, "utf8"), lang, stdin, { mainClass: args["main-class"] });
  if (r.unavailable) fail(r.unavailable);
  if (!r.compiled) {
    console.log("COMPILE FAILED\n" + r.compileLog);
    process.exit(1);
  }
  if (r.warnings) console.log("WARNINGS\n" + r.warnings + "\n");
  for (const x of r.runs) console.log(`[${x.variant}] ${x.compileFailed ? "compile failed" : `exit ${x.status}${x.timedOut ? " (timeout)" : ""}`}`);
  if (!r.clean) for (const x of r.runs) if (x.stderr?.trim()) { console.log(`----- stderr [${x.variant}] -----
${x.stderr.trim()}`); break; }
  console.log(r.ubsanTripped ? "UNDEFINED BEHAVIOUR detected by sanitizer" : r.consistent ? "same output in all builds" : "OUTPUT DIFFERS between builds (undefined/unspecified behaviour)");
  console.log("----- stdout -----\n" + r.output);
  process.exit(r.clean && r.consistent && !r.ubsanTripped ? 0 : 1);
}

function cmdToolchain() {
  const t = toolchain();
  for (const [k, v] of Object.entries(t)) if (!k.startsWith("_")) console.log(`${k.padEnd(8)} ${v ?? "NOT FOUND"}`);
  const pdftotext = spawnSync("pdftotext", ["-v"], { encoding: "utf8" });
  console.log(`pdftotext ${pdftotext.error ? "NOT FOUND" : (pdftotext.stderr || pdftotext.stdout).split("\n")[0]}`);
  console.log(`languages ${LANGUAGES.join(", ")}`);
}

const commands = { run: cmdRun, extract: cmdExtract, split: cmdSplit, merge: cmdMerge, check: cmdCheck, blind: cmdBlind, score: cmdScore, write: cmdWrite, report: cmdReport, audit: cmdAudit, validate: cmdValidate, toolchain: cmdToolchain };
if (!commands[cmd]) {
  console.log(HELP);
  process.exit(cmd && cmd !== "help" ? 2 : 0);
}
commands[cmd]();
