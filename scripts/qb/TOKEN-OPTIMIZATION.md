# Token optimisation of the question-generation process

Status notes for a later session. Branch: `tooling/lossless-source-cleanup`.
Background: module 3 of `object-oriented-programming-using-java` was generated end to end (4 writers,
2 blind-review rounds, 2 repair rounds). The analysis below is where tokens went and what to change.
Sizes are estimates (characters, not measured tokens); use `get_usage` / the explain-usage skill to measure.

## Hard rule for every change

**Never drop or alter PDF content.** Any step that shortens text must be provably lossless: record what is
removed, keep the raw text, and fail loudly if words differ. Never weaken a check to save tokens.

## Done

1. **Lossless source clean-up** (`scripts/qb/clean.mjs`, wired into `qb extract`)
   - Removes only repeated page furniture (watermark, running header with printed page number) and whitespace.
   - Raw text kept in `full.raw.txt`; every removed string in `removed.json`; `--raw` skips it.
   - Word-for-word verification runs on every page; selftest covers it.
   - Verified on all 12 PDFs; all 3,974 existing evidence quotes still match. Text is about 20-40% smaller
     (OOP Java: 742k -> 460k characters).
   - Also fixed the case-sensitive `(C) Amity University Online` margin rule.

## To do (in suggested order)

### 2. Pre-reviewer checks (biggest remaining saving)
Both repair rounds and 13 of 17 first-round rejections were avoidable by deterministic checks in `qb check`/`qb merge`:
- **Same-evidence duplicates:** items citing the same page and the same (or heavily overlapping) quote are
  probable duplicates (the page 127 quote backed about five items). Flag at `merge` so the reviewer never sees them.
  A duplicated case-study MCQ drops the whole case study, so flag these first.
- **Outside-the-PDF identifiers:** extract API/method names from `verify.program`, `codeBlock`, `explanation`
  and brief answers (e.g. `Integer.valueOf`) and flag any that never appear in `source.txt`.
  Would have caught the `Integer.valueOf(String)` MCQ and brief.
- **"Program above" with no program:** if a brief or case-study brief asks for code, its `answer` must contain a
  code fence; flag answers that say "program above/below" without one.
- Acceptance: re-run on module 3's `candidates.json` (kept in `qb-work/`, gitignored) and confirm these
  checks flag `ef7338bc4759`, `6507d33c2e86`, `604c658733eb`, `da8e1e97620a`, plus the duplicate pairs.

### 3. Topic ownership at planning time
- Planning produces a topic checklist; each topic is assigned to exactly one writer group or item.
- Case-study MCQs may only use topics tagged for the case study.
- Update `.claude/skills/generate-questions/SKILL.md` (step 2/3) and the writer brief accordingly.

### 4. Orchestrator reads an outline, not the whole module
- `qb split` (or a new `qb outline`) emits headings, page ranges and word counts per section.
- Coverage check becomes a script: list headings and defined terms with no matching question; read only the gaps.
- The skill currently says to read all of `source.txt`; that stays in the main context for the whole session
  and is re-sent on every turn. Writers and reviewers still read their own slices in full.

### 5. Leaner `verify` format
- Writers emit code twice (`codeBlock` and near-identical `verify.program`), and a third time in briefs.
  Add `verify.wrap` (template: class/`main`/imports) so `verify.program` is derived from `codeBlock`.
- `code-complete`: let the checker substitute the correct option into the `/* ____ */` gap itself.
  Today `codeBlock` must appear verbatim inside `verify.program`, so writers (g1, g3) worked around it and
  g2 hid the gap version in an unused text block.

### 6. Smaller prompt and report costs
- Replace "glance at existing `mcq.ts` files" with a generated one-line-per-question list of existing stems.
- Condense the five template files into one compact file for writers.
- Subagent reports: writers write PDF errors to `notes.json` (merged into `conflicts.md` by a tool) and reply
  in about three lines.
- Add a `qb show <id>` helper (answer, reasons, short fields) instead of dumping ~30KB of candidate JSON.

### 7. Reviewer scope and model
- Review MCQs per section against only that section's pages, in parallel; briefs only need fact-checking
  against their quoted pages.
- Try a cheaper model for MCQ blind review on one module and compare agreement before adopting it.

## How to verify any change here
- `npm run qb:selftest` and `npm run qb:validate` must pass.
- Re-extract all PDFs into a temp `QB_WORK_DIR` and confirm: word-for-word verification passes, and every
  evidence quote in `data/**/provenance.json` is still found (this was done for item 1; 3,974 quotes, 0 missing).
- Do not merge to `main` without the user's go-ahead; the question branch
  `questions/object-oriented-programming-using-java` is separate and holds modules 1-3.
