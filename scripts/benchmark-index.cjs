// Optional browser benchmark; requires playwright-core and a local Chrome executable.
// Usage: NODE_PATH=/path/to/node_modules CHROME_PATH=/usr/bin/google-chrome node scripts/benchmark-index.cjs [docs]
const {chromium}=require('playwright-core');
const fs=require('node:fs');
const path=require('node:path');
const http=require('node:http');
const assert=require('node:assert/strict');
const root=path.resolve(process.argv[2]||'docs');
const server=http.createServer((req,res)=>{
  const file=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);
  if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return}
  const type=file.endsWith('.css')?'text/css':file.endsWith('.js')?'text/javascript':'text/html';
  let bytes;try{bytes=fs.readFileSync(file)}catch{res.writeHead(404).end();return}
  res.writeHead(200,{'Content-Type':type+'; charset=utf-8','Cache-Control':'no-store'});res.end(bytes);
});
const targets=['reference/codenames.html','reference/components.html','reference/diagrams.html','reference/sources.html','full.html'];
const median=xs=>[...xs].sort((a,b)=>a-b)[Math.floor(xs.length/2)];
const round=x=>Math.round(x*100)/100;
(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const url='http://127.0.0.1:'+server.address().port+'/';
  let browser;
  try{
    browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,headless:true,args:['--no-sandbox']});
    const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
    const page=await context.newPage();
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    const cdp=await context.newCDPSession(page);await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
    const result={browser:browser.version(),viewport:'390x844',cpuThrottle:4,repetitions:5,pages:{}};
    for(const target of targets){
      const samples=[];
      for(let i=0;i<5;i++){
        await page.goto(url+target,{waitUntil:'load'});
        await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
        samples.push(await page.evaluate(()=>{
          const n=performance.getEntriesByType('navigation')[0];
          return {dcl:n.domContentLoadedEventEnd,load:n.loadEventEnd,nodes:document.querySelectorAll('*').length,records:document.querySelectorAll('.indexrecord').length,groups:document.querySelectorAll('.indexentry').length,relations:document.querySelectorAll('[data-relkey]').length,deployments:document.querySelectorAll('[data-depkey]').length,figures:document.querySelectorAll('#figures .figureindex a').length,sources:document.querySelectorAll('#sources ol.notes>li').length,svg:document.querySelectorAll('svg').length};
        }));
      }
      const stats={...samples[0],dcl:round(median(samples.map(x=>x.dcl))),load:round(median(samples.map(x=>x.load))),bytes:fs.statSync(path.join(root,target)).size};
      if(target.endsWith('codenames.html')||target==='full.html'){
        stats.search=await page.evaluate(async()=>{
          const q=document.querySelector('#q'), count=document.querySelector('#count');
          const entries=[...document.querySelectorAll('.indexentry')];
          const terms=['DOPPLER','SACRAMENTO','QFP','Nexus 9000','__NO_MATCH__',''];
          const out=[];
          const frame=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
          for(let i=0;i<5;i++)for(const term of terms){
            const expected=entries.map(d=>[...d.querySelectorAll('.indexrecord')].filter(r=>term.toLowerCase().trim().split(/\s+/).filter(Boolean).every(t=>r.dataset.key.toLowerCase().includes(t))).length);
            q.value=term;const start=performance.now();q.dispatchEvent(new Event('input',{bubbles:true}));const sync=performance.now()-start;await frame();const total=performance.now()-start;
            const actual=entries.map(d=>d.hidden?0:[...d.querySelectorAll('.indexrecord')].filter(r=>!r.hidden).length);
            if(JSON.stringify(expected)!==JSON.stringify(actual))throw Error('Search mismatch '+term);
            out.push({term,sync,total,count:count.textContent});
          }return out;
        });
        const check=await page.evaluate(async()=>{
          const q=document.querySelector('#q'), e=document.querySelector('#evidence'),g=document.querySelector('#groupfilter'),t=document.querySelector('#typefilter'),c=document.querySelector('#caveat');
          const rows=[...document.querySelectorAll('.indexrecord')];
          q.value=''; e.value='official';g.value='campus';t.value='silicon';c.checked=true;c.dispatchEvent(new Event('change',{bubbles:true}));
          const expected=rows.filter(r=>r.dataset.source==='official'&&r.dataset.group==='campus'&&r.dataset.category==='silicon'&&r.dataset.note==='1').length;
          const actual=rows.filter(r=>!r.hidden&&!r.closest('.indexentry').hidden).length;
          document.querySelector('#clear').click();
          return {expected,actual,reset:rows.every(r=>!r.hidden&&!r.closest('.indexentry').hidden)};
        });assert.equal(check.expected,check.actual);assert.equal(check.reset,true);
        stats.search=Object.fromEntries(['DOPPLER','SACRAMENTO','QFP','Nexus 9000','__NO_MATCH__',''].map(term=>{const xs=stats.search.filter(x=>x.term===term);return [term||'(clear)',{sync_ms:round(median(xs.map(x=>x.sync))),two_frames_ms:round(median(xs.map(x=>x.total))),count:xs[0].count}]}));
      }
      if(target.endsWith('components.html')||target==='full.html'){
        stats.componentSearch=await page.evaluate(async()=>{
          const out={};
          for(const [selector,attr,term] of [['#rel-q','relkey','Q200'],['#dep-q','depkey','C9800']]){
            const q=document.querySelector(selector),rows=[...document.querySelectorAll('[data-'+attr+']')],times=[],totals=[];
            const expected=rows.filter(r=>r.dataset[attr].toLowerCase().includes(term.toLowerCase())).length;
            for(let i=0;i<5;i++){
              q.value='';q.dispatchEvent(new Event('input',{bubbles:true}));
              await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
              q.value=term;const start=performance.now();q.dispatchEvent(new Event('input',{bubbles:true}));times.push(performance.now()-start);
              await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));totals.push(performance.now()-start);
              if(rows.filter(r=>!r.hidden).length!==expected)throw Error('component mismatch '+selector);
            }
            out[selector]={sync:times,total:totals,expected};
          }return out;
        });
        for(const val of Object.values(stats.componentSearch)){val.sync_ms=round(median(val.sync));val.two_frames_ms=round(median(val.total));delete val.sync;delete val.total}
      }
      result.pages[target]=stats;
    }
    await page.goto(url+'reference/codenames.html?q=DOPPLER',{waitUntil:'load'});
    assert.equal(await page.locator('#q').inputValue(),'DOPPLER');
    assert.equal(await page.evaluate(()=>[...document.querySelectorAll('.indexentry')].every(d=>d.hidden||d.open)),true);
    assert.equal(errors.length,0,errors.join('; '));
    console.log('BENCHMARK_RESULT '+JSON.stringify(result));
    if(process.env.BENCHMARK_OUT)fs.writeFileSync(process.env.BENCHMARK_OUT,JSON.stringify(result,null,2)+'\n');
  }finally{if(browser)await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
