---
name: generate-questions
description: Generate exam questions (MCQs, coding MCQs, briefs, case studies) for a subject from its PDF in pdfs/, with automatic quality control - every question backed by an exact quote from the PDF, every code block compiled and run, a blind reviewer agent, then written into data/. Use when the user asks to generate, create, add or regenerate questions for a subject or module, or runs /generate-questions.
argument-hint: <pdf path> [modules, e.g. "module 4 and 5"] [regenerate]
---

# Generate questions from a PDF

Goal: exam-quality questions taken **only from the PDF**, with as little human work as possible.
Quality is enforced by checks, not by trust: the `qb` toolkit (`npm run qb -- <command>`, code in
`scripts/qb/`) rejects anything it cannot prove, and a blind reviewer agent must reach each answer
on its own. Work through the steps below without stopping to ask, except where a step says to.

Arguments: `$ARGUMENTS`

## Rules that never bend

- **PDF only.** Nothing from general knowledge. If the PDF does not say it, do not ask it.
- **Never edit or delete existing questions** in `data/`. A module that already has questions is
  skipped unless the user named it and said to regenerate/replace it (then use `qb write --force`).
- **Never weaken a check** to get items through. Fix or drop the item instead. Items that still fail
  after the repair rounds are dropped; `qb write` only writes items that passed everything.
- Always commit and push the `questions/<subject>` branch, without asking. Never commit or push
  question data to `main` and never merge into it: the user does that through a pull request.
- PDFs and `qb-work/` are gitignored course material: never commit them, never quote more than the
  short evidence quotes.

## 0. Preflight

### Sync git first

Do this before anything else. `<subject>` is the last part of the subject key (the PDF file name
without `.pdf`, or the end of `--subject`).

1. `git status --porcelain --untracked-files=no`: if it prints anything, **stop** and tell the user
   which files have uncommitted changes. Never stash, discard or commit them yourself.
   (Untracked files are fine.)
2. Update `main`:
   ```
   git switch main
   git pull --ff-only origin main
   ```
3. Choose the working branch. Look for `questions/<subject>` with
   `git fetch origin` and `git branch --all --list "*questions/<subject>"`.
   - **It does not exist:** `git switch -c questions/<subject>`.
   - **It exists and is not yet merged into `main`** (`git log --oneline main..<branch>` prints
     commits): it holds modules already generated, so continue on it, or they would be generated
     again. `git switch questions/<subject>`; if it is also on origin,
     `git pull --ff-only origin questions/<subject>`; then `git merge --no-edit main` to get the
     latest tools.
   - **It exists but is fully merged** (no commits in `main..<branch>`):
     `git switch questions/<subject>` and `git merge --ff-only main`.
4. If any command fails (no network, diverged history, merge conflict), **stop** and show the user
   the output. For a conflict, run `git merge --abort` first. Never force, reset or rebase.
5. If switching or pulling changed anything under `.claude/skills/generate-questions/`, read this
   file again and follow the new version.

Tell the user in one line which branch you are on. If `git branch --no-merged main --list
"questions/*"` lists branches for **other** subjects in the same semester, also say that their
questions are not on `main` yet, so merging both later may conflict in the semester's `index.ts`.

### Check the tools

```
npm run qb -- toolchain
```
The coding subject's language must be found: gcc and clang for C/C++ (else stop and tell the user to
install WinLibs: `winget install BrechtSanders.WinLibs.POSIX.UCRT.LLVM`), `python` for Python
(Python 3 via `py -3`/`python3`), `javac` and `java` for Java (a JDK 17+, e.g.
`winget install EclipseAdoptium.Temurin.17.JDK`).

## 1. Extract and split chapter-wise

The PDF should be at `pdfs/<university>/<course>/<semester>/<subject>.pdf`; the subject key is that
path without `pdfs/` and `.pdf`. If it is elsewhere, pass `--subject <key>`.

```
npm run qb -- extract <pdf>
```
This writes `qb-work/<subject>/full.txt` (with `=== page N ===` markers) and a proposed split in
`qb-work/<subject>/chapters.json`. If it warns that pages have no text, the PDF is scanned: stop
and tell the user it needs OCR.

If it prints **REUSING CHECKED SPLIT**, the PDF is unchanged since the split was last checked: do not
re-read or edit `chapters.json`; go straight to `qb split` below. (Only if the user says the split is
wrong, run `extract` again with `--resplit` and check it.)

Otherwise, **check the split yourself** before using it: read the contents page(s) it reports and the first
page of each detected module in `full.txt`. Fix `chapters.json` so that:
- every module has the right `number`, a `name` like `Module 4: Network Layer` and the right page range;
- front matter, the course-wide index and appendices are excluded;
- each module's range includes its end-of-module exercises ("Check your understanding", summary,
  self-assessment) because those questions are the best source material;
- `id` reuses the existing folder name when the subject already has that module in `data/`.

Then:
```
npm run qb -- split --subject <subject key>
```

Pick the modules to do: the ones the user named, otherwise every module whose folder in `data/` has
no questions yet. Report skipped modules (already have questions) in the final summary.

## 2. Plan each module

Read `qb-work/<key>/source.txt` completely. Write `qb-work/<key>/plan.json`:

```json
{
  "name": "Module 4: Network Layer, IP Addressing and Subnetting",
  "subjectName": "Network Basics",
  "coding": false,
  "language": "",
  "sections": [
    { "id": "4.1", "title": "Network Layer Protocols", "pages": [112, 118], "budget": { "mcq": 9, "brief": 1 } }
  ],
  "checkYourUnderstanding": { "pages": [150, 151], "count": 12 },
  "targets": { "mcq": 70, "brief": 5, "case_study": 2 }
}
```

- `coding: true` when the module teaches programming (code listings, syntax, algorithms in code);
  `language` is `c`, `cpp`, `python` or `java` (all four are compiled/run by `check`).
- Budget by content, not a fixed number: about 1 MCQ per 120-150 words of real teaching text, at
  least 2 per section, usually 40-100 per module. Thin sections get fewer, never filler.
- Level mix across the module: about 25% recall, 50% understand, 25% apply. More than 30% recall is
  dropped automatically by `qb score`.
- Coding modules: at least 35% of MCQs carry code (output, find-the-error, missing line,
  complexity/behaviour); one brief and one case study solve a coding problem.

## 3. Write questions (question-writer agents)

Split the sections into 2-4 groups of similar size and start one **question-writer** agent per group,
in parallel. Give each one:
- the module key, its page range, and its sections with budgets from `plan.json`;
- which part types to write: MCQs for every group; briefs and case studies split between groups;
  the group that holds the "Check your understanding" pages also converts the worthwhile ones to MCQs
  (`kind: "check-your-understanding"`) and skips trivia, as `templates/mcq.md` says;
- the output file `qb-work/<key>/parts/<group>.json`;
- the path of the existing module's mcq.ts files in the same subject, so it avoids repeats.

The agent reads its rules from `.claude/skills/generate-questions/templates/`. Then:
```
npm run qb -- merge <key>
```

### Coverage and conflicts (before the first check)

Do this now, so that anything added goes through the same `check` and first blind review as the rest.

- **Coverage.** Go through each section of `source.txt` and list its important topics (headings,
  defined terms, named lists, comparisons, end-of-module exercise topics). For each one with no
  candidate question or brief, add one to `candidates.json` following the templates, or note why the
  PDF cannot support it.
- **Conflicts.** Collect every conflicting, garbled or mislabelled passage that you or the writers
  found. A conflict rules out only the disputed claim, not the topic:
  - ask what both versions agree on, without the disputed detail (two different percentages that
    both make one type the largest: ask which is largest, with no number);
  - under a wrong heading, use body text that clearly says what it is about on its own, and quote
    the body, not the heading;
  - never choose between two versions, and never repair garbled text from memory.

## 4. Automatic checks and repair (up to 2 rounds)

```
npm run qb -- check qb-work/<key>/candidates.json
```
It checks: evidence quotes really appear on the cited PDF pages, 4 distinct options with the answer
among them, give-away answers, AI phrasing, "according to the document", duplicates (also against the
rest of the subject), and **compiles and runs every code block** with gcc -O0/-O2 and clang with
the undefined-behaviour sanitizer (Python: `py -3` under two hash seeds; Java: javac + java twice).
Output answers must equal what the program actually prints.

If it fails, fix each failing item in `candidates.json` using `check.json`:
- `wrong-answer`: use the real output it reports, and make sure no distractor equals it;
- `evidence-not-found`: copy the quote exactly from `source.txt` (one page, 8-40 words), or drop the
  item if the PDF does not support it;
- undefined behaviour / compile errors / inconsistent output: rewrite the code so it is valid and
  deterministic (standard C, Python 3, Java 17), or drop it;
- give-away / phrasing: rewrite options or wording.
Re-run `check`. After 2 rounds, leave remaining failures: `write` drops them.

## 5. Blind review (question-reviewer agent)

```
npm run qb -- blind qb-work/<key>/candidates.json
```
Start the **question-reviewer** agent with the paths of `blind.json` and `source.txt` and the output
path `qb-work/<key>/review.json`. Do not give it `candidates.json` or any answers. Then:
```
npm run qb -- score qb-work/<key>/candidates.json qb-work/<key>/review.json
```
`score` also fails duplicates the reviewer marked, and recall MCQs beyond 30% of the module. Those
two are final: do not repair them.

**The repair round is required.** `qb write` refuses to write while items marked
`"repairable": true` in `score.json` have had no second review. For each one: rewrite it from the PDF
(an ambiguous question needs one clearly correct option; a wrong key means re-read the PDF and fix
it; a brief loses every claim the PDF does not make; a failed case study needs its failed question
fixed or replaced). If it cannot be fixed, leave it as it is. Then re-run `check`, `blind --pending`,
review again with the agent (new output file `review-2.json`), and `score` with it. `score` keeps the
earlier passes. Confirm your edits were saved before the second review. If you are running low on
context or usage, stop and tell the user: never get round this step by deleting items from
`candidates.json` or editing `score.json`.

## 6. Audit the rejected items

```
npm run qb -- audit <key>
```
This re-checks the quote of **every** item that will not reach `data/` and writes
`qb-work/<key>/rejected.md`, grouped by reason. Run it after the last `score`. Then read these
groups against `source.txt` yourself (Grep the key terms, read around the cited page):

- **Quote NOT found** (exit code 1): the item is not proven to come from the PDF. Never repair it
  from memory: copy a real quote that supports it, or leave it dropped.
- **Claims beyond the PDF** and **answer disputed**: decide for each whether (a) the writer was wrong
  (invented claim, wrong key, options that belong to another question), (b) the reviewer was wrong
  (the PDF does support it: cite the page), or (c) the PDF contradicts itself or is wrong.
- **Passed, but dropped with its case study**: good questions lost to one failed sibling. If the
  failed sibling can be fixed from the PDF, repair it in the repair round of step 5.

A quote found in the PDF shows where an item came from, not that its answer is right: never mark an
item as passed on the quote alone. A reviewer being wrong does not let an item through either: it
only passes through `check`, a new blind review and `score`. If you change `candidates.json` now, go
back through those steps, then audit again. **After any scripted edit, confirm it was saved** (the
command exited 0 and the new text is in the file) before you report it as fixed.

The "supported, rejected for quality" group (trivia, duplicates, give-away options) stays dropped.

### Conflict notes

If the module has conflicts or apparent errors in the PDF, write `qb-work/<key>/conflicts.md` so the
user does not lose them when revising. For each: the pages, what the PDF says (each version), whether
it matters for study, and what was still asked about the topic.

For the ones that matter, you may search the web to see which version is right. This is **only for
this note**:
- nothing found online goes into a question, option, answer, explanation or evidence, and it never
  changes a review result;
- search for the bare fact: no PDF quotes, course or university names, or personal details;
- record the source link, and write "not checked" or "sources disagree" when that is the case;
- label the PDF's version and the web's version separately. The exam may follow the PDF, so tell the
  user to confirm with their instructor or the official answer key.

## 7. Write, verify, report

```
npm run qb -- write qb-work/<key>/candidates.json
npm run qb -- report <key>
npm run qb:validate
npx tsc --noEmit -p .
```
`write` keeps only items that passed both `check` and `score`, shuffles options, writes `mcq.ts`,
`brief.ts`, `case-study.ts`, `index.ts`, wires the subject and semester `index.ts`, and saves
`provenance.json` (page, quote, verified program and review scores per question).
If the subject is new, also check that its semester is wired into the course `index.ts`.
`qb:validate` and `tsc` must pass. Fix any error they report before continuing.

## 8. Commit, push and summarise

Commit only `data/` changes on the `questions/<subject>` branch chosen in step 0, one commit per module
(`Add <subject> module N questions (generated from PDF)`). Then push it:
```
git push -u origin questions/<subject>
```
If the push fails, show the user the output; never force it. Give the user the link to open the
pull request (`git push` prints it for a new branch). Then tell the user, per module:
kept/generated counts, how many programs were compiled and run, the main reasons items were dropped,
and the paths of `qb-work/<key>/report.md` (it has 5 random questions with their PDF quotes for a
quick spot-check) and `rejected.md`. From the audit, say how many rejected items had a quote not
found, what you concluded about the disputed and beyond-the-PDF ones, and any errors in the PDF itself
(with the path of `conflicts.md`, if written). From the final coverage table in `report.md` and
`rejected.md`, name the thin sections and the important topics left with no kept question. Mention
modules that were skipped because they already had questions.
