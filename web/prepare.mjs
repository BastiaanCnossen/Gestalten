import fs from 'node:fs';
import path from 'node:path';
import {escapeHtml as esc, group, mathMacros, parseAux, readManifest, uncomment} from '../../../Animarium/publication/latex-web-v1/source.mjs';
import {parseBbl, citationName, citationYear} from '../../../Animarium/publication/latex-web-v1/bibliography.mjs';
import {diagramKey} from './diagrams.mjs';

process.chdir(path.resolve(import.meta.dirname,'..'));
const book = readManifest('web/book.json');
const labels = parseAux(fs.readFileSync(book.pdfBase+'.aux','utf8'));
const bibliography = parseBbl(fs.readFileSync(book.pdfBase+'.bbl','utf8'));
const source = uncomment(fs.readFileSync(book.root,'utf8')).replaceAll('\r\n','\n');
const entries = new Map(book.entries.map(([label,id,title])=>[label,{label,id,title}]));
const diagrams = JSON.parse(fs.readFileSync('web/diagram-descriptions.json','utf8'));
const references = new Map([...fs.readFileSync('library-references.tex','utf8').matchAll(/\\DeclareLibraryReference\{(\w+)\}\{([^}]+)\}\{([^}]+)\}\{([^}]+)\}/g)].map(m=>[m[1],m]));
const tmp = 'tmp/web';
const proofBlocks = {}, statements = {}, targets = {}, chapters = [], frontMatter = [];
const resultKinds = new Set('definition remark proposition corollary lemma theorem example observation notation construction claim question discussion warning convention'.split(' '));
const cap = word => word.charAt(0).toUpperCase()+word.slice(1);
const anchor = key => '<span id="'+esc(key)+'"></span>';
const readLabel = (s,i) => /^\s*\\label(?:\[[^\]]+\])?\{([^}]+)\}/.exec(s.slice(i))?.[1];
const cleanText = text => esc(text.replaceAll('---','—').replaceAll('--','–').replaceAll('~','\u00a0').replaceAll(String.fromCharCode(96,96),'“').replaceAll("''",'”'));
let chapter, section, currentPage, lastEntry;
const proofExceptions = new Map([['rem:Linearity_Of_Affine_Pushforward','prop:Kunneth_Aleph1_Compact']]);

// Parse prose recursively, preserving mathematical mode for MathJax.
function render(sourceText, inline=false) {
  let pos=0;
  function arg(open='{',close='}') {
    const item=group(sourceText,pos,open,close);pos=item.end;return item.value;
  }
  function optional() { return sourceText[pos]==='[' ? arg('[',']') : ''; }
  function through(end) {
    const start=pos, stop=sourceText.indexOf(end,pos);
    if(stop<0)throw Error('Missing '+end+' near '+sourceText.slice(start,start+90));
    pos=stop+end.length;return sourceText.slice(start,stop);
  }
  function math(tex,display) {
    if(tex.includes('\\begin{tikzcd}')){
      const hash=diagramKey(tex);
      if(!diagrams[hash])throw Error('Missing diagram description '+hash);
      return '<span class="diagram"><img data-diagram="'+hash+'" alt="'+esc(diagrams[hash])+'" loading="lazy"></span>';
    }
    return (display?'\\[':'\\(')+esc(tex.replace(/\\qedhere\b/g,''))+(display?'\\]':'\\)');
  }
  function content(environment='', inlineOnly=false, list=null) {
    let result='',para='',item=false;
    function flush(){if(para.trim())result+=inlineOnly?para:'<p>'+para.trim()+'</p>';para='';}
    while(pos<sourceText.length) {
      const text=/^[^\\{}$]+/.exec(sourceText.slice(pos));
      if(text){pos+=text[0].length;const parts=text[0].split(/\n\s*\n/);for(let i=0;i<parts.length;i++){if(i)flush();para+=cleanText(parts[i]);}continue;}
      const c=sourceText[pos++];
      if(c==='$'){para+=math(through('$'),false);continue;}
      if(c==='{'){para+=content('}',true);continue;}
      if(c==='}'){if(environment!=='}')throw Error('Unexpected closing brace');flush();return result;}
      const command=/^[a-zA-Z]+|^[\s\S]/.exec(sourceText.slice(pos))[0];pos+=command.length;
      if(command==='end'){const closing=arg();if(closing!==environment)throw Error('Expected end of '+environment+', found '+closing);flush();if(item)result+='</dd>';return result;}
      if(command==='['||command==='('){const display=command==='[';const body=math(through(display?'\\]':'\\)'),display);if(display){flush();result+=body;}else para+=body;continue;}
      if(command==='begin'){
        const env=arg(),option=optional();flush();
        if(resultKinds.has(env)){
          const key=readLabel(sourceText,pos),record=entries.get(key);
          if(!record||statements[key]||!labels.has(key))throw Error('Unregistered result: '+key);
          lastEntry=key;
          Object.assign(record,{number:labels.get(key).number,kind:env,chapterId:chapter.id,sectionId:section?.id,named:!!option&&!/^\{?\\(?:cite|protect)/.test(option)});
          chapter.entries.push(record);
          const heading=cap(env)+' '+record.number;
          const body=content(env);
          statements[key]='<div class="newtheorem" id="'+esc(key)+'"><span class="head"><a data-entry="'+esc(key)+'">'+esc(heading)+'</a>'+(option?' ('+render(option,true)+')':'')+'.</span>'+body.replace(anchor(key),'').replace(/<p>\s*<\/p>/g,'')+'</div>';
          targets[key]='entry/'+record.id+'/index.html';result+=statements[key];continue;
        }
        if(env==='proof'){
          const owner=option.match(/Proof of \\Cref\{([^}]+)\}/)?.[1]||proofExceptions.get(lastEntry)||lastEntry;
          if(!entries.has(owner))throw Error('Unknown proof owner '+owner);
          const proof='<details class="proof" open><summary>'+(option?render(option,true):'Proof')+'</summary><div class="proof-content">'+content(env)+'</div></details>';
          (proofBlocks[owner]??=[]).push(proof);chapter.proofs.push(owner);result+=proof;continue;
        }
        if(env==='enumerate'||env==='itemize'){result+='<dl class="enumerate">'+content(env,false,{env,option,index:0})+'</dl>';continue;}
        if(env==='center'){result+=content(env);continue;}
        if(env==='tabular'){
          arg();const table=through('\\end{tabular}').replace(/\\(?:toprule|midrule|bottomrule)\b/g,'').split('\\\\').map(row=>row.trim()).filter(Boolean);
          result+='<div class="source-table"><table>'+table.map((row,i)=>'<tr>'+row.split('&').map(cell=>(i?'<td>':'<th scope="col">')+render(cell,true)+(i?'</td>':'</th>')).join('')+'</tr>').join('')+'</table></div>';continue;
        }
        if(['align','align*','equation','equation*'].includes(env)){
          let body=through('\\end{'+env+'}');
          body=body.replace(/\\label\{([^}]+)\}/g,(_,key)=>{targets[key]=currentPage;result+=anchor(key);return '\\tag{'+labels.get(key).number+'}';});
          result+=math('\\begin{'+env+'}'+body+'\\end{'+env+'}',true);continue;
        }
        throw Error('Unknown environment '+env);
      }
      if(command==='item'){
        if(!list)throw Error('Item outside a list');flush();if(item)result+='</dd>';item=true;
        const custom=optional(),i=++list.index,roman=['','i','ii','iii','iv','v','vi','vii','viii','ix','x'];
        const marker=list.env==='itemize'?'•':list.option==='[(a)]'?String.fromCharCode(96+i):list.option==='[(i)]'?roman[i]:i;
        result+='<dt class="enumerate">'+(custom?render(custom,true):list.env==='itemize'?marker:'('+marker+')')+'</dt><dd class="enumerate">';continue;
      }
      if(command==='label'){optional();const key=arg();targets[key]??=currentPage;para+=anchor(key);continue;}
      if(command==='Cref'||command==='eqref'){para+=arg().split(',').map(key=>{
        key=key.trim();const ref=labels.get(key);if(!ref)throw Error('Unresolved reference '+key);
        const kind=ref.kind==='chapter'?'Talk':cap(ref.kind||'reference');
        return '<a class="source-reference" data-label="'+esc(key)+'">'+esc(command==='eqref'?'('+ref.number+')':kind+' '+ref.number)+'</a>';
      }).join(', ');continue;}
      if(command==='libref'){
        const tag=arg(),ref=references.get(tag);if(!ref)throw Error('Unknown library reference '+tag);
        para+='<a href="https://animarium.org/tag/'+tag+'/">['+esc(ref[2]+', '+ref[4])+', Tag '+tag+']</a>';continue;
      }
      if(['cite','citep','citet'].includes(command)){
        const notes=[];while(sourceText[pos]==='[')notes.push(render(optional(),true));
        const links=arg().split(',').map(k=>{const key=k.trim(),entry=bibliography.get(key);if(!entry)throw Error('Unknown citation '+key);return '<a class="citation" data-key="'+esc(key)+'">'+esc(citationName(entry)+' ('+citationYear(entry,bibliography)+')')+'</a>';});
        const cite=(notes.length===2?notes[0]+' ':'')+links.join(', ')+(notes.length?', '+notes.at(-1):'');para+=command==='citet'?cite:'['+cite+']';continue;
      }
      if(command==='href'){const href=arg().replaceAll('\\#','#');para+='<a href="'+esc(href)+'">'+render(arg(),true)+'</a>';continue;}
      if(command==='emph'||command==='textbf'){const tag=command==='emph'?'em':'strong';para+='<'+tag+'>'+render(arg(),true)+'</'+tag+'>';continue;}
      if(command==='footnote'){para+=' <small class="footnote">('+render(arg(),true)+')</small>';continue;}
      if(command==='texorpdfstring'){para+=render(arg(),true);arg();continue;}
      if(command==='subsection'||command==='subsubsection'){flush();const title=arg(),key=readLabel(sourceText,pos);const sequential=section.number+'.'+(++section.subsections);const n=key?labels.get(key)?.number:sequential;result+='<h3>'+(n?esc(n)+' ':'')+render(title,true)+'</h3>';continue;}
      if(["'",'"','v'].includes(command)){const letter=sourceText[pos]==='{'?arg():sourceText[pos++];para+=esc((letter+({"'":'\u0301','"':'\u0308',v:'\u030c'})[command]).normalize('NFC'));continue;}
      if(command==='protect')continue;
      const literal={' ':' ','\n':' ', ',':' ',';':' ','&':'&amp;','%':'%','#':'#','_':'_','{':'{','}':'}',qed:'□',qednow:'□',dots:'…',textsection:'§',textasciicircum:'^'};
      if(command in literal){para+=literal[command];continue;}
      throw Error('Unknown command '+command+' near '+sourceText.slice(pos-40,pos+70));
    }
    if(environment)throw Error('Unclosed '+environment);
    flush();return result;
  }
  return content('',inline);
}

const chapterStarts=[...source.matchAll(/\\chapter\{/g)];
if(chapterStarts.length!==book.chapters.length)throw Error('Chapter registry differs from manuscript');
for (const [i,descriptor] of book.chapters.entries()) {
  const start=chapterStarts[i].index, heading=group(source,start+8);
  const sectionSource=source.slice(heading.end,chapterStarts[i+1]?.index??source.length)
    .split(/\\(?:appendix\b|printbibliography\b)/)[0]
    .replace(/^\s*\\(?:newcounter|renewcommand|setcounter|addtocontents)\{[^\n]*$/gm,'');
  if(readLabel(sectionSource,0)!==descriptor.label)throw Error('Chapter label mismatch: '+descriptor.label);
  const n=labels.get(descriptor.label).number;
  chapter={...descriptor,heading:(descriptor.appendix?'Appendix ':'Talk ')+n,number:n,sections:[],entries:[],proofs:[]};
  section=undefined;lastEntry=null;currentPage='chapter/'+chapter.id+'/index.html';
  const starts=[...sectionSource.matchAll(/\\section\{/g)];
  if(starts.length!==descriptor.sections.length)throw Error('Section registry differs in '+chapter.id);
  chapter.introduction=render(sectionSource.slice(0,starts[0]?.index));
  for(const [j,[label,id,title]] of descriptor.sections.entries()){
    const head=group(sectionSource,starts[j].index+8),body=sectionSource.slice(head.end,starts[j+1]?.index);
    if(readLabel(body,0)!==label)throw Error('Unexpected section '+label);
    section={label,id,title,number:labels.get(label).number,chapterId:chapter.id,subsections:0};
    currentPage='section/'+chapter.id+'/'+id+'/index.html';section.html=render(body);chapter.sections.push(section);
  }
  chapters.push(chapter);
}
for(const [i,desc] of book.frontMatter.entries()){
  const marker='\\chapter*{'+desc.title+'}',start=source.indexOf(marker);if(start<0)throw Error('Missing '+desc.title);
  const body=source.slice(start+marker.length).split(i===0?'\\begingroup':'\\endgroup')[0];
  currentPage=desc.id+'/index.html';frontMatter.push({...desc,html:render(body)});
}
if(Object.keys(statements).length!==entries.size||chapters.flatMap(c=>c.proofs).length!==[...source.matchAll(/\\begin\{proof\}/g)].length)throw Error('Incomplete result or proof coverage: '+[...entries.keys()].filter(key=>!statements[key])+'; '+chapters.flatMap(c=>c.proofs).length+' proofs');
fs.mkdirSync(tmp,{recursive:true});
fs.writeFileSync(tmp+'/inventory.json',JSON.stringify({chapters,frontMatter,entries:[...entries.values()],statements,proofBlocks,targets,planned:[]}));
const preamble=fs.readFileSync('preamble.tex','utf8');
const macros=mathMacros(preamble.slice(preamble.indexOf('\\DeclareMathOperator'),preamble.indexOf('% Environments')));
// PDF-only box positioning on the equivalence arrow is unnecessary in MathJax.
Object.assign(macros,{iso:'\\xrightarrow{\\sim}',noloc:'\\mathrel{:}',mathds:'\\mathbb',mathlarger:['{#1}',1],simp:'\\boldsymbol{\\Delta}'});
fs.writeFileSync(tmp+'/mathjax-macros.json',JSON.stringify(macros));
console.log('Prepared '+chapters.length+' chapters and '+entries.size+' entries.');
