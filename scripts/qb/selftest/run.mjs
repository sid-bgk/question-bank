// Self-test: proves the checks still catch bad questions. Runs in CI and with `npm run qb:selftest`.
// Uses a generated 8-page PDF and candidates.json, which has one good question and four planted faults.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { cleanPages, verifyLossless } from "../clean.mjs";
import { applyRecallQuota, duplicateTarget, repairPending } from "../rules.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const cli = path.join(here, "..", "cli.mjs");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "qb-selftest-"));
const env = { ...process.env, QB_WORK_DIR: path.join(tmp, "work") };
const SUBJECT = "selftest-uni/bca/semester-1/selftest-subject";
const MODULE = `${SUBJECT}/module-3-programming-sockets-in-c`;
let failures = 0;

const qb = (...args) => spawnSync(process.execPath, [cli, ...args], { env, encoding: "utf8" });
function expect(name, ok, detail = "") {
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok || !detail ? "" : "\n     " + detail}`);
  if (!ok) failures++;
}

try {
  // Lossless clean-up: only repeated page furniture and whitespace may go, never a word of content.
  {
    const topic = ["alpha", "bravo", "charlie", "delta", "echo", "foxtrot", "golf", "hotel", "india", "juliet"];
    const body = (n) => `    Real teaching sentence number ${n} about ${topic[n]} routing\n\n\n\n        int x = ${n};\n\n    Another line for page ${n}, kept intact`;
    const raw = Array.from({ length: 10 }, (_, i) =>
      `Network Basics ${i + 1}\n${body(i)}\n   Amity University Online\n   Some code line ${topic[i]}   Amity University Online`);
    const { pages, removed, problems } = cleanPages(raw);
    const joined = pages.join("\n");
    expect("clean-up proves itself lossless", problems.length === 0, problems.join("; "));
    expect("clean-up removes running header and watermark", !/Amity University Online|Network Basics \d/.test(joined));
    expect("clean-up logs every removed string", removed.length >= 20, String(removed.length));
    expect("clean-up keeps every content word",
      Array.from({ length: 10 }, (_, i) => `Real teaching sentence number ${i} about ${topic[i]} routing`).every((s) => joined.includes(s)) &&
      joined.includes("Some code line juliet") && joined.includes("int x = 9;"));
    const tampered = verifyLossless(raw, pages.map((p) => p.replace("routing", "")), removed);
    expect("lossless check catches a dropped word", tampered.length > 0);
    // A short phrase that repeats only a few times is content, not furniture.
    const few = cleanPages(Array.from({ length: 10 }, (_, i) => (i < 2 ? "Summary of results\nbody text here" : "body text here")));
    expect("clean-up keeps phrases that are not on many pages", few.pages[0].includes("Summary of results"));
  }
  const pdf = path.join(tmp, "selftest.pdf");
  spawnSync(process.execPath, [path.join(here, "make-pdf.mjs"), pdf]);

  const ex = qb("extract", pdf, "--subject", SUBJECT);
  expect("extract succeeds", ex.status === 0, ex.stderr);
  const chapters = JSON.parse(fs.readFileSync(path.join(tmp, "work", ...SUBJECT.split("/"), "chapters.json"), "utf8"));
  expect("contents page detected", JSON.stringify(chapters.tocPages) === "[2]", JSON.stringify(chapters.tocPages));
  expect("3 modules found with correct page ranges",
    JSON.stringify(chapters.modules.map((m) => m.pages)) === "[[3,4],[5,6],[7,8]]", JSON.stringify(chapters.modules));
  expect("module folders named from titles", chapters.modules[2]?.id === "module-3-programming-sockets-in-c", chapters.modules[2]?.id);

  const sp = qb("split", "--subject", SUBJECT);
  expect("split succeeds", sp.status === 0, sp.stderr);
  const src = fs.readFileSync(path.join(tmp, "work", ...MODULE.split("/"), "source.txt"), "utf8");
  expect("split keeps original page numbers", src.startsWith("=== page 7 ===") && src.includes("=== page 8 ==="));

  const chaptersPath = path.join(tmp, "work", ...SUBJECT.split("/"), "chapters.json");
  const corrected = JSON.parse(fs.readFileSync(chaptersPath, "utf8"));
  corrected.modules[0].name = "Module 1: Corrected By Hand";
  fs.writeFileSync(chaptersPath, JSON.stringify(corrected));
  const firstName = () => JSON.parse(fs.readFileSync(chaptersPath, "utf8")).modules[0].name;
  const again = qb("extract", pdf, "--subject", SUBJECT);
  expect("same PDF reuses the checked split", /REUSING CHECKED SPLIT/.test(again.stdout) && firstName() === "Module 1: Corrected By Hand", again.stdout);
  qb("extract", pdf, "--subject", SUBJECT, "--resplit");
  expect("--resplit proposes the split again", firstName() !== "Module 1: Corrected By Hand", firstName());
  qb("split", "--subject", SUBJECT);
  fs.appendFileSync(pdf, "\n% edited\n"); // different bytes, same pages
  const changed = qb("extract", pdf, "--subject", SUBJECT);
  expect("a changed PDF is split again", changed.status === 0 && !/REUSING/.test(changed.stdout), changed.stdout + changed.stderr);
  qb("split", "--subject", SUBJECT);

  const ck = qb("check", path.join(here, "candidates.json"), "--coding");
  expect("check fails on planted faults", ck.status === 1, ck.stdout + ck.stderr);
  const result = JSON.parse(fs.readFileSync(path.join(tmp, "work", ...MODULE.split("/"), "check.json"), "utf8"));
  const at = (i) => new Set(result.findings.filter((f) => f.where === `mcq[${i}]` && f.severity === "error").map((f) => f.check));
  const hasCompiler = !result.findings.some((f) => f.check === "no-compiler");
  expect("good question passes", at(0).size === 0, [...at(0)].join(", "));
  expect("evidence quote not in PDF is caught", at(3).has("evidence-not-found"), [...at(3)].join(", "));
  expect("AI phrasing and give-away answer caught", at(4).has("ai-phrasing") && at(4).has("longest-answer"), [...at(4)].join(", "));
  if (hasCompiler) {
    expect("wrong output answer caught by running the code", at(1).has("wrong-answer") && at(1).has("distractor-is-correct"), [...at(1)].join(", "));
    expect("undefined behaviour (i++ + ++i) rejected", at(2).has("compile-failed") || at(2).has("undefined-behaviour"), [...at(2)].join(", "));
  } else console.log("skip code checks: no C compiler found");

  qb("blind", path.join(here, "candidates.json"));
  const blind = fs.readFileSync(path.join(tmp, "work", ...MODULE.split("/"), "blind.json"), "utf8");
  expect("blind file hides answers and explanations", !/"answer"|"explanation"|"evidence"|"verify"/.test(blind));

  const work = path.join(tmp, "work", ...MODULE.split("/"));
  const items = JSON.parse(blind).items.map((b) => ({ id: b.id, chosen: b.options?.[0], scores: { grounded: 5, clarity: 5, distractors: 4, depth: 3 } }));
  fs.writeFileSync(path.join(work, "review.json"), JSON.stringify({ items }));
  qb("score", path.join(here, "candidates.json"), path.join(work, "review.json"));
  fs.copyFileSync(path.join(here, "candidates.json"), path.join(work, "candidates.json")); // where the pipeline keeps it
  const au = qb("audit", MODULE);
  const audited = JSON.parse(fs.readFileSync(path.join(work, "audit.json"), "utf8"));
  expect("audit flags the rejected item whose quote is not in the PDF",
    au.status === 1 && audited.dropped.filter((d) => d.group === "quote-problem").length === 1, au.stdout + au.stderr);

  // recall quota: 7 deeper questions leave room for exactly 3 recall ones; the weakest are dropped
  const mk = (depth, clarity = 5) => ({ section: "mcq", pass: true, reasons: [], scores: { grounded: 5, clarity, distractors: 4, depth } });
  const res = {};
  for (let i = 0; i < 7; i++) res["deep" + i] = mk(4);
  for (let i = 0; i < 6; i++) res["recall" + i] = mk(2, i < 3 ? 5 : 4);
  const over = applyRecallQuota(res, Object.keys(res));
  const kept = Object.keys(res).filter((k) => res[k].pass);
  expect("recall quota keeps at most 30%, strongest first", over === 3 && kept.filter((k) => k.startsWith("recall")).join() === "recall0,recall1,recall2", kept.join());

  const marks = new Map([["a", { duplicateOf: "b" }], ["b", { duplicateOf: "a" }], ["c", { duplicateOf: "b" }]]);
  expect("duplicates fail, but a mutual pair keeps one",
    duplicateTarget("c", marks) === "b" && [duplicateTarget("a", marks), duplicateTarget("b", marks)].filter(Boolean).length === 1);

  const failedItem = { section: "brief", pass: false, reasons: ["factual error: x"] };
  expect("repair round is required while fixable items remain", repairPending({ rounds: ["review.json"], results: { x: failedItem } }, new Set()).length === 1);
  expect("second round lifts the repair requirement", repairPending({ rounds: ["review.json", "review-2.json"], results: { x: failedItem } }, new Set()).length === 0);

  const scored = JSON.parse(fs.readFileSync(path.join(work, "score.json"), "utf8"));
  const blocked = repairPending(scored, new Set(JSON.parse(fs.readFileSync(path.join(work, "check.json"), "utf8")).failedItems));
  const wr = blocked.length ? qb("write", path.join(here, "candidates.json")) : null;
  expect("write refuses before the repair round", wr !== null && wr.status !== 0 && /repair round not done/.test(wr.stderr), wr?.stderr);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
console.log(failures ? `\n${failures} self-test failure(s)` : "\nAll self-tests passed.");
process.exit(failures ? 1 : 0);
