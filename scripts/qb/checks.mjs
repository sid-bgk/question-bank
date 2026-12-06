// Deterministic quality checks. No AI involved: the same data always gives the same findings.
import fs from "node:fs";
import { collapse, looseText, tokens, jaccard, itemId, wordCount, sha } from "./lib.mjs";

export const LANGUAGES = ["c", "cpp", "java", "python", "javascript", "typescript", "sql", "html", "css", "bash", "plaintext"];
export const CODE_LANGUAGES = ["c", "cpp", "python", "java"]; // languages qb can compile and run

// Phrases that mark generic AI filler rather than exam writing.
const SLOP = [
  /\bdelve\b/i, /\btapestry\b/i, /\bin today'?s (fast-paced|digital|modern) world\b/i,
  /\bplays? a (crucial|vital|pivotal|key) role\b/i, /\bit is (important|worth) (to note|noting)\b/i,
  /\bin the realm of\b/i, /\bever-evolving\b/i, /\bseamless(ly)?\b/i, /\ba testament to\b/i,
  /\bnavigat(e|ing) the (complexities|landscape)\b/i, /\bunlock(s|ing)? the (power|potential)\b/i,
];
const DOC_REFERENCE = /\b(according to|as (stated|mentioned|described) in|based on) the (document|text|passage|pdf|material|module|uploaded)\b/i;
const ALL_NONE = /^(all|none|both) (of the )?(above|these|the above)\.?$/i;
const CITE = /\[cite(:|_start|_end)?[^\]]*\]/i;
const CODE_IN_TEXT = /```|#include\s*<|\bint\s+main\s*\(|\bprintf\s*\(.*;|^\s*\{\s*$/m;

const f = (severity, check, where, message, extra = {}) => ({ severity, check, where, message, ...extra });

function textFields(item) {
  return [item.question, item.title, item.description, item.answer, item.explanation, ...(item.options ?? [])]
    .filter((x) => typeof x === "string");
}

function commonTextChecks(item, where, out) {
  const all = textFields(item).join("\n");
  if (CITE.test(all)) out.push(f("error", "cite-tag", where, "Contains a leftover [cite: …] tag from an AI chat."));
  if (DOC_REFERENCE.test(item.question ?? item.title ?? ""))
    out.push(f("warning", "doc-reference", where, 'Question refers to "the document/text" instead of standing on its own.'));
  const slop = SLOP.find((r) => r.test(all));
  if (slop) out.push(f("warning", "ai-phrasing", where, `Generic AI phrasing: ${slop}`));
  if (CODE_IN_TEXT.test(item.question ?? "")) out.push(f("error", "code-in-question", where, "Code belongs in codeBlock, not in the question text."));
  const code = collapse(item.codeBlock);
  if (code) {
    if (!item.language) out.push(f("error", "language-missing", where, "codeBlock has no language."));
    else if (!LANGUAGES.includes(item.language))
      out.push(f("error", "language-invalid", where, `language "${item.language}" must be one of: ${LANGUAGES.join(", ")}.`));
    if (/^```|```$/.test(code)) out.push(f("error", "code-fence", where, "codeBlock must not include ``` fences."));
  } else if (item.language) {
    out.push(f("warning", "language-without-code", where, `language "${item.language}" set but codeBlock is empty.`));
  }
}

export function checkMcq(q, where) {
  const out = [];
  if (!collapse(q.question)) out.push(f("error", "mcq-shape", where, "Empty question."));
  const trueFalse = Array.isArray(q.options) && q.options.length === 2 && q.options.map((o) => collapse(o).toLowerCase()).sort().join() === "false,true";
  if (trueFalse) {
    if (!q.options.map(collapse).includes(collapse(q.answer))) out.push(f("error", "answer-not-in-options", where, "Answer must be True or False."));
    out.push(f("warning", "true-false", where, "True/False question: a 50% guess. New questions use 4 options."));
    commonTextChecks(q, where, out);
    return out;
  }
  if (!Array.isArray(q.options) || q.options.length !== 4) {
    out.push(f("error", "mcq-shape", where, `Needs exactly 4 options, has ${q.options?.length ?? 0}.`));
    return out;
  }
  const opts = q.options.map(collapse);
  if (opts.some((o) => !o)) out.push(f("error", "mcq-shape", where, "Empty option."));
  // Exact text (case and spacing aside): symbols matter, e.g. "1 ≤ n" vs "1 < n" are different options.
  if (new Set(opts.map((o) => o.toLowerCase())).size !== 4) out.push(f("error", "duplicate-options", where, "Two options are the same."));
  if (!opts.includes(collapse(q.answer))) out.push(f("error", "answer-not-in-options", where, "Answer does not match any option exactly."));
  if (opts.some((o) => ALL_NONE.test(o))) out.push(f("warning", "all-none-above", where, '"All/None of the above" options are banned.'));
  // Give-away: the correct option is clearly the longest one.
  const answer = collapse(q.answer);
  const others = opts.filter((o) => o !== answer);
  if (others.length === 3 && answer.length >= 25) {
    const avg = others.reduce((s, o) => s + o.length, 0) / 3;
    if (answer.length > 1.6 * avg && answer.length > Math.max(...others.map((o) => o.length)))
      out.push(f("warning", "longest-answer", where, "Correct option is much longer than the others, which gives it away."));
  }
  if (!collapse(q.explanation)) out.push(f("warning", "no-explanation", where, "No explanation for the correct answer."));
  commonTextChecks(q, where, out);
  return out;
}

export function checkBrief(b, where, { minWords = 300, maxWords = 400 } = {}) {
  const out = [];
  if (!collapse(b.question)) out.push(f("error", "brief-shape", where, "Empty question."));
  const words = wordCount(b.answer);
  if (!words) out.push(f("error", "brief-shape", where, "Empty answer."));
  else if (words < minWords * 0.9 || words > maxWords * 1.1)
    out.push(f("warning", "brief-length", where, `Answer is ${words} words; target is ${minWords}-${maxWords}.`));
  commonTextChecks(b, where, out);
  return out;
}

export function checkCaseStudy(cs, where) {
  const out = [];
  if (!collapse(cs.title)) out.push(f("error", "case-shape", where, "Missing title."));
  if (wordCount(cs.description) < 120) out.push(f("warning", "case-shape", where, "Description is under 120 words: too thin for a case study."));
  // The app (components/CaseStudy.tsx) renders cs.briefs only.
  if (cs.brief && !cs.briefs) out.push(f("error", "case-shape", where, 'Uses "brief", but the app only shows "briefs", so these are invisible.'));
  else if (cs.brief && cs.briefs) out.push(f("warning", "case-shape", where, 'Has both "brief" and "briefs"; the app only shows "briefs".'));
  if (!(cs.mcq ?? []).length) out.push(f("warning", "case-shape", where, "Case study has no MCQs."));
  commonTextChecks(cs, where, out);
  (cs.mcq ?? []).forEach((q, i) => out.push(...checkMcq(q, `${where}.mcq[${i}]`)));
  (cs.briefs ?? cs.brief ?? []).forEach((b, i) => out.push(...checkBrief(b, `${where}.briefs[${i}]`)));
  return out;
}

// All MCQs in a module, including those inside case studies.
export function allMcqs(mod) {
  return [...mod.mcq, ...mod.case_study.flatMap((cs) => cs.mcq ?? [])];
}

export function checkModule(mod) {
  const out = [];
  const tag = (list, section, i, item) =>
    list.map((x) => ({ ...x, module: mod.key, section, id: itemId(item), where: `${mod.key} ${x.where}` }));
  mod.mcq.forEach((q, i) => out.push(...tag(checkMcq(q, `mcq[${i}]`), "mcq", i, q)));
  mod.brief.forEach((b, i) => out.push(...tag(checkBrief(b, `brief[${i}]`), "brief", i, b)));
  mod.case_study.forEach((cs, i) => out.push(...tag(checkCaseStudy(cs, `case_study[${i}]`), "case_study", i, cs)));

  const seen = new Map();
  mod.mcq.forEach((q, i) => {
    const k = collapse(q.question).toLowerCase() + "|" + collapse(q.codeBlock) + "|" + (q.options ?? []).map(collapse).sort().join("|");
    if (seen.has(k))
      out.push({ ...f("error", "duplicate-question", `${mod.key} mcq[${i}]`, `Same question as mcq[${seen.get(k)}].`), module: mod.key, section: "mcq", id: itemId(q) });
    else seen.set(k, i);
  });

  // Answer position spread: a real exam does not put 60% of answers in slot B.
  const mcqs = mod.mcq.filter((q) => Array.isArray(q.options) && q.options.length === 4);
  if (mcqs.length >= 12) {
    const counts = [0, 0, 0, 0];
    for (const q of mcqs) {
      const i = q.options.map(collapse).indexOf(collapse(q.answer));
      if (i >= 0) counts[i]++;
    }
    const max = Math.max(...counts);
    if (max / mcqs.length > 0.4)
      out.push({ ...f("warning", "answer-position-skew", `${mod.key} mcq`, `Answer positions A-D are ${counts.join("/")}; one slot holds over 40%.`), module: mod.key, section: "mcq", id: "positions" });
  }
  return out;
}

// Checks that look across modules: copied modules and near-duplicate questions.
export function checkAcrossModules(mods) {
  const out = [];
  const idsOf = (m) => new Set(m.mcq.map(itemId));
  for (let i = 0; i < mods.length; i++) {
    const A = idsOf(mods[i]);
    if (A.size < 5) continue;
    for (let j = i + 1; j < mods.length; j++) {
      const B = idsOf(mods[j]);
      if (B.size < 5) continue;
      let shared = 0;
      for (const x of A) if (B.has(x)) shared++;
      const share = shared / Math.min(A.size, B.size);
      if (share >= 0.5)
        out.push({
          ...f("error", "copied-module", mods[j].key, `${Math.round(share * 100)}% of its MCQs also appear in ${mods[i].key}: content was probably pasted into the wrong module.`),
          module: mods[j].key, section: "mcq", id: "copied:" + mods[i].key,
        });
    }
  }
  // Near duplicates inside one subject (different wording, same question).
  const bySubject = new Map();
  for (const m of mods) {
    const k = [m.university, m.course, m.semester, m.subject].join("/");
    if (!bySubject.has(k)) bySubject.set(k, []);
    bySubject.get(k).push(m);
  }
  for (const subjectMods of bySubject.values()) {
    const items = subjectMods.flatMap((m) => m.mcq.map((q, i) => ({ m, i, q, t: tokens(q.question + " " + (q.codeBlock ?? "")) })));
    for (let a = 0; a < items.length; a++)
      for (let b = a + 1; b < items.length; b++) {
        const A = items[a], B = items[b];
        if (Math.abs(A.t.length - B.t.length) > 6) continue;
        if (itemId(A.q) === itemId(B.q)) continue; // exact copies are reported elsewhere
        if (jaccard(A.t, B.t) >= 0.8 && collapse(A.q.answer) === collapse(B.q.answer))
          out.push({
            ...f("warning", "near-duplicate", `${B.m.key} mcq[${B.i}]`, `Nearly the same as ${A.m.key} mcq[${A.i}].`),
            module: B.m.key, section: "mcq", id: itemId(B.q),
          });
      }
  }
  return out;
}

export const fingerprint = (x) => sha([x.check, x.module, x.section, x.id].join("|"), 16);

// ---- Candidate (pipeline) checks: stricter, and they require evidence from the source PDF ----

const STRICT = new Set(["true-false", "doc-reference", "ai-phrasing", "all-none-above", "longest-answer", "no-explanation", "brief-length", "language-without-code"]);

export function evidenceList(item) {
  const e = item.evidence;
  return Array.isArray(e) ? e : e ? [e] : [];
}

// Every quote must appear (loosely) in the extracted PDF text, on or next to the cited page.
export function checkEvidence(item, where, source) {
  const out = [];
  const ev = evidenceList(item);
  if (!ev.length) return [f("error", "evidence-missing", where, "No evidence: every item needs a page and an exact quote from the PDF.")];
  // Compared without spaces or punctuation, so line-break hyphenation ("end-to-\nend",
  // "imple-\nmentation") matches the quote either way. Quotes are at least 5 words, so this stays strict.
  const compact = (s) => looseText(s).replace(/ /g, "");
  for (const e of ev) {
    if (looseText(e.quote).split(" ").length < 5) {
      out.push(f("error", "evidence-short", where, `Quote "${e.quote}" is too short to prove anything (min 5 words).`));
      continue;
    }
    const quote = compact(e.quote);
    const pages = [e.page - 1, e.page, e.page + 1].map((p) => source.pages.get(p)).filter(Boolean).join(" ");
    if (!compact(pages).includes(quote)) {
      const anywhere = source.compact.includes(quote);
      out.push(f("error", "evidence-not-found", where,
        anywhere ? `Quote is in the PDF but not near page ${e.page}.` : `Quote not found in the PDF: "${String(e.quote).slice(0, 80)}…"`));
    }
  }
  return out;
}

export function loadSource(file) {
  const text = fs.readFileSync(file, "utf8");
  const pages = new Map();
  const re = /^=== page (\d+) ===$/gm;
  let m, last = null;
  while ((m = re.exec(text))) {
    if (last) pages.set(last.n, text.slice(last.end, m.index));
    last = { n: Number(m[1]), end: re.lastIndex };
  }
  if (last) pages.set(last.n, text.slice(last.end));
  return { text, pages, loose: looseText(text), compact: looseText(text).replace(/ /g, "") };
}

export function checkCandidates(cand, source, { coding = false } = {}) {
  const out = [];
  const push = (list, section, item) => out.push(...list.map((x) => ({ ...x, severity: STRICT.has(x.check) ? "error" : x.severity, section, id: itemId(item) })));
  (cand.mcq ?? []).forEach((q, i) => {
    push(checkMcq(q, `mcq[${i}]`), "mcq", q);
    push(checkEvidence(q, `mcq[${i}]`, source), "mcq", q);
    if (collapse(q.codeBlock) && !q.verify) push([f("error", "verify-missing", `mcq[${i}]`, "Has code but no verify block, so the code is unchecked.")], "mcq", q);
  });
  (cand.brief ?? []).forEach((b, i) => {
    push(checkBrief(b, `brief[${i}]`), "brief", b);
    push(checkEvidence(b, `brief[${i}]`, source), "brief", b);
    if (collapse(b.codeBlock) && !b.verify) push([f("error", "verify-missing", `brief[${i}]`, "Has code but no verify block.")], "brief", b);
  });
  (cand.case_study ?? []).forEach((cs, i) => {
    push(checkCaseStudy(cs, `case_study[${i}]`), "case_study", cs);
    push(checkEvidence(cs, `case_study[${i}]`, source), "case_study", cs);
  });
  const mod = { key: cand.module ?? "candidates", mcq: cand.mcq ?? [], brief: cand.brief ?? [], case_study: cand.case_study ?? [] };
  // Answer positions are not checked here: `qb write` shuffles options when it writes the module.
  out.push(...checkModule(mod).filter((x) => x.check === "duplicate-question").map((x) => ({ ...x, severity: "error" })));
  if (coding) {
    const mcqs = cand.mcq ?? [];
    const codeShare = mcqs.filter((q) => collapse(q.codeBlock)).length / Math.max(1, mcqs.length);
    if (codeShare < 0.3)
      out.push({ ...f("error", "coding-share", "mcq", `Coding module, but only ${Math.round(codeShare * 100)}% of MCQs have code (minimum 30%).`), section: "mcq", id: "coding-share" });
    const codingBrief = (cand.brief ?? []).some((b) => collapse(b.codeBlock) && b.verify);
    if ((cand.brief ?? []).length && !codingBrief)
      out.push({ ...f("error", "coding-share", "brief", "Coding module, but no brief has a complete, verified program."), section: "brief", id: "coding-brief" });
  }
  return out;
}
