import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdtempSync, readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
const root=fileURLToPath(new URL('../', import.meta.url));
const names=['engineering-hero.svg','engineering-livento.svg','engineering-longevity.svg'];
const temp=mkdtempSync(join(tmpdir(),'portfolio-motion-qa-'));
const userData=join(temp,'chrome');
const browser=process.env.CHROME_PATH || 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const server=createServer((req,res)=>{
 const name=req.url.slice(1).split('?')[0];
 if(names.includes(name.replace('-still.svg','.svg'))){res.writeHead(200,{'Content-Type':'image/svg+xml','Cache-Control':'no-store'});res.end(readFileSync(join(root,'assets',name)));return;}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});
 res.end('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;padding:12px;background:#0d1117}main{max-width:1200px;margin:auto}img{display:block;width:100%;height:auto;margin:0 0 12px}</style><main>'+names.map(n=>'<picture><source media="(prefers-reduced-motion: reduce)" srcset="/'+n.replace('.svg','-still.svg')+'"><img src="/'+n+'" alt="'+n+'"></picture>').join('')+'</main>');
});
let proc,ws;
try {
 if(!existsSync(browser)) throw Error('Chrome not found: '+browser);
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const base='http://127.0.0.1:'+server.address().port;
 proc=spawn(browser,['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check','--remote-debugging-port=0','--user-data-dir='+userData,'about:blank'],{stdio:'ignore',windowsHide:true});
 const dp=join(userData,'DevToolsActivePort');
 for(let i=0;i<100&&!existsSync(dp);i++)await sleep(100);
 if(!existsSync(dp))throw Error('Chrome DevTools port unavailable');
 const port=readFileSync(dp,'utf8').split(/\r?\n/)[0];
 const targets=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
 ws=new WebSocket(targets.find(t=>t.type==='page').webSocketDebuggerUrl);
 await new Promise((r,j)=>{ws.onopen=r;ws.onerror=j});
 let seq=0;const pending=new Map();
 ws.onmessage=({data})=>{const m=JSON.parse(data);if(m.id&&pending.has(m.id)){const {resolve,reject}=pending.get(m.id);pending.delete(m.id);m.error?reject(Error(JSON.stringify(m.error))):resolve(m.result);}};
 const c=(method,params={})=>new Promise((resolve,reject)=>{const id=++seq;pending.set(id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));});
 const evaluate=async expression=>(await c('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})).result.value;
 const navigate=async url=>{await c('Page.navigate',{url});for(let i=0;i<100;i++){if(await evaluate('location.href === '+JSON.stringify(url)+' && document.readyState === "complete"'))return;await sleep(70);}throw Error('Navigation timeout: '+url)};
 const viewport=(width,height,mobile=false)=>c('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile});
 const screenshot=async label=>{const {data}=await c('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});const buf=Buffer.from(data,'base64');writeFileSync(join(temp,label+'.png'),buf);return createHash('sha256').update(buf).digest('hex')};
 const media=value=>c('Emulation.setEmulatedMedia',{media:'screen',features:[{name:'prefers-reduced-motion',value}]});
 await c('Page.enable');await viewport(1240,1080);
 // Direct SVG document: test every label is inside the canvas.
 for(const n of names){await media('reduce');await navigate(base+'/'+n);
 const bounds=await evaluate('Array.from(document.querySelectorAll("text")).map(e=>{const b=e.getBBox();return {text:e.textContent,x:b.x,y:b.y,w:b.width,h:b.height}})');
 const height=n.includes('hero')?400:310;
 const overflow=bounds.filter(b=>b.x<-1||b.y<-1||b.x+b.w>1201||b.y+b.h>height+1);
 if(overflow.length)throw Error(n+' overflow '+JSON.stringify(overflow));
 console.log('SVG text bounds OK:',n,bounds.length);
 }
 // Render as image elements, the same embedding mode used by GitHub README.
 await media('no-preference');await navigate(base+'/?motion');
 console.log('Loaded images:',await evaluate('Promise.all(Array.from(document.images).map(async x=>{await x.decode();return [x.naturalWidth,x.naturalHeight]}))'));
 await sleep(250);const a=await screenshot('motion-start');
 await sleep(1200);const b=await screenshot('motion-mid');
 await sleep(3700);const end1=await screenshot('desktop-final');
 await sleep(700);const end2=await screenshot('desktop-stable');
 if(a===b||b===end1)throw Error('No visible image animation');
 if(end1!==end2)throw Error('Animation did not settle');
 console.log('PASS: visible animation in embedded SVG images; stopped at final frame');
 await media('reduce');await navigate(base+'/?reduced');
 await evaluate('Promise.all(Array.from(document.images).map(x=>x.decode()))');
 if(!(await evaluate('Array.from(document.images).every(x=>x.currentSrc.includes("-still.svg"))')))throw Error('Static source not selected');
 await sleep(250);const r1=await screenshot('reduced-start');await sleep(800);const r2=await screenshot('reduced-end');
 if(r1!==r2)throw Error('Reduced-motion frame changed');
 console.log('PASS: reduced-motion screenshot stable');
 await viewport(390,850,true);await navigate(base+'/?mobile');await sleep(250);await screenshot('mobile');
 console.log('Mobile image bounds:',await evaluate('Array.from(document.images).map(x=>({width:x.getBoundingClientRect().width,height:x.getBoundingClientRect().height,loaded:x.complete&&x.naturalWidth>0}))'));
 console.log('QA screenshots:',temp);
} finally {try{ws?.close()}catch{};if(proc)proc.kill();server.close();}
