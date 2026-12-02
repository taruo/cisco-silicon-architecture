// Optional deployed-site smoke test and Chromium print-output check.
// NODE_PATH=... CHROME_PATH=... node scripts/verify-public-print.cjs docs /tmp/v02
const {chromium}=require('playwright-core');
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),http=require('node:http'),cp=require('node:child_process');
const root=path.resolve(process.argv[2]||'docs'),out=path.resolve(process.argv[3]||'/tmp/v02');
fs.mkdirSync(out,{recursive:true});
const base='https://taruo.github.io/cisco-silicon-architecture/';
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const server=http.createServer((req,res)=>{const file=path.resolve(root,'.'+new URL(req.url,'http://localhost').pathname);if(!file.startsWith(root+path.sep)){res.writeHead(403).end();return}let bytes;try{bytes=fs.readFileSync(file)}catch{res.writeHead(404).end();return}res.writeHead(200,{'Content-Type':file.endsWith('.css')?'text/css':file.endsWith('.js')?'text/javascript':'text/html; charset=utf-8'});res.end(bytes)});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
 try{
  browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined,headless:true,args:['--no-sandbox']});
  const local='http://127.0.0.1:'+server.address().port+'/';
  const result={browser:browser.version(),base,checkedAt:new Date().toISOString(),http:[],publicNavigation:[],print:[]};
  const urls=[...fs.readFileSync(path.join(root,'sitemap.xml'),'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(x=>x[1]);
  const api=await browser.newContext({ignoreHTTPSErrors:false});
  for(const url of [...new Set([...urls,base+'full.html',base+'assets/style.css',base+'assets/legacy-anchors.js'])]){
    const name=url.slice(base.length);let row={name};try{const res=await api.request.get(url,{timeout:15000});const buf=await res.body();row={...row,status:res.status(),bytes:buf.length,sameAsMain:hash(buf)===hash(fs.readFileSync(path.join(root,name))),sha256:hash(buf)}}catch(e){row.error=String(e.message).slice(0,400)}result.http.push(row);
  }
  await api.close();
  const ctx=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const [name,id,expected] of [['index.html','fig-cat9k-120','silicon/uadp.html'],['index.html','ref732','reference/sources.html'],['full.html','ref732','full.html'],['reference/sources.html','ref732','reference/sources.html']]){
    const row={name,id,expected};try{await page.goto(base+name+'#'+id,{waitUntil:'load',timeout:30000});await page.waitForFunction(({id,expected})=>{const e=document.getElementById(id),b=e?.getBoundingClientRect();return location.pathname.endsWith('/'+expected)&&b&&b.bottom>0&&b.top<innerHeight&&b.height>0},{id,expected},{timeout:12000});row.ok=true;row.url=page.url()}catch(e){row.ok=false;row.error=String(e.message).slice(0,400);row.url=page.url()}result.publicNavigation.push(row);
  }
  try{await page.goto(base+'reference/codenames.html?q=DOPPLER',{waitUntil:'load',timeout:30000});const count=await page.locator('#count').textContent({timeout:5000});await page.locator('.indexentry:not([hidden]) .indexrecord:not([hidden]) a.recordlink').first().click({timeout:10000});await page.waitForFunction(()=>{const e=document.getElementById(decodeURIComponent(location.hash.slice(1))),b=e?.getBoundingClientRect();return b&&b.bottom>0&&b.top<innerHeight&&(!e.closest('details')||e.closest('details').open)},{},{timeout:12000});result.publicSearch={count,url:page.url(),ok:count==='105名称 / 106記録'}}catch(e){result.publicSearch={ok:false,error:String(e.message).slice(0,400)}}
  result.publicPageErrors=errors.splice(0);
  // Print representative split chapters, opening collapsed catalogs just as beforeprint does.
  // Save PDF and first-page raster previews to an artifact; text checks are not visual review.
  await page.setViewportSize({width:1280,height:900});
  for(const [name,needle] of [['silicon/uadp.html','DOPPLER'],['enterprise-wan/asr1000.html','QFP'],['reference/sources.html','ref732']]){
    const row={name};try{
      const file=path.join(out,name.replaceAll('/','-')+'.pdf');
      await page.goto(local+name,{waitUntil:'load',timeout:30000});
      const detail=await page.locator('.detailcatalog').count();
      row.catalogs=detail;row.closedBefore=await page.locator('.detailcatalog:not([open])').count();
      await page.pdf({path:file,format:'A4',printBackground:true,margin:{top:'10mm',bottom:'10mm',left:'10mm',right:'10mm'}});
      const info=cp.execFileSync('pdfinfo',[file],{encoding:'utf8'});
      const txt=cp.execFileSync('pdftotext',['-layout',file,'-'],{encoding:'utf8',maxBuffer:20*1024*1024});
      row.pages=Number(info.match(/^Pages:\s+(\d+)/m)?.[1]);row.bytes=fs.statSync(file).size;row.extractedChars=txt.length;row.containsMarker=needle==='ref732'?txt.includes('Meraki MR'):txt.includes(needle);
      row.closedAfter=await page.locator('.detailcatalog:not([open])').count();row.ok=row.pages>0&&row.containsMarker&&row.closedBefore===row.closedAfter;
      cp.execFileSync('pdftoppm',['-f','1','-l','1','-r','100','-png',file,file.replace(/\.pdf$/,'')]);
    }catch(e){row.ok=false;row.error=String(e.message).slice(0,400)}result.print.push(row)
  }
  result.localPageErrors=errors;
  fs.writeFileSync(path.join(out,'PUBLIC-PRINT-20261202.json'),JSON.stringify(result,null,2)+'\n');
  console.log('PUBLIC_PRINT_RESULT '+JSON.stringify(result));
 }finally{if(browser)await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
