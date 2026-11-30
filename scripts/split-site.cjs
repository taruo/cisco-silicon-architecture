// Generated split site from the canonical single-page HTML. Node.js >= 18; no packages.
function generate(full) {
 const plan=[
 ["index.html","Ciscoハードウェア技術リファレンス",null],
 ["history/index.html","技術史・転送アーキテクチャ","part-history"],
 ["products.html","製品別ハードウェアアーキテクチャ","part-products"],
 ["lan-switching/index.html","キャンパス／LANスイッチ","campus"],
 ["lan-switching/classic.html","初期固定型・Catalyst 2000 / 3000・HULC","cat-legacy"],
 ["lan-switching/4500.html","Catalyst 4000 / 4500","cat4500"],
 ["lan-switching/5000.html","Catalyst 5000 / 5500","cat5000-series"],
 ["lan-switching/6500.html","Catalyst 6500 / 7600","cat6500"],
 ["lan-switching/9000.html","Catalyst 9000 スイッチ","cat9000"],
 ["data-center/index.html","データセンタースイッチ","datacenter"],
 ["data-center/fex.html","Nexus 2000 FEX","dc-fex"],
 ["data-center/fixed.html","Nexus 3000 / 5000 / 5600 / 6000","dc-fixed"],
 ["data-center/7000.html","Nexus 7000 / 7700","dc7k"],
 ["data-center/9000.html","Nexus 9000 / 9800","dc9k"],
 ["enterprise-wan/index.html","企業向けWANルータ","enterprise"],
 ["enterprise-wan/legacy.html","Cisco 7000 / 7500 / 7200 / 7304","ent-legacy"],
 ["enterprise-wan/isr.html","ISR G1 / G2 / 4000・Catalyst 8200 / 8300","ent-isr"],
 ["enterprise-wan/asr1000.html","ASR 1000・Catalyst 8500","ent-asr"],
 ["service-provider/index.html","通信事業者向けルータ","carrier"],
 ["service-provider/10000.html","Cisco 10000 / uBR10012","sp-pxf"],
 ["service-provider/gsr.html","Cisco 12000 / GSR","sp-core"],
 ["service-provider/crs.html","Cisco CRS","crs"],
 ["service-provider/ncs.html","NCS 5500 / 5700","ncs55"],
 ["service-provider/cisco8000.html","Cisco 8000","cisco8000"],
 ["service-provider/access.html","ME / ASR 900 / 920","sp-access"],
 ["service-provider/asr9000.html","ASR 9000","sp-asr9k"],
 ["security/index.html","セキュリティ製品：FWSM / ASA / Firepower","security"],
 ["wireless/index.html","無線LAN：WLC / Aironet / Meraki","wireless"],
 ["silicon/index.html","共通シリコン技術","part-technology"],
 ["silicon/silicon-one.html","Silicon One","tech-silicon-one"],
 ["silicon/uadp.html","UADP・DOPPLER","tech-uadp"],
 ["silicon/crypto.html","暗号・MACsec","tech-crypto"],
 ["reference/components.html","機種・内部部品の関係台帳","part-index"],
 ["reference/codenames.html","開発コード名・型番の横断検索","index-panel"],
 ["reference/coverage.html","収録範囲と根拠分類","part-sources"],
 ["reference/diagrams.html","構成図・比較グラフ索引","figures"],
 ["reference/sources.html","参照資料","sources"]
 ];
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
 const relative=(from,to)=>{const a=from.split("/").slice(0,-1),b=to.split("/");while(a.length&&a[0]===b[0]){a.shift();b.shift()}return "../".repeat(a.length)+b.join("/")};
 const main=full.match(/<main>([\s\S]*?)<footer>([\s\S]*?)<\/footer><\/main>/);
 assert(main,"main/footer structure changed");
 const body=main[1], footer=main[2], css=full.match(/<style>([\s\S]*?)<\/style>/)[1];
 const scripts=[...full.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
 assert(scripts.length===2,"unexpected legacy scripts");
 // Retain the original markup by slicing only at known block boundaries.
 // Reopen enclosing wrappers without IDs, and close them at the page boundary.
 const boundaries=new Map(plan.filter(x=>x[2]).map(x=>[x[2],x]));
 const cuts=[{offset:0,stack:[],spec:plan[0]}],stack=[];
 const block=/<\/?(?:div|section|article)\b[^>]*>/g;
 for(const m of body.matchAll(block)){
   const tag=m[0],name=tag.match(/^<\/?(\w+)/)[1];
   if(tag.startsWith("</")){assert(stack.length&&stack.at(-1).name===name,"unbalanced "+tag+" at "+m.index);stack.pop();continue}
   const id=tag.match(/\bid="([^"]+)"/)?.[1];
   if(boundaries.has(id))cuts.push({offset:m.index,stack:stack.slice(),spec:boundaries.get(id)});
   stack.push({name,tag});
 }
 assert(stack.length===0,"unclosed blocks");
 assert(cuts.length===plan.length&&cuts.every((c,i)=>c.spec===plan[i]),"page mapping missing or out of order");
 cuts.push({offset:body.length,stack:[]});
 const pieces={}; const owners=new Map();
 const ids=s=>[...s.matchAll(/<[A-Za-z][^<>]*\sid="([^"]+)"[^<>]*>/g)].map(m=>m[1]);
 for(let i=0;i<plan.length;i++){
   const a=cuts[i],b=cuts[i+1],path=a.spec[0],raw=body.slice(a.offset,b.offset);
   for(const id of ids(raw)){assert(!owners.has(id),"duplicate ID "+id);owners.set(id,path)}
   pieces[path]=a.stack.map(x=>x.tag.replace(/\s+id="[^"]+"/,"")).join("")+raw+b.stack.slice().reverse().map(x=>"</"+x.name+">").join("");
 }
 const originalIds=ids(body);
 assert(owners.size===originalIds.length,"ID inventory mismatch");
 const hrefs=s=>[...s.matchAll(/<a\b[^>]*\bhref="([^"]*)"[^>]*>/g)].map(m=>m[1]);
 const fileMap={};
 const groups=[["製品",["lan-switching","data-center","enterprise-wan","service-provider","security","wireless"]],["技術・索引",["history","silicon","reference"]]];
 const navPaths=["index.html","lan-switching/index.html","data-center/index.html","enterprise-wan/index.html","service-provider/index.html","security/index.html","wireless/index.html","history/index.html","silicon/index.html","reference/codenames.html"];
 const labels=["ホーム","LANスイッチ","データセンター","企業WAN","通信事業者","セキュリティ","無線LAN","技術史","シリコン","横断検索"];
 const nav=path=>'<nav aria-label="サイト全体">'+navPaths.map((p,i)=>'<a href="'+relative(path,p)+'"'+(p===path?' aria-current="page"':'')+'>'+labels[i]+'</a>').join("")+'</nav>';
 const link=(path,p,label)=>'<a href="'+relative(path,p)+'">'+esc(label)+'</a>';
 const search=path=>'<form class="sitesearch" action="'+relative(path,"reference/codenames.html")+'" method="get"><label>全記録検索<input name="q" type="search" placeholder="ASIC名・開発コード・機種・キーワード"></label><button type="submit">検索</button></form>';
 const portal=path=>'<section class="panel"><h2>製品・技術から探す</h2><p>ブランド名ではなく製品用途とハードウェア構成で分類しています。Catalystのルータは企業WAN、無線APは無線LANの章に収録します。</p><div class="portalgrid">'+groups.flatMap(([group,dirs])=>dirs.map(dir=>{const pp=plan.filter(x=>x[0].startsWith(dir+"/"));const first=pp[0];return '<div class="portalcard"><h3>'+link(path,first[0],dir==="reference"?"横断索引・出典":first[1])+'</h3>'+pp.filter(x=>x!==first||dir==="reference").map(x=>link(path,x[0],x[1])).join("")+'</div>'})).join("")+'</div><p>'+link(path,"full.html","全章一括版（オフライン閲覧用）")+'</p></section>';
 const extraCSS='\n.sitenav{margin:0 0 18px}.sitenav [aria-current=page]{background:#173b56;color:white}.sitesearch{display:flex;align-items:end;gap:8px;margin:12px 0 20px}.sitesearch label{flex:1;font-size:13px}.sitesearch input{display:block}.portalgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(245px,1fr));gap:12px}.portalcard{border:1px solid #dbe2e9;border-radius:9px;padding:14px}.portalcard h3{margin:0 0 8px}.portalcard>a{display:block;font-size:14px;margin:5px 0}.pager{margin:18px 0;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}.pagecontents{margin-bottom:20px}header a{color:white}@media print{.sitenav,.sitesearch,.pager{display:none}}\n';
 fileMap["assets/style.css"]=css+extraCSS;
 const hrefRe=/(<a\b[^>]*\bhref=")#([^"]+)(")/g;
 let cross=0;
 for(const [i,[path,title]] of plan.entries()){
   let content=pieces[path].replace(hrefRe,(m,a,id,b)=>{assert(owners.has(id),"unresolved anchor "+id);const dest=owners.get(id);if(dest===path)return m;cross++;return a+relative(path,dest)+"#"+id+b});
   // Existing print controls target entire old chapters; on split pages print this page.
   content=content.replace(/<button\b[^>]*\bdata-print="[^"]+"[^>]*>[\s\S]*?<\/button>/g,'<button class="printchapter" onclick="window.print()">ページを印刷</button>');
   const local=plan.filter(x=>x[0].split("/")[0]===path.split("/")[0]&&x[0]!==path);
   const related=local.length?'<div class="panel pagecontents"><h3>関連ページ</h3><nav>'+local.map(x=>link(path,x[0],x[1])).join("")+'</nav></div>':"";
   const pager='<nav class="pager" aria-label="前後のページ">'+(i?link(path,plan[i-1][0],"前： "+plan[i-1][1]):"")+(i+1<plan.length?link(path,plan[i+1][0],"次： "+plan[i+1][1]):"")+'</nav>';
   let js="";
   if(path==="reference/codenames.html"){
     const old=scripts[0].split("let printTarget=null;")[0];
     assert(old!==scripts[0],"search script changed");
     js='<script>'+old+'const initial=new URLSearchParams(location.search).get("q");if(initial){q.value=initial;filter();for(const entry of entries)entry.open=!entry.hidden;}})();</script>';
   }
   if(path==="reference/components.html")js+='<script>'+scripts[1]+'</script>';
   if(path==="index.html"){
     const redirects=Object.fromEntries([...owners].filter(([id,p])=>p!==path).map(([id,p])=>[id,p]));
     fileMap["assets/legacy-anchors.js"]='const legacyAnchors='+JSON.stringify(redirects)+';function redirectLegacy(){let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}if(Object.hasOwn(legacyAnchors,id))location.replace(legacyAnchors[id]+location.hash)}redirectLegacy();addEventListener("hashchange",redirectLegacy);\n';
     js+='<script src="assets/legacy-anchors.js"></script>';
   }
   const header=path==="index.html"?full.match(/<header>[\s\S]*?<\/header>/)[0]:'<header><div><div class="kicker">CISCO SILICON / HARDWARE REFERENCE</div><h1>'+esc(title)+'</h1><p>Cisco製品のASIC・CPU・内部開発コード・基板・転送アーキテクチャの非公式技術リファレンス</p></div></header>';
   const site='<!DOCTYPE html>\n<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+' | Cisco Silicon Architecture</title><meta name="description" content="'+esc(title+'：Cisco製品のASIC・CPU・転送アーキテクチャ、構成図、開発コード名と出典資料。')+'"><link rel="stylesheet" href="'+relative(path,"assets/style.css")+'"></head><body>'+header+'<main><div class="sitenav">'+nav(path)+'</div>'+search(path)+(path==="index.html"?portal(path):related)+content+pager+'<footer>'+footer+' ／ '+link(path,"full.html","全章一括版")+'</footer></main>'+js+'</body></html>\n';
   fileMap[path]=site;
 }
 // Every old ID exists exactly once across canonical split pages; all local anchors resolve.
 const seen=new Map();
 for(const [path,html] of Object.entries(fileMap).filter(([p])=>p.endsWith(".html"))){
   for(const id of ids(html)){assert(!seen.has(id),"duplicate split ID "+id);seen.set(id,path)}
   for(const h of hrefs(html)){
     if(/^https?:\/\//.test(h))continue;
     const [p,frag]=h.split("#"),parts=path.split("/").slice(0,-1);
     let dest=path;
     if(p){for(const k of p.split("/")){if(k==="..")parts.pop();else if(k!==".")parts.push(k)}dest=parts.join("/")}
     assert(dest==="full.html"||Object.hasOwn(fileMap,dest),"missing page "+path+" -> "+h);
     if(frag)assert(owners.get(frag)===dest,"broken link "+path+" -> "+h);
   }
 }
 assert(seen.size===owners.size&&[...owners].every(([k,v])=>seen.get(k)===v),"split ID ownership changed");
 const count=(s,re)=>[...s.matchAll(re)].length;
 const rendered=Object.entries(fileMap).filter(([p])=>p.endsWith(".html")).map(([,s])=>s).join("");
 for(const [label,re] of [["records",/<tr\b[^>]*data-evidence=/g],["figures",/<figure\b/g],["sources",/<li\b[^>]*id="ref\d+"/g]]){
   assert(count(full,re)===count(rendered,re),label+" inventory mismatch");
 }
 fileMap["sitemap.xml"]='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+plan.map(([p])=>'<url><loc>https://taruo.github.io/cisco-silicon-architecture/'+p+'</loc></url>').join("\n")+'\n</urlset>\n';
 return {files:fileMap,stats:{pages:plan.length,ids:seen.size,crossLinks:cross,records:count(full,/<tr\b[^>]*data-evidence=/g),figures:count(full,/<figure\b/g),sources:count(full,/<li\b[^>]*id="ref\d+"/g),largest:Object.entries(fileMap).map(([p,s])=>[p,s.length]).sort((a,b)=>b[1]-a[1]).slice(0,5)}};
}
const fs=require("node:fs"),path=require("node:path");
const root=path.resolve(__dirname,"..","docs");
const full=fs.readFileSync(path.join(root,"full.html"),"utf8");
const {files,stats}=generate(full);
const check=process.argv.includes("--check");
for(const [name,body] of Object.entries(files)){const dest=path.join(root,name);if(check){if(!fs.existsSync(dest)||fs.readFileSync(dest,"utf8")!==body)throw Error("Stale split output: "+name)}else{fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,body,"utf8")}}
console.log(JSON.stringify(stats));
