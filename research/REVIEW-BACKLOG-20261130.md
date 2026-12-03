# 外部レビュー指摘・追加調査台帳（2026-11-30）

基準コミット: a826f78475a223e3dcbd96dd3f8e4552ed2827ab。レビュー指摘18項目を転記し、既存記録・追加探索結果を記載する。指摘そのものは一次資料ではない。未確定の名称は実在・採用を断定しない。MDS/UCS独立章は引き続き対象外。

## 最優先
- [ ] R01 ASHBURTON、BELLAGIO2、NAXOSのNexus 7000との対応調査。ASHBURTONはNX-OS System Messages pp.70–71および6.2 release notesのport state CLIを確認、具体的PID未確定。NAXOSは既存6500 entry-0123と区別し、N7K F2のCommunity記載を確認。BELLAGIO2は旧NX-OS文書の検索結果に名称、MDSのarbiter記述もあるがN7Kでの役割は未確定。
- [ ] R02 CAFE2、EARL9、RAPTORの調査。CAFE2は部品写真・刻印報告09K4130と旧講演転載を手掛かりとする。EARL9/RAPTORは今回の検索で裏付け未確定。
- [ ] R03 Catalyst 6500ラインカード6機種のポートマッピング追加。画像には6機種のPIDがないため特定が必要。JANUS/NAXOS/PINNACLE既存記録を起点に公式構成図・CLIと照合。
- [ ] R04 DOPPLER-CR/CSの調査。派生名の存在・機種対応未確認。
- [ ] R05 MADMAXの3650/3850 StackWiseとの関連調査。entry-0016/0017/0031は3750-E/X世代。後継機の同一ASIC・設計継承は未確認。

## 優先度：高
- [ ] R06 BLACKWATER、ICEWATER、SELENEの調査。SELENEは7600 ES+のCSCtq07626にASIC表記。別資料のFPGA表記との関係は検証が必要。BLACKWATER/ICEWATERは未確定。
- [x] R07 RO、XMENのASR9000開発コード調査。BRKSPG-2904 (2013) slide 72でRO=Trident LC、XMEN=Typhoon LCを確認。NPUの別名ではなくLC識別。PDF原画像は容量制限で取得できず抽出表を確認。
- [ ] R08 SASQUATCH派生とMEシリーズの対応調査。entry-0004–0007、0012/0013、0028/0029から派生・PIDを照合。
- [ ] R09 YETI2と3750Xの対応調査。entry-0003の2960との対応と、3750Xの実機CPU表記・物理SKUを区別。
- [ ] R10 SUPER SOLANOとSSOの関係調査。未確認。
- [ ] R11 Catalyst 9500のCPU型番確認。C9500、9500 High Performance、9500Xを分ける。（2026-12-03追記：C9500公式DS `ref773` の `Intel 2.3-GHz x86 8-core` 表記を `entry-1053`/`1054` へ併記し、`2.4 GHz`（`ref11`）・`2.7 GHz`/`Xeon D-1564N`（`ref79`）との資料差を記録。非X系の個別Intel SKUは未確定のまま維持。）

## 優先度：中
- [x] R12 Sup720の帯域算出根拠追加。単方向/双方向、crossbar/fabric、バス、slot、実効packet rateを区別。
- [ ] R13 Skytrainのフレームサイズ別性能追加。entry-0260/0981の60Gbps、FIA・NPU・M2の対応を区別。
- [ ] R14 JANUS・PINNACLEの定量情報補足。entry-0122/0099を起点に各LCの配置・帯域を確認。
- [x] R15 uBR10012 PRE2の内部接続図追加。entry-2247の10000 ESR PRE2を根拠なく流用しない。
- [ ] R16 5x20U、5x20H、SBETH、MMAの調査。5x20H/UはuBR10012向けBPEであることを公式MC20X20V DSで確認。SBETH/MMAは未確認。
- [ ] R17 STARDUSTのIOSデバッグイメージとの関連調査。entry-1083の暗号認証名から物理ダイやデバッグイメージを同一視しない。
- [x] R18 旧Catalystの診断コマンド追記。対応機種・IOS/CatOS・出力・実行影響を確認。

## 初動調査で得られた資料
- Cisco Nexus 7000 System Messages pp.70–71 (ASHBURTON_USD、p.71原画像確認): https://www.cisco.com/c/dam/en/us/td/docs/switches/datacenter/sw/system_messages/reference/Cisco_Nexus_7000_Series_System_Messages.pdf
- Cisco NX-OS 6.2 release notes (ashburton port state CLI、検索抽出): https://www.cisco.com/c/en/us/td/docs/switches/datacenter/sw/6_x/nx-os/release/notes/62_nx-os_release_note.html
- Cisco Live BRKENS-2502 (2025), PDF p.4 原画像確認、ashburton ASIC名称のみ: https://www.ciscolive.com/c/dam/r/ciscolive/apjc/docs/2025/pdf/BRKENS-2502.pdf
- Cisco Community 2014 N7K F2 Clipper/Eureka/Naxos: https://community.cisco.com/t5/switching/nexus-7000-integrate-fex-identify-asic-id/m-p/2468210
- NX-OS 5.1 release notes (Naxos ASIC検索抽出、直接URLはSupportへ転送): https://www.cisco.com/c/en/us/td/docs/switches/datacenter/sw/5_x/nx-os/release/notes/51_nx-os_release_note.html
- Cisco 7600 ES+ known issues CSCtq07626 (SELENE): https://community.cisco.com/t5/networking-knowledge-base/known-issues-on-cisco-7600-router-es-line-cards/ta-p/3124569
- Cisco Live BRKSPG-2904 (2013) slide 72, RO/XMEN LC table (抽出、原画像取得不可): https://community.cisco.com/kxiwq67737/attachments/kxiwq67737/4441-docs-service-providers/5501/2/BRKSPG-2904-2904_cisco%20live%20session_v2-CL.pdf
- Cisco uBR-MC20X20V DS (5x20H/U BPE): https://www.cisco.com/c/ja_jp/products/collateral/interfaces-modules/ubr-mc20x20v-docsis-3-0-broadband-processing-engine/data_sheet_c78-570331.html
- CAFE2部品報告（二次情報、刻印原画像・製品対応は要確認）: https://goldrefiningforum.com/threads/cisco-sintered-beo-ceramic-bga-switch-processors.26733/

## 完了条件
各項目は出典・箇所、確認できる識別子の階層、製品/モジュール対応、留保を記録し、既存カタログまたは関係台帳へ反映する。確認できない場合は未確定と明示。新規出典と記録を検証・生成してから完了とする。単に検索結果が得られた段階ではチェックしない。

## R01 正式収録（2026-11-30）
- entry-2350 ASHBURTON：CSCur75014のポート状態・CBL、p.71原画像、2025年講演名を確認。講演者 Ashley Burton との名称の関係は不明。
- entry-2351 BELLAGIO2：OL-24426-01 p.2-73（PDF p.123）原画像でArbiter/MBISTを確認。MDS 116400はActive SupervisorのGrant arbiter。N7K個別SKU未確定。
- entry-2352 NAXOS：公式221187でFPGAとMTS SAP 536→181を確認。5.1のASIC表記は検索抽出、現URL転送。F2との関連はCommunity記載。6500 entry-0123との物理同一性未確定。
- R01は名称と機能の正式収録済み、N7K個別PID・物理刻印の調査は残るため未完チェックを維持する。

## R02/R04/R05/R11/R12 追加検証（2026-11-30）

### R02 CAFE2 / EARL9 / RAPTOR
- Cisco著作表記のある2004年 LAN ATTT講演転載「Cisco Switching Basics」slide 58相当の Supervisor比較表で Cafe2 が Switching-Engines の列に現れる。Sup1/Sup1A/PFCとの厳密な列対応は原画像未確認につき確定しない。https://www.scribd.com/presentation/174226897/Cisco-Switching-Basics
- 2018-03-10 の解体報告に Cafe2 09K4130 と記載。6500由来と報告されるが個別基板PID・刻印原画像・機能ブロックは未確認。https://goldrefiningforum.com/threads/cisco-sintered-beo-ceramic-bga-switch-processors.26733/
- EARL9/RAPTOR、DOPPLER-CR/CS (R04) は追加の完全一致検索でもCiscoの対象機種と関連付けられる根拠を確認できず。未確定を維持し、検索不発を不存在の根拠としない。

### R05 MADMAX / 3850
- Cisco Connect 2013 Catalyst 3850講演 slide 21–24、30。slide 22 (PDF p.22) 原画像確認：UADP内のStack Interface、40Gbps×6リング（東西各3）=240Gbps、spatial reuseを加味した480Gbps、256-byte単位のHW segmentation/reassembly。3750Xと類似のdestination strippingとされるが、3750系とのスタック互換性はない。旧MADMAXダイや内部IPの流用は裏付けなし。
- https://www.cisco.com/c/dam/global/cs_cz/assets/ciscoconnect/2013/pdf/T-NET2-KonvergencePevnaBezdratova_produkty-Radek_Boch.pdf
- 3650はUADPとStackWise-160、オプションのスタックモジュールを公式データシートで確認。MADMAX実装を断定しない。https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-3650-series-switches/data_sheet-c78-729449.html
- 収録候補: cat3k-detail/uadp。entry-0031の旧世代記述を保持し、機能継承と物理実装を別の主張にする。

### R11 Catalyst 9500 CPU
- Cisco Catalyst 9500 Series Architecture White Paper、X86 CPU complex節、Fig.16：C9500/C9500 High Performanceは4-core 2.4GHz Intel Xeon-D、C9500X-28C8Dは8-core 2.4GHz Intel Xeon-D NS。DRAMはそれぞれ16GB/32GB DDR4-2400。https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-9500-series-switches/nb-06-cat9500-architecture-cte-en.html
- 2022 Cisco webinar「Catalyst 9500X / Port Density」表（抽出テキスト確認）には9500X-28C8D/60L4Dが8C BDW-NS 2.7GHz、9500-48Y4Cが4C BDW-NS 2.4GHzとある。周波数表記差は保持。https://www.cisco.com/c/dam/global/uk_ua/assets/pdfs/cisco-catalyst9000-webinar.pdf
- Intelの個別製品型番・S-spec、周波数差の理由は未確認。SKUを推定で埋めない。収録候補: cat9k-core。

### R12 Sup720
- Cisco 2003年版 Catalyst 6500 Series Supervisor Engine 720 datasheet p.12「Switch Fabric Module Architecture」、原画像確認。18チャネル×(20Gbps ingress +20Gbps egress)=720Gbps（片方向合計360Gbps）。2チャネル搭載スロットは片方向40Gbps、双方向合算80Gbps。旧6513はslot 1–8各1ch、9–13各2ch。6503/6506/6509各2ch。CEF256/dCEF256 8–16Gbps、Classic 32Gbps共有バス、内部3倍速設計。冗長Supervisorは容量を加算しない。
- https://community.cisco.com/kxiwq67737/attachments/kxiwq67737/6016-discussions-lan-switching-routing/140909/1/67540-WS-SUP720_ds.pdf
- 公式現行データシートに最大400 Mpps IPv4/200 Mpps IPv6。https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-6500-series-switches/product_data_sheet09186a0080159856.html
- Mixed Media GE datasheetの転送・fabric接続比較表ではClassic 15 Mpps/system、中央CEF最大30 Mpps/system、dCEF720 DFC3搭載時最大48 Mpps/slot。https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-6500-series-switches/product_data_sheet0900aecd801459a7.html
- 収録候補: 6500章。Fabric容量と外部ポート帯域、packet rateは区別する。

上記は追加証拠の保存。カタログ・生成HTMLへの正式反映とビルド検証は未実施のためチェックボックスは未完のままとする。

## 正式カタログ反映・追加照合（2026-11-30）
- R05: entry-0031/0039にUADP Stack Interfaceと帯域・strippingを追記（ref618）。MADMAXの物理継承は未確定。
- R12: entry-0098にSup720帯域算出・スロット差を追記（ref619）。
- R11: entry-1045–1054/0063にCPU情報を追記。既存ref79のp.14原画像からC9500X両機種のXeon D-1564Nを確認。非Xの型番は未確定。
- R03/R14: entry-0121/0122に6748/6848のSFP版・銅線版の異なるポートグループ、6724/6824のグループ、6748-SFP実機ASIC数と接続を追記（ref620/621）。元レビュー指定6機種との厳密な対応は未確定。
- 既存ID・機種欄・索引分類は維持。R12は技術内容の収録済み、最終チェックはCI結果を確認後。その他は残る未確定項目を維持。

## R06/R07/R13 追加収録（2026-11-30）
- 前回コミット16d54feのCI成功確認（run 46377734450）。R12は完了に変更。
- R07: entry-2353 RO、entry-2354 XMENをLC世代識別コードとして独立収録。BRKSPG-2904 slide 72の比較表とslide 70–71の構成情報（抽出、原画像は容量上限で取得不可）。NPU名と区別。個別基板Revと名称展開は未確定。CI確認まで完了チェック保留。
- R06: entry-2355 SELENEを独立収録。CSCtq07626はASIC、15.x SY system message guideはFPGA、CSCtc33158は7600-ES+40G3CXL、76-ES+T-4TGのFPD実機ログはID3 v0.18。PDF原画像は転送で取得不可。物理チップ型番と表記差の理由、BLACKWATER/ICEWATERは未確定。
- R13: entry-0260 SkytrainにPunt Bridge統合を追記。公称60GbpsとTyphoon NPUの45Mppsを混同しない。FIA単体のフレーム長別性能は未確認。

## R08/R09/R10 追加照合（2026-11-30）
- 前回コミットeb6955fのCI成功（run 46379878959）を確認、R07完了。
- R08: entry-0007に8G-CR表記を追加。開発ロードマップ転載（ref627）は原画像未確認。ME3400E/2960のCLI資料（ref628/629）はDeviceType=000101BCだけでなく例示レジスタ値全体が同一。独立実測とは扱わない。MEシリーズの派生ASIC実装は未確定。
- R09: entry-0033/0003を相互補強。3750X-24P-S/12S-Sの実機IOSはPowerPC405と表示（ref630/631）。YETI-2物理型番と同一かは未確定。
- R10: entry-0118にVS-54原画像のSSO 4定義（ref632）と冗長化の同名機能との区別（ref633）を追加。SUPER SOLANO展開は未確認。
- R08/R09/R10は部分確認を維持。

## R15/R16 追加収録（2026-11-30）
- 前回588c8b7のCI成功（46380610878）確認。
- R15: entry-2356 ESR-PRE2を独立追加、entry-2247を補強、既存fig-router10000-pxfにuBR10012機能図を追加。ref634発注表p.10原画像で10000 ESR/uBR10012共通PIDを確認。PXF4基、RM7000、各種メモリ・帯域を収録。詳細物理配線未確定。CI後に完了判断。
- R16: entry-2357/2358に5x20U/H・MC20X20V BPEのPHY/MAC機能・ポート対応・H/U差を追加（ref635–637）。entry-2359 SBETHはuBR7200/C7200 NPE-G1の内蔵GE関連識別名として別章へ収録（ref638 p.18原画像、ref639 CSCed29514）。uBR10012への採用、独立ASICであること、MMAの対象機種は未確認。

## R17/R18 一巡目調査・収録（2026-11-30）
- 前回2f32e4bのCI成功（46382355322）確認。R15は公式仕様に基づく機能図の追加完了。物理配線は未確定。
- R17: NIST CAVP C1673 ref98の原ページを再確認。Implementation Name=UADP SEC、Version=1.0、Type=FIRMWARE、Operating Environment=Stardust 2.28.10。entry-0419/1083を修正。IOSデバッグイメージとの対応は未確認のため部分確認を維持。
- R18: 旧固定型Catalyst章にIOS/CatOS診断CLIの比較表を追加（ref640–647）。表示系と能動テストを区別し、TAC指示・運用影響を記載。main CI（`build.yml`）の継続的成功を確認し完了（2026-12-03）。
- R01–R18の一巡目調査を実施済み。未確定の物理部品・開発コード等は未完チェックを保持。次は未解決仮説の証拠レベル別整理とカタログの粒度・関係データの横断点検。
