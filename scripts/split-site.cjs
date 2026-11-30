// Generated split site from the canonical single-page HTML. Node.js >= 18; no packages.
function generate(full) {
 const plan=[
 ["index.html","Ciscoハードウェアアーキテクチャ技術リファレンス",null],
 ["about.html","この資料について・調査方法","reading"],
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
 const extra=[["silicon/earl.html","EARL・PFC・DFC",null],["silicon/qfp.html","QFP・CPP・PXF",null],["silicon/cloud-scale.html","Cloud Scale・LSE",null],["silicon/merchant.html","商用シリコン：XGS・DNX",null],["silicon/other.html","その他の主要転送シリコン",null]];
 for(const spec of extra){plan.push(spec);pieces[spec[0]]="";}
 const originalIds=ids(body);
 assert(owners.size===originalIds.length,"ID inventory mismatch");
 const hrefs=s=>[...s.matchAll(/<a\b[^>]*\bhref="([^"]*)"[^>]*>/g)].map(m=>m[1]);
 const fileMap={};
 const overviewData={"lan-switching/index.html":["LANスイッチの設計系列","ポート数・スタック・集中型／分散型転送という要求に応じて複数の設計が並行して発展した。固定型とシャーシ型を区別して読む。",[["初期固定型","共有メモリ・通知リング、続いてL2/L3転送とStackWise。","cat-fixed-early"],["HULC・NG3K","共通設計基盤とSTRIDER系、さらに3650/3850のUADP採用。直接のダイ継承とは区別する。","hulc"],["集中型シャーシ","4000/4500のK系列とSupervisorによる集中検索・転送。","4500"],["EARL・PFC・DFC","5000/5500の共有バスから6500/7600のファブリック・分散転送へ。","cat5000"],["統合アクセス／コア","9000のUADP系列と一部のSilicon One採用機。","cat9k-access"]]],"data-center/index.html":["データセンタースイッチの設計系列","低遅延、ポート密度、バッファ、ファブリック拡張性を軸に比較する。Nexusのブランド名は単一のASIC系列を意味しない。",[["リモートポート","FEXは親スイッチに転送判断を依存。","nexus-fex"],["固定型","Nexus 3000の商用ASICと5000/6000の独自ASICを区別。","nexus-fixed"],["モジュラー型","7000/7700のM/F系列とクロスバー。","nexus67"],["Cloud Scale・商用ASIC","9000は初期混成型、Cloud Scale、商用ASIC採用機が併存。","nexus9-legacy"],["新世代","Silicon One採用Nexusと既存Cloud Scaleを比較。","nexus-silicon-one"]]],"enterprise-wan/index.html":["企業向けWANルータの設計系列","ルーティングに加え、暗号・QoS・音声などを処理する。制御CPU、転送エンジン、サービス用アクセラレータの分担が比較軸になる。",[["旧世代","7200の中央CPU型、7500のVIP分散型を比較。","router7200"],["支店ルータ","ISR G1/G2のCPU・I/O設計、ISR 4000の転送分離、8200/8300のx86。","isr-g1"],["集約・WANエッジ","ASR 1000のQFP、Catalyst 8500のQFP系と8500LのCPU型。","asr"]]],"service-provider/index.html":["通信事業者向けルータの設計系列","サービスエッジ、キャリアEthernetアクセス、大容量コア／エッジでは要求が異なる。検索・キュー・セルファブリックの実装を役割別に読む。",[["サービスエッジ","10000のPXFによるプログラマブル転送。","router10000"],["キャリアアクセス","ME・ASR 900/920のH-QoSや外部メモリ。","whales"],["分散コア","GSRのEngine世代、CRSのSPPとBenesファブリック。","gsr12000"],["大容量サービスエッジ","ASR 9000のNPU・ラインカードとファブリック。","asr9k"],["商用ASIC","NCS 5500/5700のStrataDNXとファブリック。","ncs55"],["共通シリコン","Cisco 8000のSilicon One、固定型RoCとモジュラー構成。","cisco8000"]]],"security/index.html":["セキュリティ処理の分担","通常のIP転送だけでなく、フローの状態管理・検査・暗号処理をどの部品が担当するかが重要になる。",[["シャーシ内サービス","FWSMのNPと制御処理。","fwsm"],["専用アプライアンス","ASA / FirepowerのCPU・NPU・補助デバイス。","asa"],["現行Secure Firewall","SoC型とCPU＋FPGA型、暗号アクセラレータの分担。","secure-fw-modern"]]],"wireless/index.html":["無線LANの処理分担","AP側の無線MAC・PHYと、コントローラ側の制御・データ処理を分ける。独立RF監視と暗号は通常のパケット転送とは別の処理経路を持つ場合がある。",[["APと制御装置","AireOSからIOS XEへ。WLCの処理方式を比較。","wlc"],["APハードウェア","Aironetの無線SoC、暗号、RF回路。","aironet"],["RF監視","Cognio由来のCleanAirと独立解析系。","rf"],["Split MAC・クラウド管理","Airespaceの設計思想とMerakiのハードウェアを区別。","meraki"]]],"history/index.html":["技術を読む順序","まず転送処理の機能ブロックを理解し、次に技術年表で製品分野の並行した展開を確認する。最後に組織史や共用技術を照合する。",[["構成概念","検索、バッファ、キュー、複製、ファブリックの機能。","design-concepts"],["技術年表","公表年と実装世代を区別して比較。","hardware-timeline"],["横断比較","転送処理の位置とアーキテクチャの差。","architecture-comparison"],["組織史","買収、開発組織、製品系譜。","development-lineage"],["共用技術","名称・機能・物理部品の一致を区別。","silicon-cross-family"]]],"lan-switching/classic.html":["固定型LANスイッチの発展","共有メモリと通知リング、L2/L3転送ASIC、スタック、統合アクセスASICという設計上の節目を、機種別の証拠と区別して読む。",[["初期固定型","サテライト・共有メモリ・通知リング。","cat-fixed-early"],["3750 / 2960","CPUとSASQUATCH等の転送ASIC。","3750"],["HULC","プラットフォーム、製品コード、ASICコードを分類。","hulc"],["Catalyst 3K","STRIDER系とNG3KのUADP採用、スタック。","cat3k-detail"]]],"lan-switching/4500.html":["集中型転送の世代比較","Supervisor上の転送エンジンとラインカード側のポート集約が中心。K系列、Stub ASIC、内部帯域、NetFlow等の統合を区別する。",[["転送エンジン","PPE / FFEの役割を図で確認。","fig-37"],["Supervisorの機能差","Sup7とSup8の機能統合。","fig-60"],["ラインカード","Stub ASICによる集約と転送経路。","fig-62"],["識別・根拠","世代別の記録と資料矛盾。","4500"]]],"lan-switching/6500.html":["共有バスからファブリック・分散転送へ","EARL・PFC・DFCは検索・転送の実装を理解する手掛かりであり、Supervisor、ラインカード、ファブリックの機能を区別する。",[["初期EARL","5000/5500の共有バス。","cat5000"],["世代比較","EARLの世代と機能分担。","fig-46"],["Supervisor","Sup720の主要ASIC、Sup2T/6Tの機能。","fig-38"],["ラインカード","ポート集約とファブリックの接続。","fig-47"]]],"lan-switching/9000.html":["製品ごとの転送アーキテクチャ","固定型アクセス、モジュラー型アクセス、固定型／モジュラー型コアを区別する。UADPとSilicon Oneの対応はSKU単位で確認する。",[["9200 / 9200CX","UADP miniとポート割当。","cat9k-access"],["9300 / 9300X","複数コア・ASIC、StackWise。","cat9k-stack"],["9400","集中型SupervisorとStub ASIC。","cat9k-modular"],["9500 / 9600","UADPまたはSilicon One、機種別の実装。","cat9k-core"],["共通技術","UADP世代・内部パイプラインとDOPPLER識別。","uadp"]]],"data-center/fixed.html":["固定型の設計分岐","ポート密度・低遅延・深いバッファなどの要求に対し、商用ASICと独自ASICを使い分ける。",[["Nexus 5000 / 6000","UPCとクロスバーの分離。","nexus-fixed"],["Nexus 3000","Trident / Tomahawkと基板。","nexus3k-xgs"],["3400 / 3500 / 3600","低遅延Monticello、暗号、深いバッファ。","nexus3k-deep"]]],"data-center/7000.html":["M系列とF系列","モジュラー型スイッチのラインカード上の検索・転送・複製と、シャーシのファブリックを分ける。M系の分離型実装とF系の統合型を比較する。",[["M/F世代","ラインカードとファブリックの対応。","nexus67"],["M系転送処理","分離型ASICの役割。","fig-nexus-103"],["F系統合SoC","F2eとF3の検索資源。","fig-nexus-104"],["シャーシ","7000/7700のクロスバー構造。","fig-nexus-105"]]],"data-center/9000.html":["Nexus 9000のアーキテクチャ分岐","同じシリーズに初期混成ASIC、Cloud Scale、商用ASIC、Silicon Oneが存在する。固定型とモジュラー型の違いも別軸で捉える。",[["初期混成型","NFE・ALE・ASE。","nexus9-legacy"],["Cloud Scale","スライスと物理ASIC、LSE。","nexus"],["9500モジュラー","LCとFMの検索・ファブリック分担。","nexus95-lc"],["商用ASIC","Classic/S/R/R2の差。","nexus95-merchant"],["集中型とHBM","9400・9300-H。","nexus94-h"],["Silicon One","新系列とCloud Scaleの区別。","nexus-silicon-one"]]],"enterprise-wan/legacy.html":["中央CPUと分散転送","中央CPUによる転送とラインカード側で検索を行う設計を比較する。後年のNPUとは同じ物理設計ではない。",[["7000 / 7500","RSP、VIP、CyBus。","router7500"],["7200 / 7304","NPEのCPU転送とNSEのPXF。","router7200"]]],"enterprise-wan/isr.html":["支店ルータの処理モデル","CPU・I/O集約・音声処理・暗号・転送コアの位置を比較し、ソフトウェアの論理エンジンと物理ASICを区別する。",[["G1","CPU中心の転送。","isr-g1"],["G2","MGFとI/O、サービス処理。","isr-g2"],["4000","制御／転送の物理・論理分離。","isr-dp"],["8200 / 8300","x86データプレーン。","isr-c8k"],["音声","DSP・PVDM・TDM。","isr-voice"]]],"enterprise-wan/asr1000.html":["QFPを中心とした集中転送","RPによる制御、SIPによるインターフェース処理、ESP上のQFPによるパケット処理という役割を整理する。統合型SKUや8500Lでは実装が異なる。",[["ASR 1000","QFP・ESP・SIP・RPの構成。","fig-asr-65"],["統合","QFPと補助シリコンの統合。","fig-asr-66"],["世代差","ESPの物理QFP数とメモリ。","fig-asr-68"],["Catalyst 8500","QFP 3.0と複数ASIC、8500Lとの差。","8500"]]],"service-provider/asr9000.html":["分散型NPUとシャーシファブリック","転送判断をラインカードに配置し、ファブリックを通して他カードへ送る設計。NPU世代、FIA、クロスバー、管理系を分けて理解する。",[["転送パス","NPU世代ごとの転送構成。","fig-12"],["ファブリック","RSP型とRP＋SFC型。","fig-55"],["ラインカード","NPU・リソース・サービスモジュール。","asr9k-lc"],["管理系","FPGA・FPD・管理リンク。","asr9k-fpd"],["CPUとPHY","制御CPUと外部MACsec PHY。","asr9k-cpu"]]],"silicon/index.html":["転送シリコンの比較軸","公開アーキテクチャ、内部コード、物理ダイ、機能ブロックを分離する。各系列の解説から製品別の採用実装・根拠に進む。",[["初期LAN","EARL/PFC/DFC、K系列、固定型ASIC。","6500"],["統合アクセス","UADPとDOPPLER。","uadp"],["サービス処理","QFPとCPUデータプレーン。","asr"],["データセンター","Cloud Scaleと商用ASIC。","nexus"],["SPルータ","SPP、EZchip/Cisco NPU、商用ASIC。","asr9k"],["共通アーキテクチャ","Silicon Oneとデバイスごとの動作モード。","silicon-one"]]],"silicon/earl.html":["EARL・PFC・DFC","EARLの世代とPFC/DFCという製品実装上の名称を区別する。5000/5500と6500/7600は同じ名称系列を共有するが、同じ物理ダイとは限らない。",[["初期EARL","共有バスと検索結果の配布。","cat5000"],["EARL世代","世代別機能・転送ASIC。","fig-46"],["PFC・DFC","集中／分散検索とラインカード。","6500"],["他製品との関係","Nexus 7000・ASR 9000の共用識別子の根拠。","silicon-cross-family"]]],"silicon/qfp.html":["QFP・CPP・PXF","プログラマブルなサービス転送の設計を比較する。QFP、先行するPXF、WLCでのCPP／Software CPPは、名称や処理モデルが関連しても物理実装は機種ごとに異なる。",[["PXF","10000 PREとToaster。","router10000"],["QFP","ASR 1000のデータパス。","asr"],["QFP 3.0","Catalyst 8500、複数ASICの構成。","8500"],["無線コントローラ","ハードウェアQFP／Software CPP。","wlc"]]],"silicon/cloud-scale.html":["Cloud Scale・LSE","Nexus 9000のCloud Scaleを理解するにはスライス、検索資源、バッファ、ファブリックを分ける。LSEという機能系列と個別ASICコードは同じ階層ではない。",[["転送構造","Cloud Scaleのスライス内パケット処理。","fig-nexus-84"],["ASICコード","SUGARBOWL等、物理実装とLSE。","nexus"],["検索資源","診断名とACL等の資源。","nexus9-diag"],["HBM","H系列のメモリ構成。","nexus94-h"],["モジュラー","9500のLCとFM。","nexus95-lc"]]],"silicon/merchant.html":["商用シリコン：XGS・DNX","商用ASICをCisco独自設計と対比する。XGSとDNXは用途・バッファ・ファブリック設計が異なる系列で、製品名だけから採用ASICを断定しない。",[["固定型XGS","Nexus 3000のTrident / Tomahawk。","nexus3k-xgs"],["深いバッファ","Nexus 3400/3600等のJericho+実装。","nexus3k-deep"],["Nexus 9500","Classic/S/R/R2の違い。","nexus95-merchant"],["SP向け","NCS 5500/5700のStrataDNX・FE3600・Ramon。","ncs55"]]],"silicon/other.html":["その他の主要転送シリコン","既存の製品別資料から、専用シリコン系列の設計差を比較するための入口。物理ダイの継承は確定した関係に限る。",[["K系列","Catalyst 4000/4500の集中型転送。","4500"],["固定型LAN","SASQUATCH・STRIDERとHULCの名称階層。","hulc"],["Nexus M/F","分離型ASICと統合型SoC。","nexus7k-silicon"],["SPP","CRSのSPP・Flow Array。","crs"],["SP向けNPU","ASR 9000のEZchip系とCisco NPU。","asr9k"],["キャリアアクセス","NILE・CYLON・ARAD。","uea"]]]};
 const guides={"lan-switching/index.html":["LANスイッチの設計系列",[["固定型アクセス（製品展開）",[["2900/3500XL","cat-fixed-early"],["3550/3750","3750"],["HULC・STRIDER","hulc"],["3650/3850","cat3k-detail"],["9200/9300","cat9k-access"]]],["集中型シャーシ（設計比較）",[["4000/4500 K系列","4500"],["9400 UADP・Stub","cat9k-modular"]]],["EARL系（製品展開）",[["5000/5500","cat5000"],["6500/7600 PFC・DFC","6500"]]],["コア向け（採用技術の比較）",[["9500/9600 UADP","cat9k-core"],["9500X/9600X Silicon One","silicon-one"]]]],[["転送判断の位置","4500/9400ではSupervisorで転送判断を行う。6500/7600ではPFCによる集中転送とDFCによる分散転送を区別する。","6500"],["内部接続","固定型のStackWise、シャーシ型の内部リンクとファブリックは異なる方式である。","cat9k-stub-path"]]],"data-center/index.html":["Nexusの設計分岐",[["固定型の設計比較",[["5000/6000 UPC・UCF","nexus-fixed"],["3000 XGS","nexus3k-xgs"],["低遅延・深いバッファ","nexus3k-deep"]]],["モジュラー型の比較",[["7000/7700 M・F","nexus67"],["9500 LC・FM","nexus95-lc"],["9400 集中型","nexus94-h"]]],["9000の採用技術（並列）",[["NFE・ALE・ASE","nexus9-legacy"],["Cloud Scale","nexus"],["商用ASIC","nexus95-merchant"],["Silicon One","nexus-silicon-one"]]]],[["検索とファブリック","ラインカードとファブリックモジュールの処理を分けて比較する。","fig-nexus-85"],["バッファ","低遅延向けと外部メモリを用いる設計では、バッファの構成が異なる。","nexus3k-deep"]]],"enterprise-wan/index.html":["企業WANの転送エンジン",[["旧世代の比較",[["7200/7304 NPE・NSE","router7200"],["7500 RSP・VIP","router7500"]]],["支店ルータ（製品展開）",[["ISR G1","isr-g1"],["ISR G2","isr-g2"],["ISR 4000","isr-dp"],["8200/8300 x86","isr-c8k"]]],["WAN集約（製品展開）",[["ASR 1000 QFP","asr"],["8500・8500L","8500"]]]],[["制御と転送","ISR 4400の物理分離と4200/4300の共有SoCを比較する。","isr-dp"],["サービス処理","ASR 1000ではQFPと補助処理用のシリコンを区別する。8500LのCPUベースの処理も分けて扱う。","8500"]]],"service-provider/index.html":["通信事業者向けの設計比較",[["サービスエッジ",[["10000 PXF","router10000"],["ASR 9000 NPU","asr9k"]]],["アクセス",[["ME NILE","whales"],["ASR 900/920 CYLON・ARAD","uea"]]],["大容量コア・エッジ（並列）",[["GSR Engine","gsr12000"],["CRS SPP","crs"],["NCS DNX","ncs55"],["Cisco 8000 Silicon One","cisco8000"]]]],[["セルファブリック","GSR Engine 2ではFIM/FIAがセル化・転送を担い、TBM側で再構成する。","fig-gsr-engine2"],["キューとメモリ","宛先別キュー、外部メモリの容量、ファブリックの帯域を分けて比較する。","architecture-comparison"]]],"security/index.html":["セキュリティ処理の実装",[["製品形態の比較",[["FWSM NP・制御処理","fwsm"],["ASA / Firepower","asa"],["Secure Firewall SoC・FPGA","secure-fw-modern"]]],["暗号・オフロード",[["適格フローの処理","asa"],["FPGA・暗号エンジン","secure-fw-modern"],["MACsec・暗号認証","crypto"]]]],[["フロー処理","NICにオフロードできるフローとCPUで処理するフローを区別する。","asa"],["暗号","認証上の実装名は独立した物理チップを示すとは限らない。","crypto"]]],"wireless/index.html":["無線LANの処理系",[["コントローラ（製品展開）",[["AireOS WLC","wlc"],["IOS XE WLC","wlc"]]],["APのハードウェア",[["Aironet 無線SoC","aironet"],["CleanAir RF解析","rf"],["Catalyst無線AP","rf"]]],["別の制御・管理方式（比較）",[["Airespace Split MAC","fig-33"],["Meraki MR","meraki"]]]],[["APとWLC","無線MAC・PHYとコントローラのデータ・制御処理を分けて考える。","wlc"],["RF監視","独立RF解析系と通常の無線転送経路を区別する。","fig-31"]]],"silicon/earl.html":["検索・転送とカードの関係",[["製品展開",[["5000/5500 EARL","cat5000"],["6500 Sup720","fig-38"],["Sup2T","fig-49"],["Sup6T","fig-50"]]]],[["共有バス","5000/5500ではEARLの検索結果を共有バス上で配布する。","fig-cat5000-bus"],["集中・分散転送","PFCは転送判断を担い、DFCはラインカード側で分散転送判断を行う。MSFCは制御プレーンのルーティングを担う。","6500"],["名称の一致","NexusやASR 9000との共通識別名は物理ダイの同一性を証明しない。","silicon-cross-family"]]],"silicon/qfp.html":["サービス転送を実装する方式",[["実装の比較",[["PXF・Toaster","router10000"],["QFP・ESP","asr"],["QFP 3.0","8500"],["WLC CPP","wlc"]]]],[["PXF","PREでプログラマブル転送を行う。世代によってASIC数やメモリ構成が異なる。","router10000"],["QFP","ASR 1000のモジュラー構成ではESP、SIP、RPの役割が分かれている。統合型では配置が異なる。","fig-asr-65"],["複数ASIC","仮想的な単一NPUの外部動作だけでは、共有メモリやコヒーレンシ方式を特定できない。","8500"]]],"silicon/cloud-scale.html":["スライスと物理ASIC",[["実装の比較",[["初期NFE/ALE/ASE","nexus9-legacy"],["Cloud Scale","nexus"],["H系列・HBM","nexus94-h"],["Silicon One採用機","nexus-silicon-one"]]]],[["パケット処理","Cloud Scaleのスライス内での検索・バッファ処理を構成図で確認する。","fig-nexus-84"],["物理実装","LSEという名称だけでは物理ASIC数や型番を確定できない。","nexus"],["モジュラー型","9500のラインカードとファブリックモジュールの処理を分ける。","nexus95-lc"]]],"silicon/merchant.html":["商用ASICの採用例",[["固定型と深いバッファ（比較）",[["Trident / Tomahawk","nexus3k-xgs"],["Jericho+","nexus3k-deep"],["9500 R/R2","nexus95-merchant"],["NCS 5500/5700 DNX","ncs55"]]]],[["XGS","Nexus 3000の商用ASICと基板の識別名を分ける。","nexus3k-xgs"],["DNX","NCS 5500/5700では転送ASICとセルファブリックの構成を比較する。","ncs55"],["製品名とASIC","同じ製品系列でも採用チップが異なる。R2の型番推定は確定情報と分けて扱う。","nexus95-merchant"]]]};
 const guide=path=>{const g=guides[path];if(!g)return "";const [heading,lanes,notes]=g;return '<section class="panel designguide"><h2>'+esc(heading)+'</h2><div class="designlanes" role="group" aria-label="設計系列の比較図">'+lanes.map(([label,nodes])=>'<div class="designlane"><h3>'+esc(label)+'</h3><div class="designnodes">'+nodes.map(([name,id])=>'<a href="#'+esc(id)+'">'+esc(name)+'</a>').join("")+'</div></div>').join("")+'</div><p class="sub">並びは製品の展開または設計上の比較を示す。物理ダイの直接継承を示す図ではない。</p><h3>処理方式と実装の比較</h3><dl class="designnotes">'+notes.map(([label,desc,id])=>'<dt>'+esc(label)+'</dt><dd>'+esc(desc)+' <a href="#'+esc(id)+'">詳細</a></dd>').join("")+'</dl></section>';};
 const overview=path=>{const data=overviewData[path];if(!data)return "";const [title,intro,rows]=data;return '<section class="panel overview"><h2>'+esc(title)+'</h2><p>'+esc(intro)+'</p><div class="overviewgrid">'+rows.map(([label,desc,id])=>'<div class="overviewitem"><h3><a href="#'+esc(id)+'">'+esc(label)+'</a></h3><p>'+esc(desc)+'</p></div>').join("")+'</div><p class="sub">各項目から詳細章や構成図を参照できる。製品や設計の比較であり、物理ダイの継承を示すものではない。</p></section>';};

 const groups=[["製品",["lan-switching","data-center","enterprise-wan","service-provider","security","wireless"]],["技術・索引",["history","silicon","reference"]]];
 const navPaths=["index.html","lan-switching/index.html","data-center/index.html","enterprise-wan/index.html","service-provider/index.html","security/index.html","wireless/index.html","history/index.html","silicon/index.html","reference/codenames.html","about.html"];
 const labels=["ホーム","LANスイッチ","データセンター","企業WAN","通信事業者","セキュリティ","無線LAN","技術史","シリコン","横断検索","資料について"];
 const nav=path=>'<nav aria-label="サイト全体">'+navPaths.map((p,i)=>'<a href="'+relative(path,p)+'"'+(p===path?' aria-current="page"':'')+'>'+labels[i]+'</a>').join("")+'</nav>';
 const link=(path,p,label)=>'<a href="'+relative(path,p)+'">'+esc(label)+'</a>';
 const search=path=>'<form class="sitesearch" action="'+relative(path,"reference/codenames.html")+'" method="get"><label>全記録検索<input name="q" type="search" placeholder="ASIC名・開発コード・機種・キーワード"></label><button type="submit">検索</button></form>';
 const portal=path=>'<section class="panel"><h2>読み方・入口</h2><p>転送の仕組みから理解するなら '+link(path,"history/index.html","技術史・転送アーキテクチャ")+'、製品の構成を調べるなら用途別のページ、ASICや開発コードを調べるなら共通技術・横断検索へ。名称の分類基準・根拠の扱いは '+link(path,"about.html","この資料について")+' を参照してください。</p></section><section class="panel"><h2>製品・技術から探す</h2><p>ブランド名ではなく製品用途とハードウェア構成で分類しています。Catalystのルータは企業WAN、無線APは無線LANの章に収録します。</p><div class="portalgrid">'+groups.flatMap(([group,dirs])=>dirs.map(dir=>{const pp=plan.filter(x=>x[0].startsWith(dir+"/"));const first=pp[0];return '<div class="portalcard"><h3>'+link(path,first[0],dir==="reference"?"横断索引・出典":first[1])+'</h3>'+pp.filter(x=>x!==first||dir==="reference").map(x=>link(path,x[0],x[1])).join("")+'</div>'})).join("")+'</div><p>'+link(path,"full.html","全章一括版（オフライン閲覧用）")+'</p></section>';
 const extraCSS='\n.sitenav{margin:0 0 18px}.sitenav [aria-current=page]{background:#173b56;color:white}.sitesearch{display:flex;align-items:end;gap:8px;margin:12px 0 20px}.sitesearch label{flex:1;font-size:13px}.sitesearch input{display:block}.portalgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(245px,1fr));gap:12px}.portalcard{border:1px solid #dbe2e9;border-radius:9px;padding:14px}.portalcard h3{margin:0 0 8px}.portalcard>a{display:block;font-size:14px;margin:5px 0}.pager{margin:18px 0;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap}.pagecontents{margin-bottom:20px}header a{color:white}@media print{.sitenav,.sitesearch,.pager{display:none}}\n';
 fileMap["assets/style.css"]=css+extraCSS+'\n.designlanes{display:grid;gap:10px;margin:16px 0}.designlane{border:1px solid #dbe2e9;border-radius:8px;padding:12px;background:#f8fafc}.designlane h3{margin:0 0 10px;font-size:14px}.designnodes{display:flex;gap:8px;flex-wrap:wrap}.designnodes a{display:block;flex:1 1 110px;padding:9px 10px;background:#e8f2f8;border:1px solid #b5cad9;border-radius:6px;text-align:center;font-size:13px;font-weight:650;text-decoration:none}.designnotes dt{font-weight:650;margin-top:12px}.designnotes dd{margin:3px 0 10px}.designguide{break-inside:auto}\n'+'\n.overviewgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px}.overviewitem{border:1px solid #dbe2e9;border-left:4px solid #698ca7;border-radius:7px;padding:12px}.overviewitem h3{margin:0 0 5px}.overviewitem p{font-size:14px;margin:0}.overview{margin-bottom:22px}.detailcatalog>summary{padding:10px;background:#edf2f7;border-radius:6px}.detailcatalog{margin:12px 0}.breadcrumb{font-size:13px;color:#52667a;margin:0 0 14px}.family h5{font-size:20px}.family h6{font-size:16px}@media print{.detailcatalog{display:block}.overviewgrid{display:block}}\n';
 const hrefRe=/(<a\b[^>]*\bhref=")#([^"]+)(")/g;
 let cross=0;
 for(const [i,[path,title]] of plan.entries()){
   let raw=pieces[path];
   // Keep all original evidence and IDs; move a representative existing figure ahead of the main catalog.
   raw=raw.replace(/<section\b[^>]*class="[^"]*family[^"]*"[^>]*>[\s\S]*?<\/section>/g,block=>{const table=block.indexOf('<div class="tablewrap"><table class="catalog">');if(table<0)return block;const figures=[...block.matchAll(/<figure\b[^>]*>[\s\S]*?<\/figure>/g)];const f=figures.find(m=>m.index>table);if(f){block=block.slice(0,f.index)+block.slice(f.index+f[0].length);block=block.slice(0,table)+f[0]+block.slice(table);}const catalog=block.match(/<div class="tablewrap"><table class="catalog">[\s\S]*?<\/table><\/div>/);if(!catalog)return block;block=block.replace(catalog[0],"");return block.replace(/<\/section>$/,'<details class="detailcatalog"><summary>識別名・部品・根拠の詳細一覧</summary>'+catalog[0]+'</details></section>');});
   if(path==="history/index.html"){const d=raw.match(/<div class="panel" id="design-concepts">[\s\S]*?<\/div>(?=<div class="chapter" id="history-core">)/);if(d){raw=raw.replace(d[0],"");raw=raw.replace(/<section class="panel" id="hardware-timeline">/,d[0]+'<section class="panel" id="hardware-timeline">')}}
   if(path==="about.html")raw=raw.replace(/<nav class="partlinks">[\s\S]*?<\/nav>/,"");
   if(path==="service-provider/gsr.html")raw=raw.replace(/(<h4[^>]*>)GSR・CRS・NCS・Cisco 8000(<\/h4>)/,"$1関連するSPコア製品$2");
   let content=(overview(path)+guide(path)+raw).replace(hrefRe,(m,a,id,b)=>{assert(owners.has(id),"unresolved anchor "+id);const dest=owners.get(id);if(dest===path)return m;cross++;return a+relative(path,dest)+"#"+id+b});
   // Existing print controls target entire old chapters; on split pages print this page.
   content=content.replace(/<button\b[^>]*\bdata-print="[^"]+"[^>]*>[\s\S]*?<\/button>/g,'<button class="printchapter" onclick="window.print()">ページを印刷</button>');
   const local=plan.filter(x=>x[0].split("/")[0]===path.split("/")[0]&&x[0]!==path);
   const related=path==="products.html"?'<section class="panel"><h2>製品分野を選ぶ</h2><nav>'+navPaths.slice(1,7).map(p=>link(path,p,plan.find(x=>x[0]===p)[1])).join("")+'</nav></section>':local.length?'<div class="panel pagecontents"><h3>関連ページ</h3><nav>'+local.map(x=>link(path,x[0],x[1])).join("")+'</nav></div>':"";
   const sequence=plan.filter(x=>!extra.includes(x));sequence.splice(sequence.findIndex(x=>x[0]==="silicon/crypto.html"),0,...extra);const k=sequence.findIndex(x=>x[0]===path);const pager='<nav class="pager" aria-label="前後のページ">'+(k>0?link(path,sequence[k-1][0],"前： "+sequence[k-1][1]):"")+(k+1<sequence.length?link(path,sequence[k+1][0],"次： "+sequence[k+1][1]):"")+'</nav>';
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
   const header=path==="index.html"?full.match(/<header>[\s\S]*?<\/header>/)[0].replace(/<h1>[\s\S]*?<\/h1>/,"<h1>Cisco ハードウェアアーキテクチャ<br/>技術リファレンス</h1>"):'<header><div><div class="kicker">CISCO SILICON / HARDWARE REFERENCE</div><h1>'+esc(title)+'</h1><p>Cisco製品のASIC・CPU・内部開発コード・基板・転送アーキテクチャの非公式技術リファレンス</p></div></header>';
   js+='<script>function revealTarget(){let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}const el=document.getElementById(id);if(!el)return;let changed=false;for(let p=el.parentElement;p;p=p.parentElement)if(p.tagName==="DETAILS"&&!p.open){p.open=true;changed=true}if(changed)requestAnimationFrame(()=>el.scrollIntoView())}revealTarget();addEventListener("hashchange",revealTarget);let printClosed=[];addEventListener("beforeprint",()=>{printClosed=[...document.querySelectorAll(".detailcatalog:not([open])")];for(const d of printClosed)d.open=true});addEventListener("afterprint",()=>{for(const d of printClosed)d.open=false;printClosed=[]});</script>';
   const parent=path.includes("/")&&!path.endsWith("/index.html")?path.split("/")[0]+"/index.html":null;
   const breadcrumb=path==="index.html"?"":'<p class="breadcrumb">'+link(path,"index.html","ホーム")+(parent&&plan.some(x=>x[0]===parent)?' / '+link(path,parent,plan.find(x=>x[0]===parent)[1]):"")+' / '+esc(title)+'</p>';
   const site='<!DOCTYPE html>\n<html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+' | Cisco Hardware &amp; Silicon Architecture</title><meta name="description" content="'+esc(title+'：Cisco製品のASIC・CPU・転送アーキテクチャ、構成図、開発コード名と出典資料。')+'"><link rel="stylesheet" href="'+relative(path,"assets/style.css")+'"></head><body>'+header+'<main><div class="sitenav">'+nav(path)+'</div>'+breadcrumb+search(path)+(path==="index.html"?portal(path):"")+content+(path==="index.html"?"":related)+pager+'<footer>'+footer.replace("Cisco ASIC・CPU 技術リファレンス","Cisco Hardware &amp; Silicon Architecture Reference").replace("オフライン閲覧可（出典リンクを除く）","非公式技術資料")+' ／ '+link(path,"full.html","全章一括版")+'</footer></main>'+js+'</body></html>\n';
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
