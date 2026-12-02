// Optional Chromium navigation diagnostics; no production dependency.
// NODE_PATH=... CHROME_PATH=... node scripts/verify-browser.cjs docs
const {chromium}=require('playwright-core');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const root=path.resolve(process.argv[2]||'docs');
const server=http.createServer((req,res)=>{
  const file=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);
  if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return}
  const mime=file.endsWith('.css')?'text/css':file.endsWith('.js')?'text/javascript':'text/html';
  let bytes;try{bytes=fs.readFileSync(file)}catch{res.writeHead(404).end();return}
  res.writeHead(200,{'Content-Type':mime+'; charset=utf-8','Cache-Control':'no-store'});res.end(bytes);
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 let browser;
 try{
  browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,headless:true,args:['--no-sandbox']});
  const url='http://127.0.0.1:'+server.address().port+'/';
  const result={browser:browser.version(),tests:[]};
  for(const viewport of [{width:390,height:844},{width:1280,height:900}]){
   const ctx=await browser.newContext({viewport,isMobile:viewport.width===390,hasTouch:viewport.width===390});
   const page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
   const cdp=await ctx.newCDPSession(page);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
   const stats=()=>page.evaluate(()=>{const id=decodeURIComponent(location.hash.slice(1)),e=document.getElementById(id),b=e?.getBoundingClientRect();return {url:location.href,hash:location.hash,scrollY:scrollY,docHeight:document.documentElement.scrollHeight,viewport:innerHeight,top:b?.top??null,bottom:b?.bottom??null,visible:!!b&&b.bottom>0&&b.top<innerHeight&&b.height>0,scrollBehavior:getComputedStyle(document.documentElement).scrollBehavior}});
   async function settle(){
     let a=await stats(),history=[a];for(let i=0;i<24;i++){await page.waitForTimeout(250);a=await stats();history.push(a);if(a.visible)break}
     return {final:a,history:history.filter((x,i)=>i===0||i===history.length-1||i%4===0)};
   }
   const record={viewport,full:[],split:[]};result.tests.push(record);
   for(const method of ['direct','hash','link','hash-auto']){
    await page.goto(url+'full.html',{waitUntil:'load'});
    if(method==='hash-auto')await page.evaluate(()=>document.documentElement.style.scrollBehavior='auto');
    for(const id of ['fig-cat9k-120','ref732','fig-asr-67']){
     if(method==='direct')await page.goto(url+'full.html#'+id,{waitUntil:'load'});
     else if(method==='link'){
       // Real anchor click via existing href; if hidden, reveal details only for test access.
       const link=page.locator('a[href="#'+id+'"]').first();
       if(await link.count()){
         await link.evaluate(e=>{for(let p=e.parentElement;p;p=p.parentElement)if(p.tagName==='DETAILS')p.open=true});
         await link.click({timeout:15000});
       }else {record.full.push({method,id,missingLink:true});continue}
     }else await page.evaluate(id=>{location.hash=id},id);
     record.full.push({method,id,...await settle()});
    }
   }
   for(const [name,id] of [['index.html','fig-cat9k-120'],['index.html','ref732'],['reference/codenames.html','index-panel'],['reference/sources.html','ref732']]){
     await page.goto(url+name+'#'+id,{waitUntil:'load'});record.split.push({name,id,...await settle()});
   }
   await page.goto(url+'reference/codenames.html?q=DOPPLER',{waitUntil:'load'});
   record.query=await page.evaluate(()=>({count:document.getElementById('count').textContent,allVisibleExpanded:[...document.querySelectorAll('.indexentry')].every(e=>e.hidden||e.open)}));
   record.errors=errors;await ctx.close();
  }
  console.log('BROWSER_DIAGNOSTICS '+JSON.stringify(result));
  if(process.env.BENCHMARK_OUT)fs.writeFileSync(process.env.BENCHMARK_OUT,JSON.stringify(result,null,2)+'\n');
 }finally{if(browser)await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
