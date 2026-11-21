$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path $PSScriptRoot -Parent
Push-Location $projectRoot
try {
    & node library-references.mjs --check
    if ($LASTEXITCODE) { throw 'The saved Animarium references are out of date.' }
    & latexmk -pdf -interaction=nonstopmode -halt-on-error 'Gestalten Notes.tex'
    if ($LASTEXITCODE) { throw 'PDF compilation failed.' }
    & node web/prepare.mjs
    if ($LASTEXITCODE) { throw 'Source preparation failed.' }
    & node web/diagrams.mjs
    if ($LASTEXITCODE) { throw 'Diagram preparation failed.' }
    Push-Location tmp/web/diagrams
    try {
        & latex -interaction=nonstopmode -halt-on-error diagrams.tex *> diagrams-build.log
        if ($LASTEXITCODE) { throw 'Diagram compilation failed. See tmp/web/diagrams/diagrams-build.log.' }
        & dvisvgm --no-fonts --page=1- '--output=page-%p.svg' diagrams.dvi *> diagrams-svg.log
        if ($LASTEXITCODE) { throw 'Diagram conversion failed. See tmp/web/diagrams/diagrams-svg.log.' }
    } finally { Pop-Location }

    $stage = [IO.Path]::GetFullPath((Join-Path $projectRoot 'output/web-staging'))
    if ($stage -ne (Join-Path $projectRoot 'output\web-staging')) { throw "Unexpected staging directory $stage" }
    if (Test-Path -LiteralPath $stage) { Remove-Item -LiteralPath $stage -Recurse -Force }
    $env:WEB_OUTPUT_ROOT = $stage
    & node web/assemble.mjs
    if ($LASTEXITCODE) { throw 'HTML assembly failed.' }
    Copy-Item -LiteralPath '../../Animarium/publication/latex-web-v1/vendor/mathjax-4.1.3' -Destination (Join-Path $stage '_assets/mathjax') -Recurse
    & node web/finalize.mjs $stage
    if ($LASTEXITCODE) { throw 'Candidate validation failed.' }
    & node web/promote-local.mjs $stage
    if ($LASTEXITCODE) { throw 'Preview installation failed.' }
} finally {
    Remove-Item Env:\WEB_OUTPUT_ROOT -ErrorAction SilentlyContinue
    Pop-Location
}
