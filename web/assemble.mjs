import fs from 'node:fs';
import path from 'node:path';

import {fileURLToPath} from 'node:url';
import {escapeHtml as esc, parseAux, readManifest} from '../../../Animarium/publication/latex-web-v1/source.mjs';
import {parseBbl, renderReferenceHtml, alphabeticLabel} from '../../../Animarium/publication/latex-web-v1/bibliography.mjs';
import * as reader from '../../../Animarium/publication/reader-shell-v1/components.mjs';
const here=path.dirname(fileURLToPath(import.meta.url)),root=path.dirname(here);
const shared=path.resolve(here,'../../../Animarium/publication');
const book=readManifest(path.join(here,'book.json'));
const tmp=path.join(root,'tmp/web'),output=process.env.WEB_OUTPUT_ROOT||path.join(root,book.output);
const inventory=JSON.parse(fs.readFileSync(path.join(tmp,'inventory.json'),'utf8'));
const {chapters,entries}=inventory;
const labels=parseAux(fs.readFileSync(path.join(root,`${book.pdfBase}.aux`),'utf8'));
const bibliography=parseBbl(fs.readFileSync(path.join(root,`${book.pdfBase}.bbl`),'utf8'));
const macros=JSON.parse(fs.readFileSync(path.join(tmp,'mathjax-macros.json'),'utf8'));
const chapterPage=chapter=>`chapter/${chapter.id}/index.html`;
const sectionPage=section=>`section/${section.chapterId}/${section.id}/index.html`;
const entryPage=entry=>`entry/${entry.id}/index.html`;
const relative=(page,target)=>path.posix.relative(path.posix.dirname(page),target)||'index.html';
const frontMatter=inventory.frontMatter||[];
const frontMatterPage=item=>`${item.id}/index.html`;
const targets=inventory.targets;
const fragment=key=>book.fragments[key]??key;
const webLabels=new Set(Object.keys(targets).map(fragment));
if(webLabels.size!==Object.keys(targets).length||[...webLabels].some(id=>!/^[A-Za-z0-9][A-Za-z0-9:._-]*$/.test(id)))throw Error('Invalid or duplicated public fragment');
fs.mkdirSync(path.join(output,'_assets'),{recursive:true});
function clean(content,page){
  return content.replace(/\bid="([^"]+)"/g,(_,id)=>'id="'+fragment(id)+'"').replace(/data-label="([^"]+)"/g,(_,key)=>{
    if(!targets[key])throw Error('Unresolved web target '+key);
    return 'href="'+esc(relative(page,targets[key])+'#'+fragment(key))+'"';
  }).replace(/data-entry="([^"]+)"/g,(_,key)=>'href="'+esc(relative(page,targets[key]))+'"')
    .replace(/data-key="([^"]+)"/g,(_,key)=>'href="'+relative(page,'references/index.html')+'#bib-'+key+'"')
    .replace(/data-diagram="([^"]+)"/g,(_,key)=>'src="'+relative(page,'_assets/diagrams/tikzcd-'+key+'.svg')+'"');
}
const proofSections = new Map([
  ['thm:fpqc_Hyperdescent_nPr', ['sec:The_Base_Case_N_0','sec:The_Induction_Step_For_N_0','sec:Reduction_Countably_Presented_Hypercovers']],
  ['lem:Countably_Presented_Exceptional_Hyperdescent', ['sec:The_Base_Case_N_0']],
  ['cl:CountablyGeneratedFlat', ['sec:The_Base_Case_N_0']]
]);
function proofFor(label) {
  const proofs=inventory.proofBlocks[label]||[];
  const sections=proofSections.get(label);
  if(!sections)return proofs.join('');
  return proofs.join('')+'<p>For the proof, see '+sections.map(key=>'<a data-label="'+key+'">Section '+labels.get(key).number+'</a>').join(', ')+'.</p>';
}
const routes=[];
function write(page,title,kind,content,{chapter=null,section=null,entry=null,description:authoredDescription=null}={}){
 const assetPrefix=relative(page,'_assets/')+'/';const breadcrumbs=[];
 if(chapter)breadcrumbs.push({label:chapter.heading,href:kind==='chapter'?'':relative(page,chapterPage(chapter))});
 if(section)breadcrumbs.push({label:`Section ${section.number}`,href:kind==='section'?'':relative(page,sectionPage(section))});
 if(entry)breadcrumbs.push({label:`${entry.kind[0].toUpperCase()+entry.kind.slice(1)} ${entry.number}`});
 const header=reader.renderReaderHeader({collectionHref:book.collectionPage,homeHref:kind==='work'?'':relative(page,'index.html'),workTitle:book.title,breadcrumbs,location:kind==='frontmatter'?title:'',title});
 const list=items=>`<ol class="context-entry-list">${items.map(item=>`<li>${item.page?`<a href="${relative(page,item.page)}"${item.current?' aria-current="page"':''}>`:'<span class="planned-navigation-item">'}<span class="context-entry-heading">${esc(item.heading)}</span><span class="context-entry-title">${esc(item.title)}</span>${item.page?'</a>':'</span>'}</li>`).join('')}</ol>`;
 const outline=[...frontMatter.map(item=>({page:frontMatterPage(item),title:'',heading:item.title,current:page===frontMatterPage(item)})),...chapters.filter(chapter=>!chapter.appendix).map(item=>({page:chapterPage(item),title:item.title,heading:item.heading,current:item.id===chapter?.id})),...inventory.planned.map(item=>({heading:`Chapter ${item.number}`,title:item.title})),...chapters.filter(chapter=>chapter.appendix).map(item=>({page:chapterPage(item),title:item.title,heading:item.heading,current:item.id===chapter?.id}))];
 const ledgers=[{key:'chapters',title:'Talks and appendices',collapsed:kind!=='work',content:list(outline)}];
 if(chapter)ledgers.push({key:'sections',title:'Sections',collapsed:kind!=='chapter',content:list(chapter.sections.map(item=>({...item,page:sectionPage(item),heading:`Section ${item.number}`,current:item.id===section?.id})))});
 if(section){const named=chapter.entries.filter(item=>item.sectionId===section.id&&item.named);if(named.length)ledgers.push({key:'named-results',title:'Named results',collapsed:false,content:list(named.map(item=>({...item,page:entryPage(item),heading:`${item.kind[0].toUpperCase()+item.kind.slice(1)} ${item.number}`})))});}
 const description=authoredDescription||section?.description||(entry?`${entry.kind} ${entry.number} in ${book.title}. ${entry.title}.`:chapter?.description||book.overview);
 const document=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} | ${esc(book.title)}</title><meta name="description" content="${esc(description)}"><link rel="stylesheet" href="${assetPrefix}content.css"><link rel="stylesheet" href="${assetPrefix}style.css"><script>window.MathJax={loader:{paths:{fonts:'${assetPrefix}mathjax/fonts'},load:['[tex]/mathtools','[tex]/boldsymbol']},tex:{packages:{'[+]':['ams','mathtools','boldsymbol']},macros:${JSON.stringify(macros).replaceAll('<','\\u003c')}},options:{enableMenu:false}};</script><script defer src="${assetPrefix}mathjax/tex-chtml.js"></script>${reader.renderReaderScripts({assetPrefix,adapterHref:`${assetPrefix}proofs.js`,workId:book.workId})}</head><body class="work-page ${kind}-page has-context-nav" data-proof-mode="displayed">${reader.renderUtilityDock(reader.renderReaderSettings()+reader.renderManuscriptControl(relative(page,'book.pdf')))}${header}<main class="reader-layout">${reader.renderContextNavigationToggle({label:'Navigation'})}<article class="notes-page ${kind==='chapter'?'chapter-landing':kind==='work'?'work-landing':''}">${clean(content,page)}</article>${reader.renderContextNavigation({ledgers})}</main>${reader.renderEditionFooter({pdfHref:relative(page,'book.pdf'),sourceNote:'Generated from the LaTeX source.'})}</body></html>`;
 fs.mkdirSync(path.dirname(path.join(output,page)),{recursive:true});fs.writeFileSync(path.join(output,page),document);
 const canonical=new URL(page==='index.html'?'':`${path.posix.dirname(page)}/`,book.canonicalBase).href;
 fs.writeFileSync(path.join(output,page),document.replace('</head>',`<link rel="canonical" href="${esc(canonical)}"></head>`));
 const fragments=[...new Set([...document.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]).filter(id=>webLabels.has(id)))].map(Id=>({Id,Kind:'latex-label'}));
 routes.push({Kind:kind,Path:page==='index.html'?'/':`/${path.posix.dirname(page)}/`,...(entry||section||chapter?{SourceId:(entry||section||chapter).id}:{}),Fragments:fragments});
}
function cards(items,kind,page){return `<div class="${kind}-card-grid">${items.map(item=>`<article class="${kind}-card"><p class="section-card-meta">${esc(item.heading||`Section ${item.number}`)}</p><h3><a href="${relative(page,item.page)}">${esc(item.title)}</a></h3>${kind==='chapter'&&item.description?`<p>${esc(item.description)}</p>`:''}</article>`).join('')}</div>`;}
const mainChapters=chapters.filter(chapter=>!chapter.appendix),appendices=chapters.filter(chapter=>chapter.appendix);
const frontMatterLinks=frontMatter.map(item=>`<a href="${frontMatterPage(item)}">${esc(item.title)}</a>`).concat('<a href="references/index.html">References</a>').join(' · ');
write('index.html',book.title,'work',`<div class="landing-introduction"><p>${esc(book.overview)}</p>${frontMatterLinks?`<nav class="frontmatter-links" aria-label="Front matter">${frontMatterLinks}</nav>`:''}</div>${cards(mainChapters.map(chapter=>({...chapter,page:chapterPage(chapter)})),'chapter','index.html')}<section><h2>Appendices</h2>${cards(appendices.map(chapter=>({...chapter,page:chapterPage(chapter)})),'chapter','index.html')}</section>`);
for(const item of frontMatter)write(frontMatterPage(item),item.title,'frontmatter',item.html,{description:item.description});
for(const chapter of chapters){
 const page=chapterPage(chapter);
 write(page,chapter.title,'chapter',`<div class="chapter-introduction">${chapter.introduction}</div><section class="available-sections"><h2>Sections</h2>${cards(chapter.sections.map(section=>({...section,page:sectionPage(section)})),'section',page)}</section>`,{chapter});
 for(const section of chapter.sections)write(sectionPage(section),section.title,'section',section.html,{chapter,section});
 for(const entry of chapter.entries){const section=chapter.sections.find(section=>section.id===entry.sectionId);write(entryPage(entry),entry.title,'entry',inventory.statements[entry.label]+proofFor(entry.label),{chapter,section,entry});}
}
write('references/index.html','References','references',`<ol class="reference-list">${[...bibliography.keys()].sort().map(key=>`<li id="bib-${key}"><span class="reference-label">[${esc(alphabeticLabel(bibliography.get(key)))}]</span><div class="reference-body">${renderReferenceHtml(bibliography.get(key))}</div></li>`).join('')}</ol>`);
for(const name of ['style.css','proofs.js'])fs.copyFileSync(path.join(shared,'latex-web-v1',name),path.join(output,'_assets',name==='style.css'?'content.css':name));
fs.copyFileSync(path.join(root,`${book.pdfBase}.pdf`),path.join(output,'book.pdf'));reader.installReaderShell(output,'_assets');
fs.writeFileSync(path.join(output,'_meta/public-contract.json'),JSON.stringify({SchemaVersion:1,WorkId:book.workId,CanonicalBase:book.canonicalBase,Routes:routes},null,2));
reader.applyReadingNavigation(output,{chapters:chapters.map(chapter=>({id:chapter.id,page:chapterPage(chapter),title:chapter.title,heading:chapter.heading,sections:chapter.sections.map(section=>({id:section.id,page:sectionPage(section),title:section.title,heading:`Section ${section.number}`}))})),entries:entries.map(entry=>({page:entryPage(entry),chapterId:entry.chapterId,sectionId:entry.sectionId}))});
console.log('Assembled '+routes.length+' pages.');
