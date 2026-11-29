# Source PDFs

Put one full PDF per subject here, at the path of the subject it belongs to:

```
pdfs/<university>/<course>/<semester>/<subject>.pdf
```

For example:

```
pdfs/amity-university-online/bca/semester-3/network-basics.pdf
pdfs/amity-university-online/bca/semester-2/data-structure-using-c.pdf
```

The file name must match the subject folder name under `data/universities/` (or the one you want created).
Then, in Claude Code, run:

```
/generate-questions pdfs/amity-university-online/bca/semester-3/network-basics.pdf
```

The skill splits the PDF into modules (chapter-wise), generates and checks questions for each one, and writes them to `data/`.
To do only some modules, add them after the path, e.g. `... network-basics.pdf module 4 and 5`.

PDFs in this folder are **not committed** (see `.gitignore`): they are course material.
`pdfs/` and `qb-work/` (extracted text and working files) stay on your machine only.
