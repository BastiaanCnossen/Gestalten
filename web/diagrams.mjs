import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {uncomment} from '../../../Animarium/publication/latex-web-v1/source.mjs';

export const diagramKey = tex => crypto.createHash('sha256').update(tex.trim().replaceAll('\r\n','\n')).digest('hex').slice(0,20);

export function prepareDiagrams(source, preamble, directory) {
  const displays = new Map();
  for (const match of source.matchAll(/\\\[([\s\S]*?)\\\]/g)) {
    if (match[1].includes('\\begin{tikzcd}')) displays.set(diagramKey(match[1]), match[1].trim());
  }
  const definitions = preamble.slice(preamble.indexOf('\\DeclareMathOperator'), preamble.indexOf('% Environments'));
  const styles = preamble.slice(preamble.indexOf('\\tikzcdset'), preamble.indexOf('% Cleverref'));
  const document = [
    '\\documentclass[multi=diagram,border=2pt]{standalone}',
    '\\usepackage{amsmath,amssymb,mathtools,dsfont,accents,newtxtext,newtxmath,tikz-cd}',
    '\\usetikzlibrary{positioning,calc,fit,patterns,decorations.markings,decorations.pathmorphing,backgrounds}',
    definitions, styles, '\\newenvironment{diagram}{}{}', '\\begin{document}',
    ...[...displays.values()].map(tex => '\\begin{diagram}$\\displaystyle '+tex+'$\\end{diagram}'),
    '\\end{document}'
  ].join('\n');
  fs.mkdirSync(directory,{recursive:true});
  fs.writeFileSync(path.join(directory,'diagrams.tex'),document);
  fs.writeFileSync(path.join(directory,'pages.json'),JSON.stringify([...displays.keys()]));
  return displays;
}
if (process.argv[1] && path.resolve(process.argv[1]) === import.meta.filename) {
  prepareDiagrams(uncomment(fs.readFileSync('Gestalten Notes.tex','utf8')),fs.readFileSync('preamble.tex','utf8'),'tmp/web/diagrams');
}
