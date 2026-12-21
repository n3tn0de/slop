// Prerenders the default apostle list into trickcal-food-finder/index.html so search engines
// see the content without running JS. Usage: node tools/prerender-food-finder.cjs <site-dir>
// Needs jsdom (npm i jsdom). The page's own script replaces this markup once data.json loads.
const fs=require('fs'),path=require('path');const {JSDOM}=require('jsdom');
const dir=process.argv[2];const file=path.join(dir,'index.html');
const START='<!--prerender-->',END='<!--/prerender-->';
let html=fs.readFileSync(file,'utf8');
html=html.replace(new RegExp(START+'[\\s\\S]*?'+END),'');
const data=fs.readFileSync(path.join(dir,'data.json'),'utf8');
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://slop.n3tn0.de/trickcal-food-finder/',beforeParse(w){
  w.fetch=()=>Promise.resolve({json:()=>Promise.resolve(JSON.parse(data))});
  w.matchMedia=()=>({matches:false,addEventListener(){},addListener(){}});
}});
setTimeout(()=>{
  const list=dom.window.document.getElementById('list').innerHTML;
  if(!list.includes('<article'))throw new Error('nothing rendered');
  const out=html.replace('<div id="list" aria-live="polite">','<div id="list" aria-live="polite">'+START+list+END);
  fs.writeFileSync(file,out);console.log('prerendered',(list.match(/<article/g)||[]).length,'cards,',out.length,'bytes');
},500);
