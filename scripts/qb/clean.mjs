// Lossless clean-up of extracted PDF text, so models read fewer tokens without losing any content.
//
// Two kinds of change, nothing else:
//   1. WHITESPACE only: common indent, runs of spaces, blank lines. Words are untouched.
//   2. PAGE FURNITURE: strings that repeat on many pages (watermark, running header). Every
//      removed string is recorded (page + text) so nothing is lost silently, and the raw
//      text is kept next to the cleaned text.
// `verifyLossless` proves it: the words of the cleaned page, with the recorded removals put
// back, equal the words of the raw page, in order. If that ever fails, extraction stops.

const words = (s) => String(s).split(/\s+/).filter(Boolean);
const digitsToHash = (s) => s.replace(/\d+/g, "#");

// A line is page furniture when its shape (digits -> #) is a short, sentence-free phrase that
// repeats on at least this share of the pages.
const MIN_SHARE = 0.25;
const MIN_PAGES = 8;

function lineShape(line) {
  const t = line.trim().replace(/\s+/g, " ");
  if (!t || t.length > 90) return null;
  const w = t.split(" ");
  if (w.length < 2 || w.length > 10) return null;
  if (/[.!?;:,]$/.test(t)) return null; // prose, not a header
  if (!/[A-Za-z]{3}/.test(t)) return null;
  return digitsToHash(t);
}

// Which header/footer shapes repeat across the book?
export function detectFurniture(pages) {
  if (pages.length < MIN_PAGES) return { lines: new Set(), phrases: new Set() };
  const seenOnPages = new Map();
  pages.forEach((p, i) => {
    const lines = p.split("\n").filter((l) => l.trim());
    // Headers and footers sit at the top or bottom of the page.
    const edge = [...lines.slice(0, 3), ...lines.slice(-3)];
    for (const shape of new Set(edge.map(lineShape).filter(Boolean))) {
      if (!seenOnPages.has(shape)) seenOnPages.set(shape, new Set());
      seenOnPages.get(shape).add(i);
    }
  });
  const need = Math.max(3, Math.floor(pages.length * MIN_SHARE));
  const lines = new Set([...seenOnPages].filter(([, s]) => s.size >= need).map(([k]) => k));

  // Watermarks also get glued onto body lines ("... Amity University Online"). A watermark is a
  // furniture phrase WITHOUT digits that also stands alone on a page edge: remove exact copies.
  const phrases = new Set([...lines].filter((s) => !s.includes("#")));
  return { lines, phrases };
}

// Remove furniture from one page. Returns the new text and what was removed.
function stripFurniture(page, furniture, pageNo) {
  const removed = [];
  const keep = [];
  const all = page.split("\n");
  const nonBlank = all.map((l, i) => (l.trim() ? i : -1)).filter((i) => i >= 0);
  const edge = new Set([...nonBlank.slice(0, 3), ...nonBlank.slice(-3)]);
  all.forEach((line, i) => {
    if (edge.has(i) && furniture.lines.has(lineShape(line) ?? "\u0000")) {
      removed.push({ page: pageNo, kind: "header/footer line", text: line.trim().replace(/\s+/g, " ") });
      return;
    }
    let out = line;
    for (const ph of furniture.phrases) {
      const re = new RegExp(`(^|\\s)${ph.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ /g, "\\s+")}(?=\\s|$)`, "g");
      out = out.replace(re, (m, lead) => {
        removed.push({ page: pageNo, kind: "inline watermark", text: ph });
        return lead;
      });
    }
    keep.push(out);
  });
  return { text: keep.join("\n"), removed };
}

// Whitespace only: never touches a word.
export function compactWhitespace(page) {
  let lines = page.replace(/\t/g, "    ").split("\n").map((l) => l.replace(/[ \t]+$/g, ""));

  // Interior runs of 3+ spaces keep a 2-space gap, which is enough to see table columns.
  lines = lines.map((l) => {
    const lead = l.match(/^ */)[0].length;
    return l.slice(0, lead) + l.slice(lead).replace(/ {3,}/g, "  ");
  });

  // Remove the page's common left margin, then halve deeper indents.
  const indents = lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length);
  const base = indents.length ? Math.min(...indents) : 0;
  lines = lines.map((l) => {
    if (!l.trim()) return "";
    const lead = l.match(/^ */)[0].length - base;
    return " ".repeat(Math.ceil(lead / 2)) + l.trimStart();
  });

  // Double-spaced listings (a blank line after every line) lose the blank lines between lines;
  // a real paragraph break (2+ blank lines in a row) is kept as one blank line.
  const nb = lines.filter((l) => l.trim()).length;
  let followedByBlank = 0;
  lines.forEach((l, i) => { if (l.trim() && lines[i + 1] === "") followedByBlank++; });
  const doubleSpaced = nb >= 12 && followedByBlank / nb > 0.6;

  const out = [];
  let blanks = 0;
  for (const l of lines) {
    if (l) {
      blanks = 0;
      out.push(l);
    } else if (++blanks === (doubleSpaced ? 2 : 1)) {
      out.push("");
    }
  }
  while (out.length && out[0] === "") out.shift();
  while (out.length && out[out.length - 1] === "") out.pop();
  return out.join("\n");
}

// Proof that nothing was lost: with the recorded removals added back, the words match.
export function verifyLossless(rawPages, cleanedPages, removedAll) {
  const problems = [];
  const byPage = new Map();
  for (const r of removedAll) {
    if (!byPage.has(r.page)) byPage.set(r.page, []);
    byPage.get(r.page).push(r.text);
  }
  rawPages.forEach((raw, i) => {
    const pageNo = i + 1;
    // Multiset check (order-preserving check is done by the removal step itself).
    const count = new Map();
    for (const w of words(raw)) count.set(w, (count.get(w) ?? 0) + 1);
    for (const w of words(cleanedPages[i])) count.set(w, (count.get(w) ?? 0) - 1);
    for (const t of byPage.get(pageNo) ?? []) for (const w of words(t)) count.set(w, (count.get(w) ?? 0) - 1);
    const off = [...count].filter(([, n]) => n !== 0);
    if (off.length) problems.push(`page ${pageNo}: ${off.slice(0, 5).map(([w, n]) => `${w}(${n > 0 ? "-" : "+"}${Math.abs(n)})`).join(" ")}`);
    // Order check: the cleaned words must be the raw words minus a subsequence.
    const rw = words(raw), cw = words(cleanedPages[i]);
    let j = 0;
    for (const w of rw) if (j < cw.length && w === cw[j]) j++;
    if (j !== cw.length) problems.push(`page ${pageNo}: word order changed`);
  });
  return problems;
}

// pages: array of raw page texts (already margin-labelled by the caller, if any).
export function cleanPages(rawPages) {
  const furniture = detectFurniture(rawPages);
  const removed = [];
  const pages = rawPages.map((p, i) => {
    const s = stripFurniture(p, furniture, i + 1);
    removed.push(...s.removed);
    return compactWhitespace(s.text);
  });
  const problems = verifyLossless(rawPages, pages, removed);
  return { pages, removed, problems, furniture: [...furniture.lines] };
}

export function summarizeRemoved(removed) {
  const by = new Map();
  for (const r of removed) {
    const k = `${r.kind}: ${digitsToHash(r.text)}`;
    by.set(k, (by.get(k) ?? 0) + 1);
  }
  return [...by].sort((a, b) => b[1] - a[1]).map(([k, n]) => ({ what: k, count: n }));
}
