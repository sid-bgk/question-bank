# qb: question bank toolkit

Plain Node scripts (no AI) that check and write question data. The `/generate-questions` skill in
`.claude/skills/generate-questions/` drives them, together with two agents in `.claude/agents/`:
`question-writer` (writes questions from the PDF text) and `question-reviewer` (answers them blind).

```
npm run qb -- help             all commands
npm run qb:validate            check data/ (what CI runs)
npm run qb:selftest            prove the checks still catch bad questions
```

## Flow

```
pdfs/<uni>/<course>/<semester>/<subject>.pdf
  └─ qb extract  → qb-work/<subject>/full.txt + chapters.json (proposed split, checked by the skill)
  └─ qb split    → qb-work/<subject>/<module>/source.txt (original page numbers kept)
       └─ question-writer agents → parts/*.json → qb merge → candidates.json
       └─ qb check   evidence quotes, format, phrasing, duplicates, compile + run every program
       └─ qb blind   → question-reviewer agent → review.json → qb score
       └─ qb write   only items that passed both → data/…/{mcq,brief,case-study,index}.ts + provenance.json
       └─ qb report  → report.md (coverage, drops, 5 random items with their quotes)
```

## What is checked

| Check | How |
|---|---|
| Comes from the PDF | Each item has a page and an exact quote; the quote must be on that page of the extracted text. |
| Answer is correct | A blind reviewer answers without the key; any disagreement or ambiguity fails the item. |
| Code works | Every code block's program is compiled with gcc -O0, gcc -O2 and clang + undefined-behaviour sanitizer. Output answers must equal the real output; the builds must agree. |
| Limited recall | At most 30% of a module's MCQs may be plain recall; the weakest extras are dropped. |
| No repeated facts | The reviewer marks questions that test the same fact; the weaker one is dropped. |
| Repairs happen | `qb write` refuses until fixable items have had a second review round. |
| No give-aways | 4 distinct options, answer among them, answer not much longer than the others, no "all/none of the above", positions shuffled. |
| No AI filler | Leftover `[cite]` tags, stock phrases, "according to the document". |
| No copies | Exact and near duplicates within the subject; whole modules copied from another module; the same PDF used for two modules. |

## Existing data

`scripts/qb/baseline.json` lists the errors already in `data/` (671 on 2026-11-29: leftover
`[cite]` tags, `"C"` instead of `"c"` as language, duplicates, and 3 modules that are copies of
another module). CI accepts those and fails only on new errors. After fixing some, run
`npm run qb -- validate --update-baseline`.

## Compilers

Windows: `winget install BrechtSanders.WinLibs.POSIX.UCRT.LLVM` (gcc + clang). qb finds it even
before the shell's PATH is refreshed. `npm run qb -- toolchain` shows what it found.
