// Compare the full offline reference in baseline and experimental builds.
// NODE_PATH=... CHROME_PATH=... node scripts/benchmark-full-render.cjs BASE_DOCS TRIAL_DOCS
const {chromium}=require('playwright-core');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const assert=require('node:assert/strict');
const roots={base:path.resolve(process.argv[2]),trial:path.resolve(process.argv[3])};
const server=http.createServer((req,res)=>{
  const [,key,...rest]=new URL(req.url,'http://localhost').pathname.split('/');
  if(!Object.hasOwn(roots,key)){res.writeHead(404).end();return}
  const file=path.resolve(roots[key],rest.join('/'));
  if(!file.startsWith(roots[key]+path.sep)){res.writeHead(403).end();return}
  let data;try{data=fs.readFileSync(file)}catch{res.writeHead(404).end();return}
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'});res.end(data);
});
const frame=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
const median=xs=>[...xs].sort((a,b)=>a-b)[Math.floor(xs.length/2)];
const round=x=>Math.round(x*100)/100;
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 let browser;
 try{
  browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,headless:true,args:['--no-sandbox']});
  const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
  const page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  const cdp=await ctx.newCDPSession(page);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
  const url='http://127.0.0.1:'+server.address().port+'/';
  const samples={base:[],trial:[]};
  for(let i=0;i<5;i++)for(const key of i%2?['trial','base']:['base','trial']){
    await page.goto(url+key+'/full.html',{waitUntil:'load'});await page.evaluate(frame);
    const v=await page.evaluate(()=>{
      const n=performance.getEntriesByType('navigation')[0];
      return {dcl:n.domContentLoadedEventEnd,load:n.loadEventEnd,fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime??null,nodes:document.querySelectorAll('*').length,records:document.querySelectorAll('.indexrecord').length,cv:getComputedStyle(document.querySelector('.family')).contentVisibility};
    });
    const interaction=await page.evaluate(async()=>{
      const q=document.querySelector('#q');const frame=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
      const start=performance.now();q.scrollIntoView({block:'center',behavior:'instant'});await frame();const scroll=performance.now()-start;const visible=()=>{const b=q.getBoundingClientRect();return b.bottom>0&&b.top<innerHeight&&b.height>0};const initiallyVisible=visible();
      const rows=[...document.querySelectorAll('.indexrecord')],out={};
      for(const term of ['DOPPLER','QFP','']){
        const expected=rows.filter(r=>r.dataset.key.toLowerCase().includes(term.toLowerCase())).length;
        q.value=term;const start=performance.now();q.dispatchEvent(new Event('input',{bubbles:true}));const sync=performance.now()-start;await frame();const total=performance.now()-start;
        const actual=rows.filter(r=>!r.hidden&&!r.closest('.indexentry').hidden).length;
        if(actual!==expected)throw Error('Search mismatch '+term);
        out[term||'(clear)']={sync,total,count:actual,visible:visible()};
      }return {scroll,initiallyVisible,search:out};
    });
    samples[key].push({...v,...interaction});
  }
  const result={browser:browser.version(),viewport:'390x844',cpuThrottle:4,repetitions:5,samples,medians:{},checks:{}};
  for(const key of Object.keys(roots)){
    const s=samples[key];result.medians[key]={nodes:s[0].nodes,records:s[0].records,cv:s[0].cv};
    for(const metric of ['dcl','load','fcp','scroll'])result.medians[key][metric]=s.every(x=>typeof x[metric]==='number')?round(median(s.map(x=>x[metric]))):null;
    result.medians[key].search={};for(const term of Object.keys(s[0].search))result.medians[key].search[term]={sync:round(median(s.map(x=>x.search[term].sync))),total:round(median(s.map(x=>x.search[term].total))),count:s[0].search[term].count};
    const checks={anchors:{},hashChanges:{},indexVisible:s.every(x=>x.initiallyVisible&&Object.values(x.search).every(v=>v.visible))};result.checks[key]=checks;
    for(const id of ['fig-cat9k-120','fig-asr-67','ref732']){
      await page.goto(url+key+'/full.html#'+id,{waitUntil:'load'});
      try{await page.waitForFunction(id=>{const e=document.getElementById(id);if(!e)return false;const b=e.getBoundingClientRect();return b.bottom>0&&b.top<innerHeight&&b.height>0},id,{timeout:6000});checks.anchors[id]=true}catch{checks.anchors[id]=false}
    }
    await page.goto(url+key+'/full.html',{waitUntil:'load'});
    for(const id of ['fig-cat9k-120','ref732','fig-asr-67']){
      await page.evaluate(id=>{location.hash=id},id);
      try{await page.waitForFunction(id=>{const e=document.getElementById(id);if(!e)return false;const b=e.getBoundingClientRect();return b.bottom>0&&b.top<innerHeight&&b.height>0},id,{timeout:8000});checks.hashChanges[id]=true}catch{checks.hashChanges[id]=false}
    }
    await page.goto(url+key+'/full.html',{waitUntil:'load'});
    checks.findProxy=await page.evaluate(()=>{window.scrollTo({top:0,behavior:'instant'});return typeof window.find==='function'?window.find('C-SM-16P4M2X'):null});
    await page.emulateMedia({media:'print'});
    checks.printVisibility=await page.evaluate(()=>[...document.querySelectorAll('.family,#sources')].every(e=>getComputedStyle(e).contentVisibility==='visible'));
    await page.emulateMedia({media:'screen'});
    await page.goto('file://'+path.join(roots[key],'full.html'),{waitUntil:'load'});
    checks.offline=await page.evaluate(()=>{const q=document.querySelector('#q');q.value='QFP';q.dispatchEvent(new Event('input',{bubbles:true}));return document.querySelector('#count').textContent==='29名称 / 29記録'});
    checks.errors=errors.splice(0);
  }
  assert.equal(result.medians.base.nodes,result.medians.trial.nodes);assert.equal(result.medians.base.records,result.medians.trial.records);
  for(const term of Object.keys(result.medians.base.search))assert.equal(result.medians.base.search[term].count,result.medians.trial.search[term].count);
  console.log('FULL_RENDER_RESULT '+JSON.stringify(result));
  if(process.env.BENCHMARK_OUT)fs.writeFileSync(process.env.BENCHMARK_OUT,JSON.stringify(result,null,2)+'\n');
  // Record compatibility failures without promoting the experiment to main.
  for(const c of Object.values(result.checks))assert.ok(c.offline&&c.printVisibility&&c.findProxy&&c.indexVisible&&Object.values(c.anchors).every(Boolean)&&Object.values(c.hashChanges).every(Boolean)&&!c.errors.length,JSON.stringify(c));
 }finally{if(browser)await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
