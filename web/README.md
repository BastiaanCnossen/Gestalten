# Gestalten on Animarium

The edition at `/gestalten/` follows the Efimov reader. The PDF lives at `/gestalten.pdf`. The two halves of Talk 9 have separate reading pages and share the section and result numbers of the manuscript.

From the Gestalten repository, run the following in PowerShell with Node.js and MiKTeX (including latexmk, biber and dvisvgm).

```powershell
.\web\build-web.ps1
node web/verify-browser.mjs
node ../../Animarium/publication/reader-shell-v1/test-browser.mjs output/web
```

The build compiles the full manuscript, checks its outgoing Animarium tags, reads numbering and references from the AUX and BBL, and renders the diagrams from the manuscript preamble. It validates local links, anchors, reader assets, and statement and proof coverage before replacing `output/web/`. The browser audit opens a temporary loopback server and checks formulas and diagrams in every reading section. The candidate bundles MathJax and its fonts locally.

The labels in `Gestalten Notes.tex` identify the talks, sections and entries in `book.json`. Keep their public IDs stable when revising a heading. For a new numbered statement, add its typed label, entry ID and reader-facing title. A named proof can refer back to a theorem in a different talk. For an unnamed proof separated from its statement by another entry, record its owner in `prepare.mjs`. The diagram descriptions describe whole displays, including any adjacent diagrams or surrounding formula. Each talk also has a one-sentence `description`, shown on its card on the landing page and used as the description of its pages.

To install the candidate in the local Animarium checkout, follow its [publication guide](../../../Animarium/publication/README.md) with work ID `gestalten`. Site-wide tags and their redirects are allocated there.
