# Gestalten

The [lecture notes](Gestalten%20Notes.pdf) follow the [seminar programme](Seminar%20program.pdf). Edit [Gestalten Notes.tex](Gestalten%20Notes.tex) and [preamble.tex](preamble.tex). The [mathematical review](Mathematical%20review.md) records questions and corrections.

Run `latexmk -pdf -halt-on-error "Gestalten Notes.tex"` for the PDF. For the [web edition](web/README.md), run `.\web\build-web.ps1` with a neighbouring Animarium checkout. The build checks the numbered references against their permanent tags before generating `output/web/`.

[Seminar notes by talk](Talks/) record the lectures before editing. [Earlier material](archive/) includes the original script and the first appendix on higher Zariski geometry. [Research on Zariski geometries](Zariski/) and [notes on parametrized category theory](Notes/Thoughts%20parametrized%20category%20theory.md) are working documents.
