import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import {fileURLToPath} from 'node:url';
import {launchBrowser} from '../../../Animarium/publication/reader-shell-v1/browser-harness.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const directory=path.resolve(root,process.argv[2]||'output/web');
const contract=JSON.parse(fs.readFileSync(path.join(directory,'_meta/public-contract.json'),'utf8'));

const server=http.createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost');
  let file=path.resolve(directory,'.'+decodeURIComponent(url.pathname));
  if(file!==directory&&!file.startsWith(directory+path.sep))return res.writeHead(403).end();
  if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
  if(!fs.existsSync(file))return res.writeHead(404).end();
  const type={'.js':'text/javascript','.css':'text/css','.html':'text/html','.svg':'image/svg+xml','.woff2':'font/woff2'};
  res.writeHead(200,{'Content-Type':type[path.extname(file)]||'application/octet-stream'});
  fs.createReadStream(file).pipe(res);
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const origin='http://127.0.0.1:'+server.address().port;
const browser=await launchBrowser(`${origin}/`);
const report=[];
// MathJax's noundefined package emits red mtext rather than merror.
// Audit both forms, otherwise an unsupported macro could pass unnoticed.
const errorSelector='mjx-merror,[data-mml-node="merror"],mjx-mtext[data-semantic-attributes*="color:red"],mjx-mtext[style*="color: red"]';
try {
  for (const route of contract.Routes.filter(route=>['frontmatter','chapter','section','references'].includes(route.Kind))) {
    await browser.navigate(`${origin}${route.Path}`);
    await browser.evaluate('window.MathJax.startup.promise.then(()=>true)');
    if(!report.length){
      const catchesUnknown=await browser.evaluate(`MathJax.tex2chtmlPromise('\\\\CodexIntentionalMissingMacro').then(node=>!!node.querySelector(${JSON.stringify(errorSelector)}))`);
      if(!catchesUnknown)throw new Error('The rendering audit does not detect undefined commands');
    }
    // Lazy images outside the viewport must be explicitly requested by this audit.
    await browser.evaluate(`Promise.all([...document.querySelectorAll('.diagram img')].map(async image=>{image.loading='eager'; await image.decode();})).then(()=>true)`);
    const result=await browser.evaluate(`({path:location.pathname,formulas:document.querySelectorAll('mjx-container').length,errors:[...document.querySelectorAll(${JSON.stringify(errorSelector)})].map(e=>({text:e.textContent,title:e.getAttribute('data-mjx-error')||e.getAttribute('title'),source:e.getAttribute('data-latex')||e.closest('mjx-math')?.getAttribute('data-latex')})),images:[...document.querySelectorAll('.diagram img')].map(e=>({loaded:e.complete&&e.naturalWidth>0,width:e.width,height:e.height})),residue:/\\\\(?:HCode|begin)\\b/.test(document.querySelector('.notes-page').textContent)})`);
    report.push(result);
    console.log(result.path, result.formulas, result.errors.length+' errors');
  }
  fs.writeFileSync(path.join(root,'tmp/web/browser-validation.json'),JSON.stringify({pages:report,browserErrors:browser.errors},null,2));
  if (report.some(page=>page.errors.length || page.residue || page.images.some(image=>!image.loaded)) || browser.errors.length) throw new Error('Rendered edition validation failed');
  console.log('Every edition formula rendered without MathJax errors.');
} finally { await browser.close(); server.close(); }
