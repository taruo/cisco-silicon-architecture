# 作業台帳（進捗の正本）

更新日: 2026-12-03 JST  
初期棚卸し基準: [91d3b77](https://github.com/taruo/cisco-silicon-architecture/commit/91d3b7792a2f92233663cf9d68f60b08016cb72e)

## 次回着手

**自動調査第27回（2026-12-03 JST）: `E11` 未確認出典10件の実アクセス・本文照合（`ref144` Cat6500 Sup32 DS 2015-03-13、`ref146` RSP720-10GE SA 2014-03-26、`ref152` Cat6500 IOS 15.2(1)SY RN 2019-10-29、`ref154` Cat6500/6000 Sup判別 2006-02-17、`ref155` Cat2K/3K Common Criteria ST v1.0 2016-03-11、`ref162` Cat3750-X/3560-X DS 2020-02-11、`ref163` Cat3750 DS 2014-06-17、`ref165` Cat3850 DS 2019-02-19、`ref166` Cat3850 16.5.1a CG 2017-05-29 の9件を `accessible`、`ref164` Cat3650 DS 2018-05-18 を 301リダイレクト経由200のため `redirected` 化し、全10件 `verified_at: 2026-12-03`・日付/locator補完）、`entry-0033` `PowerPC 405`（`ref155` p.13 Table 5 `PowerPC_405 (dual core)` vs p.15 Section 1.6.2 `PowerPC405 at 250 MHz` のST内表記差を反映、`pending`維持）、`T19` / `entry-0419` `STARDUST`（`ref98` CAVP #32405 `UADP SEC` v1.0 FIRMWARE・`C1673`・Operating Env `Stardust 2.28.10` の全アルゴリズム能力を反映、`pending`維持）、`entry-0624` `CN6635 → 4431 / CN6645 → 4451`（`ref244` FIPS #2393 Table 8・Section 7.4.1 で `OCTEON II CN6600 Series Die (CN6635 and CN6645)` と `Marvell 88E1340` が4431/4451-X共通表一括記載である一次資料境界を反映、`pending`維持）を実施。新規調査として `Cisco Catalyst IE3200 Rugged Series（IE-3200-8T2S-E / IE-3200-8P2S-E）`（`ref823` 2026-11-10、固定10ポート・240W PoE+・2GB DRAM/1.5GB User Flash・8K/16K MAC・MACsec-128、`entry-2583`）および `Cisco Catalyst IE3100 Rugged Series（IE-3100 / IE-3105）`（`ref824` 2026-11-20、全11モデル・6/10/12/20ポート・4PPoE 120W/240W対応・6〜20Gbps・2GB DRAM/1.5GB User Flash、`entry-2584`）を追加し、新規課題 `T52`・`T53` を登録。1,604記録（official 1,356 / other 210 / pending 38）・824出典（accessible 631 / not_checked 173 / restricted 8 / redirected 7 / unavailable 5）・143図・95関係。DOPPLER A/B/C/FとT12 HOLDは維持。**

**自動調査第26回（2026-12-03 JST）: `E11` 未確認出典7件の実アクセス・本文照合（`ref284` N9800データシート 2026-06-02、`ref299` Nexus 3400-S Innovium Shell 2019-12-23、`ref354` IE9300/ESS9300 IOS XE 17.15.x RN 2026-08-05、`ref361` Catalyst 8300 FAQ 2026-06-23、`ref363` SM-X L2 Switching Moduleデータシート 2024-07-18、`ref481` IOS XE 26.1.x WLC RN 2026-11-23 の6件を `accessible`・`verified_at: 2026-12-03` 化し、`ref479` CW9800L 26.1.1 OSS開示PDFは HTTP 404 のため `unavailable` 化）、`pending` 解消2件（`ref363`/`ref361` 直接照合により `entry-1139` `SM-X-16G4M2X`・`entry-1140` `SM-X-40G8M2X` の `UADP 2.0 Mini` 準拠・Catalyst 8300 `C-SM-*` との境界を反映し `official` 化、`pending` 40→38）、`T16`（`ref284` で `N9K-C9804`/`N9K-C9808`・`FM-B`/`SUP-B` 必須条件・`hybrid HBM` 記載を `entry-0762` へ反映し `PARTIAL` 化）、`T45`（`ref354` で `IE9300`/`ESS9300` 統合RN・`IE-9310`/`IE-9320` スタッキング差を `entry-2576` へ補強）、`T02`（`ref481` で `CW9800L/M/H1/H2` 対象・`CW9800L` ISSU制限を `entry-2161` へ反映）を実施。新規調査として `Cisco Catalyst IE3500 Rugged Series（IE-3500 / IE-3505 / IEM-3500）`（`ref821` 2026-11-20、基本6機種11ポート・`IEM-3500` 拡張8種最大27ポート・TSN 802.1Qbu/802.3br・5.1GB User Flash・MACsec-256・IOS XE 26.1.1+、`entry-2581`）および `Cisco Embedded Services 3300 Series（ESS3300）`（`ref822` 2024-11-16、SFF 4"×4" メイン基板16W＋拡張基板8W・最大26ポート・4GB DDR4/4GB eMMC・1G限定MACsec-128、`entry-2582`）を追加し、新規課題 `T50`・`T51` を登録。1,602記録・822出典（accessible 620 / not_checked 183 / restricted 8 / redirected 6 / unavailable 5）・143図・95関係。DOPPLER A/B/C/FとT12 HOLDは維持。**

**自動調査第25回（2026-12-03 JST）: `E11` 未確認出典のうちNIST系8件の実アクセス・本文照合（`ref189` CRYPEN IPsec HMAC #2588、`ref244` ISR4431/4451 FIPS #2393 `140sp2393.pdf`、`ref258` ISR G2 FIPS #2145 `140sp2145.pdf`、`ref352` UDAP 1.0 AES #2879、`ref353` UADP MSC AES #4769、`ref356` Marvell Alaska C X7121M C0 A1929、`ref357` X7121P/M C0 A5651 の7件を `accessible`・`verified_at: 2026-12-03` 化し、`ref202` NVD CVE-2018-0155 は Cloudflare 403 `__cf_bm` のため `restricted` 化）、`T19`（`ref352/353/356/357` 証明書詳細および `ref244/258` FIPS詳細を `entry-1081/1082/0064/0623/0625/0609/0610/0611` へ反映）、`T45`（`ref816` 全14p直接確認で p.12 `ESS9300` 併記を `entry-2576` へ補強、`IE9300` 設置ガイド/冗長ガイドの404を確認）、`T46`（`IE-3400` での `IEM-3300` 互換・PoE制限と `IE-3400H` との構成差を `entry-2577` へ反映し `PARTIAL` 化）、`T09`（`data/relations.json` に `relation-0094` `IE9300→UADP`・`relation-0095` `IE3300→IEM-3300` を追加）を実施。新規調査として `Cisco Catalyst IE3300 Rugged Series（IE-3300 / IEM-3300）`（`ref819` 2026-11-17・`ref816` p.7、10ポート基本＋`IEM-3300` 8種拡張最大26ポート・PoE最大480W・4GB DRAM/1.5GB Flash・ラインレート転送、`entry-2579`）および `Cisco Catalyst IE3400 Heavy Duty Series（IE-3400H）`（`ref820` 2026-09-23・`ref816` p.10、IP67 M12 8/16/24ポート・4GB DRAM/1.5GB Flash・MACsec-256・PRP port 1/1-1/4限定・HSR-PRP Dual Redbox・`PWR-IE160W-67-DC=`、`entry-2580`）を追加し、新規課題 `T48`・`T49` を登録。1,600記録・820出典（accessible 612 / not_checked 190 / restricted 8 / redirected 6 / unavailable 4）・143図・95関係。DOPPLER A/B/C/FとT12 HOLDは維持。**

**自動調査第24回（2026-12-03 JST）: `E11` 未確認出典10件の実アクセス・本文照合（`ref91/96/97/99/103/104` NIST CAVP静的詳細ページ GET=200 で `AES #1427` `GANITA`/`CCM #11` `AMAC`/`AES #3885` `MSC MACsec`/`A9014` `Silicon One A100/K100/K150`/`AES #4367` `88F6920`/`AES #4114` `88W8964C` を確認、`ref133/135/136/140` Cisco公式ASR 900/920/9000資料を確認し全10件を `accessible`・`verified_at: 2026-12-03` 化）、`T19`（`ref91/96/97/99/103/104` の証明書詳細を `entry-0413/0417/0421/0422/0433/0434` へ反映）、`T39`/`T43`（`N9K-C93400LD-H1` 個別データシート現行移転先 `nb-06-nexus-93400ld-h1-switch-ds-cte-en.html` 2026-07-23更新を特定・照合し `ref814` 追加、`entry-2505`/`entry-2568` へ反映）、`T04`（`BRKARC-2003` `ref815` p.28 で `RSP440` Intel x86 4コア 2.27 GHz・6/12GB RAM を確認し `entry-0357` 補強・`pending` 維持）、`T45`（`Cisco IoT Ethernet Switching Portfolio Brochure` `ref816` p.9 で `IE9300` の UADP ASIC 採用明記を確認し `entry-2576` 補強）を実施。新規調査として `Cisco Catalyst IE3400 Rugged Series（IE-3400 / IEM-3400）`（`ref817` 2026-11-10・`ref816`、10ポート基本＋拡張最大26ポート・PoE+最大480W・4GB DRAM/1.5GB Flash・MACsec-128・`IEM-3300`装着時SGT/SGACL制限、`entry-2577`）および `Cisco Wireless 9171 Series（CW9171I）`（`ref818` 2026-04-06、Wi-Fi 7 Dual-radio Tri-band 2×2:2・最大6.0 Gbps PHY・2.5G mGig・30W PoE+・BLE 5.3/6、`entry-2578`）を追加し、新規課題 `T46`・`T47` を登録。1,598記録・818出典（accessible 603 / not_checked 198 / restricted 7 / redirected 6 / unavailable 4）・143図・93関係。DOPPLER A/B/C/FとT12 HOLDは維持。**

**自動調査第23回（2026-12-03 JST）: `E11` 未確認出典10件の実アクセス・本文照合（`ref90/92/93/94/95` NIST CAVP詳細ページ GET=200/HEAD=404 で `Alkindi`/`Radian`/`Cat4K ASIC`/`Garuda`/`Rumi` 証明書詳細を確認、`ref109` CleanAir設計ガイド Doc ID 112139、`ref113` TecClub WLAN PDF、`ref121` Cat3560 15.0(1)SE トラブルシュート、`ref17` SlideShare で `accessible`、`ref67` SEC EDGAR HTTP 403 で `unavailable`、`verified_at: 2026-12-03`）、`T24`（NIST CAVP 静的詳細HTMLのGET=200取得手段確立で `DONE` 化）、`T19`（`ref93` AES 2057 Version 2.1 HARDWARE / `ref92` AES 1589 Operating Env=N/A 等を `entry-0414/0415/0488/0138` へ反映し `PARTIAL` 化）、`T43`（`ref811` 再照合で `C9350` 全16モデルの個別スイッチング帯域・スタック込帯域・転送レートを `entry-2574` へ反映し `PARTIAL` 化）、`IE9300`（`ref812` 2026-11-10更新データシートで `entry-1112` を補強）を実施。新規調査として `Cisco Wireless 9179F Access Point（CW9179F）`（`ref813` 2026-04-06、Wi-Fi 7 Quad最大24Gbps/Tri最大18Gbps PHY・指向性アンテナ・屋内/屋外変換・Dual 10G・GNSS/AFC、`entry-2575`）および `Cisco Catalyst IE9300 Rugged Series（IE-9310 / IE-9320）`（`ref812` 2026-11-10、全8機種28ポート・28/64/76Gbps転送・4GB DRAM/8GB Flash・MACsec-256・PRP/HSR対応機種、`entry-2576`）を追加し、新規課題 `T44`・`T45` を登録。1,596記録・813出典（accessible 588 / not_checked 208 / restricted 7 / redirected 6 / unavailable 4）・143図・93関係。DOPPLER A/B/C/FとT12 HOLDは維持。**

**自動調査第22回（2026-12-03 JST）: `E11` 未確認出典4件の実アクセス・本文照合（`ref60` DevNet Nexus Dashboard SPA HTTP 200・`ref80` Catalyst 9300/9400/9500/9600 17.12 ST v0.9 65p pp.12-14 で UADP 2.0/3.0・Xeon D-1523N/Atom C3558/D-1530/D-1526/D-1548 を確認・`ref82` FTD 7.4 on FP4100/9300 ST v1.0 155p Table 4/5 で SM-40/48/56・4112/4115/4125/4145 構成を確認・`ref89` NIST FIPS #1657 GET=200/HEAD=404 で Catalyst 3560-X/3750-X を確認しすべて `accessible`・`verified_at: 2026-12-03`）、`T01`（`ref82` Table 4/5 で `CN3550` `entry-0162` および `CN5560` `entry-0163` の Firepower 4100/9300 搭載SKU・CPU・Supervisor `i3-3115C` 対応を拡充し `relation-0091`/`relation-0092` を追加）、`T41`（`Cisco Nexus 3550-H` 公式データシート `ref809` 2021-07-09更新を照合し Hydra 160 / 144・<5ns L1マトリクス・x86管理CPU を `entry-2572` へ追加し `PARTIAL` 化）、`T39`（`nb-06-nexus-93400ld-h1-switch-ds-cte.html` / `-ds.html` の HTTP 404 を実アクセス確認）を実施。新規調査として `Cisco Wireless 9174 Series（CW9174I / CW9174E）`（`ref810` 2026-09-15、Wi-Fi 7 Tri-radio・最大17.5 Gbps PHY・5G mGig・BLE 5.3、`entry-2573`）および `Cisco C9350 Series Smart Switches`（`ref811`、全16モデル・1/2× Silicon One `A100/L`・最大1.3 Tbps ASIC容量・3 Bpps・x86マルチコアCPU・16GB DDR5・PQC、`entry-2574`、`relation-0093`）を追加し、新規課題 `T42`・`T43` を登録。1,594記録・811出典（accessible 577 / not_checked 218 / restricted 7 / redirected 6 / unavailable 3）・143図・130識別子・93関係。DOPPLER A/B/C/FとT12 HOLDは維持。**

**自動調査第21回（2026-12-03 JST）: `E11` 未確認出典9件の実アクセス・本文照合（`ref1` `BRKARC-3467` 130p・`ref28`/`ref29` Thread Dump 2960基板解析・`ref34` CSC Webcast p.15・`ref50` `BRKARC-3603` 72p で `accessible`、`ref9`/`ref49`/`ref59`/`ref63` `community.cisco.com` Cloudflare JSチャレンジで `restricted`、`verified_at: 2026-12-03`）、`pending` 解消（`ref50` pp.57-63 で `ASR1001-HX`/`ASR1002-HX` の `NIM/EPA -> ASTRO -> YODA -> NP5` 経路と `ezman`/`serdes` CLI を直接確認し `entry-0205` `ASTRO` を `official` 化・`pending` 41→40）、`T32`（`ref789` 本文で `N9K-C9348GC-FX3PH` 統一とファン表1セルのみの `N9K-C9348GC-FX3P` 誤記を確認し `entry-2560` へ反映）、`T37`（`ref796` 本文・発注表で `N9K-C9332D-GX2B` 32GB と `-M` 64GB の双方とも末尾8ポート緑色表示でワイヤレートMACsec対応を確認し `entry-2564` へ反映）、`T39`（`N9364C-H1` 公式データシート `ref808` 2026-07-14更新を照合し `entry-2504`・`entry-2568` へ反映）、`T20`（`ref784` で `8102-28FH-DPU-O` の 4 DPU スロット各 400G・`without HBM` 記載を `entry-2554` へ追記）を実施。新規調査として `Cisco Nexus 3550-T`（`Xilinx Virtex UltraScale+ VU35P`＋8GB HBM＋`Intel Atom` 8コア、`ref805`、`entry-2570`、`relation-0089`）および `Cisco Nexus 3550-F`（L1 Matrix＋モジュラー FPGA `N35-F-KU115` `Kintex UltraScale KU115`＋`N35-F-SKL`、`ref806`/`ref807`、`entry-2571`、`relation-0090`）を追加し、新規課題 `T41` を登録。1,591記録・808出典（accessible 570 / not_checked 222 / restricted 7 / redirected 6 / unavailable 3）・143図・124識別子・90関係。DOPPLER A/B/C/FとT12 HOLDは維持。**

**自動調査第20回（2026-12-03 JST）: `E11` 未確認出典5件（`ref5/31/37/45/48`）の実アクセス・本文照合（`ref5` 韓国語DC Solution Book 70p・`ref31` DevNet JS描画・`ref37` EP1774434B1・`ref45` ACI SPAN 2026-04-29 で `accessible`、`ref48` Cloudflare JSチャレンジで `restricted`、`verified_at: 2026-12-03`）、`T17`（`BRKSPG-2944` `ref799` で `8212-48FH-M` 搭載ASICが **Cisco Silicon One P100**・Intel Broadwell 6-core・64GB DRAM・128GB SSDであることを確定し `entry-2552`・`relation-0084` へ反映）、`T32`（`BRKDCN-3939` `ref800` で `N9300-FX3`/`N9K-X9736C-FX3` の Cloud Scale ASIC **`LS1800FX3`** を確定し `entry-2560` へ反映・`PARTIAL`化）、`T37`（`BRKDCN-3939` `ref800` で `N9332D-GX2B`＝**`LS12800GX2B`**、`N9364D-GX2A`/`N9348D-GX2A`/`N9K-C9408`＝**`LS25600GX2A`** を確定し `entry-2564` へ反映・`PARTIAL`化）、`T18`（`BRKOPT-2699` `ref801`・Cisco Blog `ref802` で `Cisco L800G OSFP LPO` 仕様を `entry-2553` へ補強）を実施。新規調査として `Cisco N9300-H2 Series（N9K-C9332D-H2R / N9348C8D-H2）`・`LS12800H2R / LS6400H1`（`ref803`・`ref800`・`entry-2567`/`entry-2568`・`relation-0085`）および `Cisco Wireless 9172 Series（CW9172I / CW9172H）` Wi-Fi 7 AP（`ref804`・`entry-2569`）を追加し、新規課題 `T39`・`T40` を登録。1,589記録・804出典（accessible 561 / not_checked 231 / redirected 6 / unavailable 3 / restricted 3）・143図・120識別子・88関係。DOPPLER A/B/C/FとT12 HOLDは維持。**

**自動調査第19回（2026-12-03 JST）: `T36`（`*.xgslb-v3.cisco.com` 6件 `ref242/282/329/455/523/607` を `www.cisco.com` 同一パスへ正規化し、HTTP 200・一次資料本文照合・`accessible`・`verified_at: 2026-12-03`・`publication_date`/`locator` を反映し `DONE` 化）、`E11` 未確認出典6件（`ref39/40/72/73/77/84`）の実アクセス・本文照合（`ref84` EUCC ST v2.1 pp.19-21 で `9800-Sup-A` Xeon D-1530 等を確認し `accessible` 化）、`T29`/`T21`/`T18`（`N9164E-NS4-O` 公式英語データシート `ref795` を特定・本文照合し、NVIDIA Spectrum-4・64×800G OSFP・102.4 Tbps・160MB共有バッファ・Intel Ice-Lake D-1734NT 8C 2.0GHz・64GB RAM・240GB SSD・NX-OS/Nexus Hyperfabric を `entry-0763` へ反映し `T29` を `DONE`、`T21`/`T18` を `PARTIAL` 化）を実施。新規調査として `Cisco N9300-GX2 Series`（`ref796`・`entry-2564`）および `Cisco Wireless 9178I / 9176 Series` Wi-Fi 7 AP（`ref797`/`ref798`・`entry-2565`/`entry-2566`）を追加し、新規課題 `T37`・`T38` を登録。1,586記録・798出典（accessible 551 / not_checked 236 / redirected 6 / unavailable 3 / restricted 2）・143図。DOPPLER A/B/C/FとT12 HOLDは維持。**

**自動調査第18回（2026-12-03 JST）: E11未確認出典8件を実アクセス・本文照合（`ref43`/`ref53`の非公開`spg.xgslb-v3.cisco.com`を`www.cisco.com`同一パスへ正規化し、`ref41`/`ref42`/`ref46`/`ref47`/`ref52`/`ref55`とともに一次資料本文で`CSCvn23221`/`CSCvo58998`/`cruzboot`/`WLC-Kukri`/`KATAR MSR`/`Yoda 0/1`/`Astro enabled`/`CSCwe81991`を直接確認、`accessible`・`verified_at: 2026-12-03`・`locator`・日付補完）、`T30`（`ref791`/`ref792`のC9610 SUP/LC設置ノート照合でE100/K100・6.4 Tbps FD/slot・32GB DDR4・`C9610-LC-32CD`/`40YL4CD`/`C9610-LC-ADPT`互換性を`entry-2558`へ反映し`PARTIAL`化）、`entry-2519`（G2セキュアルータ総括の相互参照補完）を実施。新規調査として`Cisco 8100 Series Secure Routers`（`ref793`・`entry-2562`）および`Cisco 8400 Series Secure Routers`（`ref794`・`entry-2563`）を追加し、新規課題`T34`〜`T36`を登録。1,583記録・794出典（accessible 538 / not_checked 245 / redirected 6 / unavailable 3 / restricted 2）・143図・110識別子・83関係。DOPPLER A/B/C/FとT12 HOLDは維持。**

**自動調査第17回（2026-12-03 JST）: E11未確認出典6件を実アクセス・本文照合（`ref10`/`ref19`の非公開`xgslb-v3.cisco.com`を`www.cisco.com`同一パスへ正規化、`ref26`/`ref30`/`ref32`/`ref54`とともに一次資料本文を直接確認し`accessible`・`verified_at: 2026-12-03`・`locator`補完）、`V04`（外部レビュー`R18`のmain CI成功確認・完了反映で`DONE`化、`T11`チェック済み`R07/R12/R15/R18`・残14件へ更新）、`entry-0220`（`ACE`、`ref26`/`ref54`照合でC8500-20X6C 4×QFP構成確認・`ACE`対応未確認のため`pending`維持）を実施。新規調査として`Cisco N9300-FX3 Series`（`ref789`・`entry-2560`）および`Cisco 8300 Series Secure Routers`（`ref790`・`entry-2561`）を追加し、新規課題`T32`・`T33`を登録。1,581記録・790出典（accessible 526 / not_checked 253 / redirected 6 / unavailable 3 / restricted 2）・143図・110識別子・83関係。DOPPLER A/B/C/FとT12 HOLDは維持。**

**自動調査第16回（2026-12-03 JST）: E11未確認出典5件を実アクセス確認（`ref147/239/295/297`＝`accessible`・日付/locator補完、`ref366`＝HTTP 503で`unavailable`）、`T15`（FIPS #2341 `ref157` のDoppler世代境界確認・`DOPPLER A/B/C/F` 留保維持で`DONE`化）、`T17`/`T20`（`ref711` C9550・`ref777` 8200・`ref784` 8100の一次資料本文再照合と`verified_at`更新）を実施。新規調査として`C9610R / C9610-SUP-3（E100×4）/ SUP-3XL（K100×4）`（`ref787`・`entry-2558`・`relation-0082/0083`）および`Cisco Secure Firewall 1200 Series`（`ref788`・`entry-2559`）を追加し、新規課題`T30`・`T31`を登録。1,579記録・788出典（accessible 518 / not_checked 259 / redirected 6 / unavailable 3 / restricted 2）・143図・110識別子・83関係。DOPPLER A/B/C/FとT12 HOLDは維持。**

**自動調査第15回（2026-12-03 JST・小規模）: T27をPARTIAL化（non-publicホスト5件ref25/271/328/391/437をwww.cisco.com同一パスへ訂正、HTTP 200確認、本文未照合）、T26をPARTIAL化（ref786本文再取得で102.4T表記・SGE2表記ゆれ確認）。新規出典・新規カタログ記録なし（G300/P200/8223は既収録のため新規調査は追加せず）。新規課題T28/T29登録。DOPPLER A/B/C/FとT12 HOLDは維持。**

**自動調査第14回（2026-12-03 JST）: T20の8501-SYS-MT ASICをCiscoブログref785で部分解消（entry-2557）、新規調査としてN9364E-SG2データシートref786（entry-2556：-Q/-O別CPU・電力・バッファ、102.4T表記）を追加、ref285を公開www.cisco.comへ訂正し白書本文でG200記載を確認（accessible）。新規課題T25〜T27登録。1,577記録・786出典・143図。DOPPLER A/B/C/FとT12 HOLDは維持。**

**E11第9回: PR #55（E11 P8, b41efbc）・PR #56（ローカル調査統合, 4f6bc46）・PR #57（Acacia光DSP / 基板周辺LSI独立章, 8705488）をすべてmainへ統合済み（1,569記録・69カテゴリ・45分割ページ・772出典・141図）。本PRでref752〜ref771のURL実アクセス確認（2026-12-03: 19件accessible / 1件redirected）およびproducts.html等のCisco C9350/C9550/C9610シリーズ表記統一を反映。次はref87/157/236/252/313等を照合。DOPPLER A/B/C/FおよびMDS/UCS独立章HOLDは維持。**

**E11第10回（自動調査・小規模）: ref87/157/236/252/313のURL実アクセス確認（2026-12-03、curl.exe -sIL）。ref87・ref157はNIST FIPS PDF本文（#2116 p.1/3/18、#2341 p.3/5）の抽出テキストで根拠を確認しpublisher/document_type/locatorを記録、ref252・ref313はHTTP 200のみ（本文未照合）、ref236は403でunavailable（迂回せず）。access_status内訳: accessible 487 / not_checked 276 / redirected 6 / unavailable 3（計772）。新規課題T13〜T15登録。新規出典追加なし。DOPPLER A/B/C/FとT12 HOLDは維持。**

**自動調査第13回（2026-12-03 JST）: T20をPARTIAL化（ref784本文再取得、entry-2555追加：8100系PID別ホストCPU/DRAM/代表電力）。T19/T21のURL再確認（T21本文はAkamaiのAccess Deniedのため迂回せず未取得）。新規課題T22〜T24登録。1,575記録・784出典・143図・pending 41。DOPPLER A/B/C/FとT12 HOLDは維持。**

**自動調査第12回（2026-12-03 JST）: T13をNIST CAVP検索で部分解消（AES 2057＝Cisco Cat4K ASIC、AES 1589＝Broadcom Radian、ref782/783）。T18の一部としてN9164E-NS4-O設置ガイド（ref781、目次のみ）、新規調査としてCisco 8100 Series公式データシート（ref784、entry-2554追加）を反映。1,574記録・784出典・143図・pending 41・access_status: accessible 505 / not_checked 269 / redirected 6 / restricted 2 / unavailable 2。新規課題T19〜T21登録。DOPPLER A/B/C/FとT12 HOLDは維持。**

**E11第11回＋新規調査（2026-12-03 JST）: Windows `scripts/figure_audit.py` パス区切りを `/` へ正規化し、`ref81/86/88/236/313/318/319/399` 本文・メタデータ照合、`ref208/252` Cloudflare JS制限記録、`Q200 FIB scale`（`entry-1062`：ASIC 10M/5M vs 製品SDM 2M/1M）解消、`C9550`（`ref711`）・`N9364E-SP2R`・`N9K-X9836E-SP2R-O`（`FM-B`/`SUP-B`必須・`288MB+32GB` vs `144MB+16GB HBM3`）・`N9100 NS4`・`Cisco 8200/8800 K100`・`Acacia 400G ULH/800G ZR+`・`Cisco L800G OSFP LPO` を一次資料（`ref773`〜`ref780`追加）で調査・更新。`acacia-optical`（`fig-acacia-coherent-dsp`）および `board-peripherals`（`fig-board-peripherals`）SVG図解と `data/relations.json` 11関係を追加（1,573記録・69カテゴリ・45分割ページ・780出典・143図・108識別子・81関係、`pending` 41、`access_status`: accessible 501 / not_checked 269 / redirected 6 / restricted 2 / unavailable 2）。新規深掘り課題 `T16`〜`T18` を登録。次は `T13`〜`T18` および `ref147/239/295/297/366` 等の照合。DOPPLER A/B/C/FおよびT12 HOLDは維持。**

E08-A/C完了（全141図個別レビュー、修正119、キャプション確認22）。E08-Bは65図のうち照合済み62（一部Community・第三者資料の留保あり）、識別名のみで対象外3、未着手0、取得阻害0（fig-13は代替一次資料で照合。旧ref61/62の取得阻害自体は残る）。research/FIGURE-AUDIT.json の quantitative_review_status と quantitative_note に進捗・根拠・留保を記録する。原典に到達できない場合は未確認のまま記録。機械線意味候補2件は偽陽性、汎用キャプション・aria-label不足0、出典アクセス確認記録なし12図。図全体の原典・ブラウザ目視は別工程。


## 運用

- このファイルを現在の工程・優先順位・次回着手の正本とする。ROADMAP.md は長期調査方針、EDITORIAL-GUIDELINES.md は品質基準、日付付き監査記録は当時の証拠・履歴。過去のチェック欄は現在の進捗を意味しない。
- 状態: TODO（未着手）、DOING（着手済み・再開可能）、PARTIAL（一部完了）、BLOCKED（阻害要因あり）、DONE（定義した範囲を完了）、HOLD（明示的保留）。DONEは調査対象の全事実を確定したという意味ではない。
- 優先: P0（阻害・重大誤り）、P1（優先編集）、P2（横断監査・改善）、P3（最終校正・追加調査）。同優先度では次回着手欄・依存関係・表順を優先する。
- 作業開始前に main の最新台帳、AGENTS.md、関連資料を確認。終了時に実施範囲、状態、関連コミット/監査記録、未検証項目、次回着手を更新する。中断時もDOING/PARTIAL/BLOCKEDと再開点を記録する。
- 根拠確認、生成、検証、mainへの反映を区別する。対象の完了条件を満たすまでDONEにしない。未確認のCIログ・ブラウザ表示は未確認と記録する。完了項目は消さずIDを維持し、新規残件は新しいIDを付与する。
- 複数の編集が並行した場合は最新blob SHAを取得し、他の変更を保持して更新する。書込み後にmainから再読込し、意図した内容を確認する。
- ユーザーからの新規指示・優先順位変更はここに反映。MDS/UCS独立章は明示的解除までHOLD。自動実行・定期通知の設定ではない。

## A. 添削工程（E01–E10は初回監査のIDを保持）

| ID | 優先 | 状態 | 対象・完了条件 / 残件 | 証拠・再開点 |
|---|---|---|---|---|
| E00 | P1 | DONE | 初回の全体構造棚卸し（全43分割ページ）。技術的全件検証とは別 | [全体監査](EDITORIAL-AUDIT-20261130.md) |
| E01 | P0 | PARTIAL | 重点名称の編集監査は一巡。全記録の主張・分類・原本照合はE11と連携して継続 | [第3回名称監査](NAME-AUDIT-20261201-P3.md) |
| E02 | P1 | DONE | WLC・Security・無線APの重点再構成を反映済み。子項目の定義範囲は完了 | E02-A〜C |
| E03 | P1 | DONE | SP入口・7詳細ページの主要章・概要・比較軸・導線の編集を完了。ASR9000補助章と全図・原典検証はE05-C/E08/E11に残す | E03-A〜E |
| E04 | P1 | DONE | 共通技術の独立解説充実を定義範囲で完了。EARL、QFP/PXF/CPP、Cloud Scale/LSE、XGS/DNX、Silicon One/UADP、その他シリコン・暗号。未確定の物理同定と全図・原典検証はT系/E08/E11へ | E04-A〜F |
| E05 | P1 | DONE | 章内の説明順と代表図、診断章の配置を点検。旧WAN・ISR・ASR9000・Nexus9000完了 | E05-A〜D |
| E06 | P2 | DONE | LAN/DC製品章の補強を定義範囲で完了。個別物理同定・全原典・全図はT系/E08/E11へ | E06-A〜E |
| E07 | P2 | DONE | 全6分野・技術入口・製品一覧・比較ガイド・目次・相互リンクの役割整理、C9350/C9550/C9610導線、4回帰テスト。全43ページ・旧アンカー・一括版維持。 | [監査](NAVIGATION-AUDIT-20261201.md) |
| E08 | P2 | PARTIAL | 全141図の機械棚卸し・個別レビュー、定量候補65件の処理完了。第9～13回の編集反映完了、全原本・目視は残件 | E08-A〜D、E11/V02 |
| E09 | P2 | DONE | 索引性能のChrome実測、検索キャッシュ・差分更新をPR #46統合。描画遅延2案を比較し必須互換性未達で不採用。全データ保持。ref732同一ページ内hash失敗の原因切り分けをV02へ | [検索比較](INDEX-PERFORMANCE-20261202.md)・[描画試験・採否](FULL-RENDER-20261202.md) |
| E10 | P3 | TODO | 最終校正・公開表示・旧URL・印刷・検索・折りたたみ・オフライン動作を確認 | E01〜E09/E11の後。未解決事項を明示 |
| E11 | P2 | PARTIAL | PR #48–54統合、main 1523記録・751出典・141図、直接出典なし1、アクセス確認済み出典なし302、未確認出典286、留保不一致0。第8回ref772追加・16記録引用、既存5資料確認、生成済み・PR #55通常CI待ち | [第7回監査](EVIDENCE-AUDIT-20261203-P7.md) |

### 製品章・技術章の実行単位

| ID | 優先 | 状態 | 作業範囲・完了条件 |
|---|---|---|---|
| E02-A | P1 | DONE | WLCの既存根拠による再構成・図2点。 [WLC監査](PRODUCT-AUDIT-20261201-WLC.md)。未確定部品は T02、未実施検証は V01 |
| E02-B | P1 | DONE | FWSM/ASA/Firepower/Secure Firewallの処理分岐・暗号・診断説明の反映。 [Security監査](PRODUCT-AUDIT-20261201-SECURITY.md)。部品同定はT01 |
| E02-C | P1 | DONE | Aironet / CleanAir / Meraki / Airespaceの3章再構成、図9点・既存ID維持、出典655–660追加、MR26部品数明示。main統合・生成ページ確認済み。 [AP監査](PRODUCT-AUDIT-20261201-AP.md)。物理同定・未実施検証はT02/E08/V01/V02 |
| E03-A | P1 | DONE | GSR/CRS/NCS/Cisco8000の主要章の既存根拠による比較・転送解説追加。 [SP監査](PRODUCT-AUDIT-20261201-SP.md)。物理同定・全SKUはT04 |
| E03-B | P1 | DONE | ASR9000主要章のVOQ/fabric/EOBC比較追加。 [SP監査](PRODUCT-AUDIT-20261201-SP.md)。補助章の再構成はE05-C |
| E03-C | P1 | DONE | Cisco 10000 / uBR10012：PRE/PXF/Toaster世代、転送、メモリ、SIP-600、CMTS、診断を再構成。Nickel 10G同定。既存図・記録ID維持、生成ページ確認済み。 [PXF監査](PRODUCT-AUDIT-20261201-PXF.md) |
| E03-D | P1 | DONE | ME / ASR900/920：WHALES/UEA、NILE/CYLON/ARAD、外部メモリ、H-QoS/VOQ、RSP公称仕様、ASR920 CPU・基板識別を補強。既存図5点・ID維持、生成ページ確認済み。[アクセス監査](PRODUCT-AUDIT-20261201-ACCESS.md) |
| E03-E | P1 | DONE | SP入口＋7詳細ページの横断点検、6概要追加、比較軸の重複解消、GSR Engine 0〜6・ACL・SIP比較を補強。既存ID維持、新規節アンカー15件、生成ページ確認済み。[横断監査](PRODUCT-AUDIT-20261201-SP-CROSS.md) |
| E04-A | P1 | DONE | EARL/PFC/DFC独立技術章：世代比較、集中・分散検索、fabric mode、IFE/OFE、FIB複製とNetFlow、512K経路問題。既存URL・ID維持、生成ページ確認済み。[EARL監査](TECH-AUDIT-20261201-EARL.md) |
| E04-B | P1 | DONE | QFP/PXF/CPP独立技術章：VLIWとPPE、ESP資源、FIA/GPM/BQS、Software CPP、診断、10720のPXF採用。既存URL・ID維持、生成ページ確認済み。[QFP監査](TECH-AUDIT-20261201-QFP.md) |
| E04-C | P1 | DONE | Cloud Scale/LSE独立技術章：ASIC/slice、forwarding/classification TCAM、flex tiles、輻輳制御、HBM記載差、LC/FM検索・複製。既存URL・ID維持、生成ページ確認済み。[Cloud Scale監査](TECH-AUDIT-20261201-CLOUD-SCALE.md) |
| E04-D | P1 | DONE | XGS/DNX独立技術章：MMU、PP/TM、VOQ/credit、外部bufferと検索資源、Jericho/Qumran/Ramon、製品採用と診断。既存URL・ID維持、生成ページ確認済み。[商用ASIC監査](TECH-AUDIT-20261201-MERCHANT.md) |
| E04-E | P2 | DONE | Silicon One/UADP：SA/LC/FE、Rx/Tx NPU・VOQ・SMS/HBM、Argon/A100L/Krypton、C9350/C9610、UADP PBC/IQS/EQSとEM/LPM、派生比較。既存ID維持、生成ページ確認済み。[監査](TECH-AUDIT-20261201-SILICON-UADP.md) |
| E04-F | P2 | DONE | K/STRIDER/SPP/NPU独立技術章、MACsec/IPsecの処理位置、PHY/内蔵IP、CAVP/CMVP/CCの証明範囲。既存ID維持、生成ページ確認済み。[監査](TECH-AUDIT-20261201-OTHER-CRYPTO.md) |
| E05-A | P1 | DONE | 7000/7500→7200/7304、中央/dCEF・MEMD・PCI帯域ポイント、NPE世代、PXF/RP性能、診断。代表図・索引順修正、生成ページ確認。[監査](PRODUCT-AUDIT-20261201-LEGACY-WAN.md) |
| E05-B | P1 | DONE | ISR：6章再構成、MGF/PCIe・PPE/送信shaper・C8Kコア配分・音声DSP、図72/77と索引分類修正。既存ID維持、main生成ページ確認、作業ブランチbuild/validate/unittest/audit/build --check成功。[監査](PRODUCT-AUDIT-20261201-ISR.md) |
| E05-C | P1 | DONE | ASR9000の5章再構成、既存図19点保持、混成ファブリック・SFC3・リンク帯域・punt診断・FPD依存、出典692–693追加、分類13件修正。main生成ページ確認、作業ブランチ検証成功。[監査](PRODUCT-AUDIT-20261201-ASR9K.md) |
| E05-D | P1 | DONE | Nexus9000：8章再配置・12図維持、9500 FM帯域/冗長、9400集中型、CRC追跡、EPLD更新影響。既存出典4件再照合・メタデータ更新、生成ページ確認。[監査](PRODUCT-AUDIT-20261201-NEXUS9K.md) |
| E06-A | P2 | DONE | Catalyst 5000/5500：共有バス・EARL・LTL/CBL、MLS/CEFと6500への変遷、6節追加、既存17記録・図1保持、公式資料4件追加。main生成・検証済み。[監査](PRODUCT-AUDIT-20261201-CAT5000.md) |
| E06-B | P2 | DONE | Nexus FEX：親検索・VN-Tag・ASIC/HI/NI・集約比・障害・診断の6節、原PDF結合セルのASIC対応3件訂正、既存10記録・図1保持、出典4件追加。main生成・検証済み。[監査](PRODUCT-AUDIT-20261201-FEX.md) |
| E06-C | P2 | DONE | Catalyst 4500：集中転送、Sup7/7L/8比較、無線UADP、Stub、名称階層の5節、既存68記録・6図維持、分類11件・図60/61/63修正、出典6件追加。main生成・検証済み。[監査](PRODUCT-AUDIT-20261201-CAT4500.md) |
| E06-D | P2 | DONE | Catalyst 9000：既存7製品節のSKU/Stub/Stack/PHY/IE補強、C9350/C9610独立節と確認済みポート割当、LAN入口導線、出典2件追加。全SKU/全slot/slice未確定事項はT07とE06-Eへ。main生成・検証済み。[監査](PRODUCT-AUDIT-20261201-CAT9000.md) |
| E06-E | P2 | DONE | 初期固定LAN・Nexus固定型/7000・6500・ASR1000/8500等12節を編集監査、10節補強、C9550独立節追加。既存全カタログ・図マーカー保持。main生成・検証済み。[監査](PRODUCT-AUDIT-20261201-REMAINING.md) |
| E08-A | P2 | DONE | 全141図機械点検、個別141図を既存資料記録に照合（117図修正・24図キャプション確認）。未レビュー0。線意味候補2（fig-54、fig-nexus-94の偽陽性）、汎用キャプション0、aria-label不足0、原本・目視未確認。[台帳](FIGURE-AUDIT.json) |
| E08-B | P2 | DONE | 帯域・pps・メモリ・コア・ポート・SerDesの単位、方向、SKU、計測条件を照合。候補65図中62照合済み、3識別名のみで対象外、0未着手（機械抽出候補の定義範囲を完了）。SP系16図、C3K/C45/C65/C9Kの18候補、Nexus固定型/FEX系7図、Nexus 7000/7700系6図、Nexus 9000・横断比較7図、ASR1000系2図、Security 2図、WLAN 5図、Silicon One/UADP 2図を処理済み（FWSMのNP別内訳はCommunity技術記事、無線部品同定は第三者実機資料による留保あり）。[第1回](QUANTITATIVE-AUDIT-20261202-ASR9K.md)・[第2回](QUANTITATIVE-AUDIT-20261202-ASR9K-REST.md)・[第3回](QUANTITATIVE-AUDIT-20261202-SP.md)・[第4回](QUANTITATIVE-AUDIT-20261202-C3K.md)・[第5回](QUANTITATIVE-AUDIT-20261202-C45-C65.md)・[第6回](QUANTITATIVE-AUDIT-20261202-C9K.md)・[第7回](QUANTITATIVE-AUDIT-20261202-NEXUS-FIXED.md)・[第8回](QUANTITATIVE-AUDIT-20261202-NEXUS-7K.md)・[第9回](QUANTITATIVE-AUDIT-20261202-NEXUS9K-CROSS.md)・[第10回](QUANTITATIVE-AUDIT-20261202-ASR1K.md)・[第11回](QUANTITATIVE-AUDIT-20261202-SECURITY.md)・[第12回](QUANTITATIVE-AUDIT-20261202-WLAN.md)・[第13回](QUANTITATIVE-AUDIT-20261202-S1-UADP.md) |
| E08-C | P2 | DONE | 全141図のID・配置・出典・SVG・数値候補・個別状態・SHA256付き台帳を生成、回帰テスト成功。[運用](FIGURE-AUDIT-README.md) |
| E08-D | P2 | DONE | 第9～13回の定量監査で明示した未反映事項を一覧化し、図・本文・出典メタデータに反映。例：HBM単位、SIP40 SPA条件、YODA PPE/暗号性能資料差、4200性能/CPU/ポート表記差、WLAN参照先、ref362 canonical。原典未取得・物理同定未確定は留保。SHAと台帳再生成、公開HTML再生成・全検証、main再読込を完了条件とする。全原典・目視はE11/V02へ。第9～13回（Nexus9000/横断比較、ASR1000、Security、WLAN、Silicon One/UADP）の編集反映一巡。[第1回編集記録](QUANTITATIVE-REFLECTION-20261202-NEXUS9K-CROSS.md)・[第2回編集記録](QUANTITATIVE-REFLECTION-20261202-ASR-SECURITY.md)・[第3回編集記録](QUANTITATIVE-REFLECTION-20261202-WLAN-S1-UADP.md) |

## B. 技術調査（編集工程のDONEと独立）

| ID | 優先 | 状態 | 残件 |
|---|---|---|---|
| T01 | P1 | PARTIAL | 2026-12-03：`ref82`（FTD 7.4 ST v1.0, 2025-02-25, Table 4/5）でFP 9300（SM-40: Xeon Gold 6138+CN3550 / SM-48: Xeon Platinum 8160+CN5560 / SM-56: Xeon Platinum 8176+CN5560）およびFP 4100（4112: Xeon Silver 4116+CN3550 / 4115: Xeon Silver 4116+CN5560 / 4125: Xeon Gold 6130+CN5560 / 4145: Xeon Gold 6152+CN5560、Supervisor: i3-3115C）を `entry-0162`/`entry-0163`・`relation-0091`/`0092` へ反映。残件：FWSM/ASA、CRUZ等の刻印、CRYPEN製品対応、内部バス、全SKU条件 |
| T02 | P1 | PARTIAL | 2026-12-03（第26回）：`ref481`（IOS XE 26.1.x RN, 2026-11-23更新）で `CW9800L`/`CW9800M`/`CW9800H1`/`CW9800H2` の対象範囲と `CW9800L` ISSU制限を `entry-2161` へ反映、`ref479`（CW9800L OSS開示PDF）の404を確認。残件：WLC/Aironet：NP5c/ASTRO/YODAの物理実装、QFP complexとダイ、CW9800M/H/Lデータシート確認、CPU個別SKU、AP部品と基板対応 |
| T03 | P1 | PARTIAL | 初期Catalyst/HULC：SASQUATCH派生、YETI、STRIDER、LOTR/MIRAGE/PIXAR、ME採用関係 |
| T04 | P1 | PARTIAL | 2026-12-03：`BRKARC-2003`（`ref815` p.28）で `RSP440` および `9912/9922-RP` の Intel x86 4-core 2.27 GHz・RAM（RSP440-TR 6GB / RSP440-SE 12GB）を確認し `entry-0357` へ反映（`Jasper Forest` コード名・Xeon SKUは同資料非記載のため `pending` 維持）。残件：GSR Engine 3–6、CRS-X、NCS5700 SKU、Cisco8000の物理型番・ダイ・帯域・診断 |
| T05 | P2 | PARTIAL | Catalyst4500/6500：K6〜K9とK命名由来、パッケージ、LCポート割当、FPGA、EARL関連 |
| T06 | P2 | PARTIAL | ASR9000：FPD名と物理部品、LC/NPU/fabric世代、Skytrainのフレーム長別性能 |
| T07 | P2 | PARTIAL | Silicon One/Nexus/Catalyst9000：同名別ダイ、SKUと物理部品、名称派生 |
| T08 | P2 | TODO | 旧ルータ/IEの追加調査と独立章の必要性 |
| T09 | P2 | PARTIAL | 構造化データの実体正規化・関係台帳の拡張、証拠と数量単位の維持 |
| T10 | P2 | PARTIAL | 過去チャット・旧HTMLからの収録漏れ再照合。詳細は [RECOVERY-AUDIT.md](RECOVERY-AUDIT.md)。全履歴回収未完、JAX/TABOM等の回収済み記録を保持 |
| T11 | P2 | PARTIAL | 外部レビューR01〜R18。詳細・個別状態・完了条件は [REVIEW-BACKLOG-20261130.md](REVIEW-BACKLOG-20261130.md) に委任。現時点のチェック済みはR07/R12/R15/R18、残14件は未完 |
| T12 | — | HOLD | MDS/UCS独立章。ユーザーの解除指示があるまで着手しない。既存関連記録は保持 |
| T13 | P2 | PARTIAL | 2026-12-03 NIST CAVP検索で XGStub=AES 2057（Cisco「Cat4K ASIC Algorithm Implementation」2012-06-13、ref782）、Radian=AES 1589（Broadcom「Radian-MACSec10G/40G-AES」2011-03-08、登録者はCisco以外、ref783）を確認し entry-0488/0415/0505/0414/0138 に反映。#2116 p.18の対応付けに依存するため物理ダイ同一性は未確定。モード詳細・動作環境の個別証明ページ確認はT19へ |
| T14 | P3 | PARTIAL | 2026-12-03再照合でref236 PDF（p.1-1 Cisco 2800 FIO ASIC-A、pp.1-11〜14で1800/1841にFIO表記なし）およびref313 PDF（pp.3–15, Table 3：X9636C-R/Q-R・Jericho・24GB GDDR5・VOQ・検索資源）の抽出本文を確認・更新済み。ref252はCloudflare JSチャレンジ（restricted）のため本文未検証。英語公式2800データシート探索、ref252実機ログ照合、ref313のCisco原本URL探索が残る |
| T15 | P3 | DONE | 2026-12-03確認：FIPS #2341（3650/3850、`ref157`）p.5の「NG3K/NGWCの最重要部品」記述と `entry-0037/0038/0039/0051/1077` の記述境界を照合済み（Doppler A/B/C/F物理世代対応は非記載のため未確定・留保維持） |
| T16 | P2 | PARTIAL | 2026-12-03（第26回）：`ref284`（N9800データシート, 2026-06-02更新）直接照合で `N9K-C9804`（`FM-A`）・`N9K-C9808`（`FM-A`/`FM-B`）・`N9K-X9836DM-A`/`X98900CD-A` と `N9K-X9836E-SP2R-O`（`FM-B`/`SUP-B`必須）の互換差および `hybrid HBM` 記載を `entry-0762` へ反映（同データシート本文に `P200`/`Silicon One` 名およびダイ個数明記なし）。残件：`N9K-X9836E-SP2R-O`（`ref775` Table 1は288MB＋32GB、`ref776` slide 11はP200単位144MB＋16GB on-chip HBM3と記載）および `N9K-C9808-FM-B` の物理P200／ファブリックASICダイ個数・内部配線・基板コードの一次資料確定（現時点はダイ数推定を留保） |
| T17 | P2 | PARTIAL | 2026-12-03：`BRKSPG-2944`（`ref799` pp.15, 23-25）で `8212-48FH-M` 搭載ASICが **Cisco Silicon One P100**（6 slice、2 IFG/slice、100G SerDes、HBM、HCAM SRAM）および Intel Broadwell 6-core・64GB DRAM・128GB SSD であることを確定し `entry-2552`・`relation-0084` へ反映。既照合の `ref711`（C9550）および `ref777`（8200）と合わせ、残件：AMD/Intel CPU個別発注SKU、外付けPHY/MACsec位置、PQC実装境界の一次資料確定 |
| T18 | P2 | PARTIAL | 2026-12-03：`N9164E-NS4-O` 公式データシート（`ref795`）を `entry-0763` へ反映、さらに `BRKOPT-2699`（`ref801` pp.65, 67-68, 71）とCisco Blog（`ref802`）で `Cisco L800G OSFP LPO`（NEW Q3'26、Silicon Photonics＋Silicon One 100G SerDes協調、モジュール50%/システム30%省電力）を `entry-2553` へ補強済み。残件：他N9100 NS4 PID一覧・SONiC構成・Spectrum-X関連SKU境界、および `Cisco L800G OSFP LPO` の対応製品互換マトリクスと公式LPOデータシート所在確認（`osfp-800g-transceiver-modules-ds.html` にはLPO/L800G記載なし） |
| T19 | P2 | PARTIAL | 2026-12-03（第23回・第24回・第25回・第27回）：`ref93`（AES #2057）・`ref92`（AES #1589）・`ref91`（AES #1427）・`ref96`（CCM #11）・`ref97`（AES #3885）・`ref99`（A9014）・`ref103`（AES #4367）・`ref104`（AES #4114）・`ref189`（HMAC #2588）・`ref352`（AES #2879）・`ref353`（AES #4769）・`ref356`（A1929）・`ref357`（A5651）に加え、第27回で `ref98`（Validation #32405 / C1673 `UADP SEC` v1.0 FIRMWARE、Operating Env=`Stardust 2.28.10`、AES-CBC/ECB/GCM/GMAC/XPN, Counter DRBG, HMAC-SHA-1, SHA-1）を照合し `entry-0419` へ反映済み。残件：FIPS #2116・Sup2T/6800系FIPS文書が引くCAVP番号との突合、およびCat4K ASICとXGStubの名称層（CAVP実装名 vs FIPS Hardware欄 vs 環境モニタ名）の対応表作成（物理ダイ同一性は断定しない） |
| T20 | P2 | PARTIAL | 2026-12-03（自動調査第14回）：8501-SYS-MTのASIC世代はCiscoブログref785（2024-10-16）の「OCP-inspired Cisco 8501 … Silicon One G200」記載で部分解消（entry-2557）。データシート本文にASIC名が無い点は不変。 2026-12-03：ref784再取得で8122-64EH-O/8122x-64EF-OのG200・112G SerDes・HBMなし（Table 5）と公式PID表記を確認、PID別ホストCPU/DRAM/代表電力をentry-2555へ追加。8501-SYS-MTとDPU機のASIC型番は本文に明示なく未解決。残件：Cisco 8100 Series（ref784）：8501-SYS-MT（51.2T 4RU・FBOSS・SONiC非対応）の搭載ASIC型番、8102-28FH-DPU-O のDPU部品と接続、8122-64EH-O（QSFP-DD800）と8122x-64EF-O（OSFP800）のASIC世代G200/G200X表記差、8102-64H-O/8101-32FH-OのQ200/Q100対応を一次資料で確定。二次要約に8122-64EHF-O表記が混在するため公式PID表記を優先して正規化 |
| T21 | P3 | PARTIAL | 2026-12-03：`N9164E-NS4-O` 公式データシート（`ref795`、Updated: 2026-06-11）を取得・本文照合し、NVIDIA Spectrum-4 ASIC・64×800G OSFP・102.4 Tbps・160MB共有buffer・Intel Ice-Lake D-1734NT 8C 2.0GHz・64GB RAM・240GB SSD・3000W HVAC/HVDC（代表944W）・NX-OS/Nexus Hyperfabric対応を `entry-0763` へ反映済み。残件：SONiC対応有無・他N9100 SKU差・実出荷時期の一次資料突合 |
| T22 | P2 | TODO | Cisco 8100 Series 8122-64EH-O（Intel 4-core 2.4GHz・64GB）と8122x-64EF-O（AMD 8-core・32GB DDR5）で同じG200系51.2T PIDのホストCPUが異なる理由・世代境界、およびTable 3の代表電力TBD（8122-64EH-O）の更新版データシート・設置ガイドでの確定（entry-2555、ref784）。CPU SKUとスイッチASIC同一性は分離して扱う |
| T23 | P3 | TODO | 公式CiscoドキュメントはHTTP HEAD/無UA取得は成功する一方、ブラウザUAではAkamai Access Deniedとなる場合がある。取得方針（HEADのみ確認／本文は取得可能なURLのみ照合）を台帳化し、access_status=restricted/unavailableの基準をEVIDENCE監査へ追記。アクセス制御は迂回しない |
| T24 | P3 | DONE | 2026-12-03：`csrc.nist.gov/projects/Cryptographic-Algorithm-Validation-Program/details?number=...&source=AES`（`ref90/92/93/94/95`）はHEADで404を返す一方、GETではHTTP 200で静的HTML証明書詳細（Implementation Name, Version, Type, Vendor, First Validated, Operating Environment, Modes）を取得可能であることを実アクセス確認し、`T19` 確認手段を確定 |
| T25 | P2 | TODO | Cisco 8501-SYS-MT（entry-2557, ref784/785）：G200とG200_Xの区別、ダイ個数、基板コード、SCM（System Control Module）CPU SKU、FBOSS/SAI構成、OCP契約仕様書の所在を一次資料で確認。ブログはPID末尾（-SYS-MT）を明示せず、OCP資料は未取得。8122-64EH/EHF（ブログ表記）と8122-64EH-O/8122x-64EF-O（データシート表記）の呼称対応も照合
| T26 | P2 | PARTIAL | 2026-12-03：ref786本文再取得で「102.4 Tbps of switch bandwidth」「256MB on-die packet buffer」、-Q=Broadwell 4-core 2.4GHz／-O=8-core 2GHz、重量表のN9364E-SGE2表記ゆれ、本文にG200の語なし（「Silicon One technology」のみ）を確認。64×800G=51.2T片方向の2倍=102.4Tという算術整合は記録したが、データシートは全二重換算と明記せず定義は未確定。残件：N9364E-SG2-Q/-O（entry-2556, ref786）：データシートの「102.4 Tbps of switch bandwidth」（双方向換算か）とASIC 51.2T表記の定義差、-Q=Broadwell 4-core 2.4GHz／-O=Broadwell 8-core 2GHzの設計理由、重量表のN9364E-SGE2表記ゆれ、N9364E-SG2X（entry-2507, G200_X）とのマスク/基板差を一次資料で確認。同ASIC名と同一ダイは断定しない
| T28 | P3 | TODO | 2026-12-03（自動調査第15回）：T27の5件はwww.cisco.com同一パスでHTTP 200だが、curl GET本文は約1.5〜5KBの短い応答でJS描画前の殻の可能性があり、キーワード照合は未達（本文未照合）。ブラウザ描画またはCisco公式の静的版（PDF等）で ref25（FEDポート／Dopplerレジスタ）・ref271（NORTH STAR/T2/ALE/NFE）・ref328・ref391・ref437 の記載を実本文照合し、publication_date/locatorを補完。未照合のうちは本文根拠として扱わない |
| T29 | P3 | DONE | 2026-12-03：N9164E-NS4-O 公式英語データシート `https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/n9164e-ns4-o-switch-ds.html`（Updated: 2026-06-11、HTTP 200・本文取得）を特定し、`ref795` として登録済み |
| T27 | P3 | PARTIAL | 2026-12-03（自動調査第15回）：ref25/271/328/391/437をwww.cisco.com同一パスへ訂正（5件ともcurl.exe -sILでHTTP 200、access_status=accessible、verified_at=2026-12-03）。ただし本文照合は未達でT28へ。ref437は旧team-development URLで2026-11-29にaccessible記録済だったが公開ホストへ統一。 元の課題：data/sources.jsonにnon-publicホスト（team-development.cisco.com）URLが残る5件（ref25/271/328/391/437、ref285は今回www.cisco.comへ訂正済み）。同一パスの公開URLがHTTP 200か確認し、本文照合の上でURL/html/access_statusを更新。応答のないホストを accessible にしない。パス不一致は削除せず alias/メモで保持
| T30 | P2 | PARTIAL | 2026-12-03：C9610 SUP/LC設置ノート（`ref791`/`ref792`）照合で `C9610-SUP-3`＝E100、`C9610-SUP-3XL`＝K100（原文 `Kypton (K100)` 表記）、6.4 Tbps full-duplex/slot、32GB DDR4 SDRAM・32GB onboard flash、`C9610-LC-32CD`/`C9610-LC-40YL4CD` ポート内訳、`C9610-LC-ADPT` 経由での `C9600-LC-40YL4CD`/`C9600-LC-48TX`/`C9600X-LC-32CD`/`C9600X-LC-56YL4C` 互換性を `entry-2558` に反映。残件：Intel 2.0-GHz 8コアx86 CPUの個別発注SKU、外付けPHY/MACsec位置、C9610-LC-32CDとC9600X-LC-32CDの基板コード差、C9550（AMD DDR5）とC9610 SUP-3（Intel DDR4）の制御プレーン世代差の一次資料確認 |
| T31 | P2 | TODO | Cisco Secure Firewall 1200 Series（entry-2559, ref788）：データシートは「efficient network processor」のみ記載。1210CE/1210CP/1220CX/1230/1240/1250に搭載されるARM SoC／NPUの物理型番・CPUコア数・DRAM容量・内蔵スイッチ/インライン暗号ブロックの境界を一次資料または実機情報で確定 |
| T32 | P2 | PARTIAL | 2026-12-03：`BRKDCN-3939`（`ref800` pp.14, 26, 30）で `N9300-FX3` / `N9K-X9736C-FX3` の Cloud Scale ASIC 具体世代コード **`LS1800FX3`**（1.8T・1 slice×18×100G・MACsec内蔵・40MB/slice・5K ingress/2K egress ACEs/slice）を確定し `entry-2560` へ反映。さらに `ref789` 本文照合で概要・Figure 5・PoE仕様・発注表・重量表・改訂履歴がすべて `N9K-C9348GC-FX3PH` であり、ファン表1セルの `N9K-C9348GC-FX3P` はデータシート誤記であることを確認済み。残件：4コアx86 CPUの物理SKU確定 |
| T33 | P2 | TODO | Cisco 8300 Series Secure Routers（entry-2561, ref790）：C8355-G2 / C8355-G2-MX / C8375-E-G2の中核SoC（SNP）について、データシート非記載の物理ベンダー・型番・CPUコア数・製造プロセス、およびC-SM-16P4M2X（UADP ASIC）搭載時と本体SoC間の内部接続帯域を一次資料で確認 |
| T34 | P2 | TODO | Cisco 8100 Series Secure Routers（entry-2562, ref793）：C8130-G2〜C8161-G2（全11モデル）の中央SoCについて、データシート非記載の物理ベンダー/型番・CPUコア数・DRAM容量、およびC8130-G2/C8140-G2のSD-WAN対応開始バージョン差（IOS XE 26.2.1 vs 17.18.1）とハードウェア共通性を一次資料で確認 |
| T35 | P2 | TODO | Cisco 8400 Series Secure Routers（entry-2563, ref794）：C8455-G2 / C8455-G2-MX / C8475-G2の中央SoC（SNP）について、データシート非記載の物理型番・CPUコア数・製造プロセス、およびC8455-G2（67 Gbps）とC8475-G2（91 Gbps）の性能差がポート構成差かSoC/ライセンス差かを一次資料で確認 |
| T36 | P3 | DONE | 2026-12-03：残6件（`ref242` / `ref282` / `ref329` / `ref455` / `ref523` / `ref607`）を `www.cisco.com` 同一パスへ正規化し、HTTP 200到達確認・一次資料本文照合・`accessible`・`verified_at: 2026-12-03`・`publication_date`/`locator` を反映済み |
| T37 | P2 | PARTIAL | 2026-12-03：`BRKDCN-3939`（`ref800` pp.13, 18, 26, 29, 39）で `N9332D-GX2B`＝**`LS12800GX2B`**（12.8T・4×3.2T slices・60MB/slice pair）、`N9364D-GX2A` / `N9348D-GX2A` / `N9K-C9408`＝**`LS25600GX2A`**（25.6T・8×3.2T slices・30MB/slice pair）を確定し `entry-2564` へ反映。さらに `ref796` 本文・発注表で `N9K-C9332D-GX2B`（32GBメモリ）と `N9K-C9332D-GX2B-M`（64GBメモリ）の双方とも末尾8ポート（緑色表示）でワイヤレートMACsecに対応し、`-M` サフィックスが64GBメモリ構成を示すことを確認済み。残件：6コアCPUの物理ベンダー/型番、および高出力光モジュール搭載時のMACsecポート制限の詳細をハードウェア設置ガイドで確認 |
| T38 | P2 | TODO | Cisco Wireless 9178I / 9176 Series Wi-Fi 7 AP（`entry-2565`/`entry-2566`, `ref797`/`ref798`）：データシート非記載のホストCPU・DRAM/Flash容量・Wi-Fi 7 SoC/UWB/BLE物理チップ型番、および `CW9178I` Quad-radio（24 Gbps PHY）と `CW9176ISEC` 専用スキャン無線のハードウェア実装差を一次資料で確認 |
| T39 | P2 | PARTIAL | 2026-12-03（第21回・第24回）：`N9364C-H1` 公式データシート（`ref808`）に加え、`N9K-C93400LD-H1` 個別データシート現行移転先 `nb-06-nexus-93400ld-h1-switch-ds-cte-en.html`（`ref814`、2026-07-23更新）を特定・本文照合し、1RU・48×50G SFP56＋4×400G QSFP-DD・8 Tbps・40MBオンダイバッファ・全ポートMACsec・4コアCPU・32/64GB RAM・128GB SSD・GPS/SyncE/Class C PTPを `entry-2505` / `entry-2568` へ反映済み。残件：`N9K-C9348C8D-H2`（48×100G SFP-DD＋8×400G QSFP-DD・8コアCPU）の搭載Cloud Scale ASIC具体コードおよびHBM有無、`N9332D-H2R`（6コア）とのCPU物理SKU差の一次資料確認 |
| T40 | P2 | TODO | Cisco Wireless 9172 Series Wi-Fi 7 AP（`entry-2569`, `ref804`）：`CW9172I` / `CW9172H` のデータシート非記載ホストCPU・DRAM/Flash容量・Wi-Fi 7 SoC/BLE 6物理チップ型番、およびMerakiクラウド管理モードとのファームウェア／ハードウェア境界を一次資料で確認 |
| T41 | P2 | PARTIAL | 2026-12-03：`Nexus 3550-H` 公式データシート（`ref809`、2021-07-09更新）を照合し Hydra 160（20×QSFP-DD・160レーン）/ 144（36×QSFP・144レーン）・<5ns（最小3.2ns）L1マトリクス・x86管理CPUを `entry-2572` へ追加。残件：`Nexus 3550-T`/`3550-F`/`3550-H` の旧Exablaze `ExaLINK` 時代との基板リビジョン対応、`N35-F-SKL` / `3550-H` 管理CPUの物理Skylake/Xeon SKU、および `3550-H` L1クロスポイントチップ型番を一次資料で確認 |
| T42 | P2 | TODO | Cisco Wireless 9174 Series Wi-Fi 7 AP（`entry-2573`, `ref810`）：`CW9174I` / `CW9174E` のデータシート非記載ホストCPU・DRAM/Flash容量・Wi-Fi 7 SoC・BLE 5.3（BLE 6予定）物理チップ型番、および `CW9172`/`CW9176`/`CW9178I` との無線SoC世代共通性・差別化境界を一次資料で確認 |
| T43 | P2 | PARTIAL | 2026-12-03：`ref811` 再照合で `C9350` 全16モデルの個別スイッチング容量を `entry-2574` へ反映済み。また `N9K-C93400LD-H1` 個別データシート移転先（`ref814`）は第24回で特定・反映済み。残件：全16モデルのx86マルチコアCPU物理SKU、1基 vs 2基 Silicon One `A100/L` 搭載モデルの明確な境界の一次資料確認 |
| T44 | P2 | TODO | Cisco Wireless 9179F（`entry-2575`, `ref813`）：データシート非記載のWi-Fi 7 SoC・ホストCPU・DRAM/Flash容量、およびソフトウェア設定可能指向性アンテナ切替回路のハードウェア実装を一次資料で確認 |
| T45 | P2 | PARTIAL | 2026-12-03：`Cisco IoT Ethernet Switching Portfolio Brochure`（`ref816` p.9）で `IE9300` の `UADP ASIC` 採用明記を確認、第25回で同資料p.12の `ESS9300` 併記を反映、第26回で `ref354`（IOS XE 17.15.x RN, 2026-08-05更新）による `IE9300`/`ESS9300` 統合記載と `IE-9310`/`IE-9320` スタッキング差を `entry-2576` へ反映（`b_cisco_catalyst_ie9300_rugged_series_hig.html` / `b_ie9300_redundancy_cg.html` は404）。残件：`IE-9310`/`IE-9320` 搭載 `Doppler`（UADP）ASICリビジョン、PRP/HSR（`IE-9320-26S2C`/`22S2C4X`/`IE-9310-16P8S4X`）のFPGA/ハードウェア実装境界、およびCPU物理SKUを一次資料で確認 |
| T46 | P2 | PARTIAL | 2026-12-03（第25回）：`IE3300`（`ref819`）と `IE-3400H`（`ref820`）データシート照合により、`IE-3400` での `IEM-3300` 拡張時制限（PoEモジュールはPoE基本筐体のみ、SGT/SGACL非対応）および `IE-3400H` との構成差（IP67/M12固定ポート・MACsec-256・PRP port 1/1-1/4）を `entry-2577` へ反映済み。残件：データシート非記載の搭載ASIC（UADP/Poncat3世代）・CPU物理SKU・バッファ容量の一次資料確認 |
| T47 | P2 | TODO | Cisco Wireless 9171 Series（`CW9171I`, `entry-2578`, `ref818`）：データシート非記載のWi-Fi 7 SoC・ホストCPU・DRAM/Flash容量、およびBLE 5.3からBLE 6へのソフトウェア/ハードウェア対応境界を一次資料で確認 |
| T48 | P2 | TODO | Cisco Catalyst IE3300 Rugged Series（`entry-2579`, `ref819`）：1Gアップリンク機（`8T2S`/`8P2S`）と10Gアップリンク機（`8T2X`/`8U2X`）における `Marvell Poncat3`（`entry-2525`）世代差・物理SKU、および `IEM-3300-4MU=`（2.5G 4PPoE拡張）接続時の内部バックプレーン帯域を一次資料で確認 |
| T49 | P2 | TODO | Cisco Catalyst IE3400 Heavy Duty Series（`entry-2580`, `ref820`）：`IE-3400H`（M12固定ポート・MACsec-256・PRP port 1/1-1/4限定・HSR-PRP Dual Redbox）と `IE-3400`（DINレール拡張型・MACsec-128）で搭載ASIC世代・外付けPHY構成が異なるかどうかの一次資料確認 |
| T50 | P2 | TODO | Cisco Catalyst IE3500 Rugged Series（`entry-2581`, `ref821`/`ref762`）：データシート非記載の搭載ASIC物理型番・TSNフレームプリエンプション（802.1Qbu/802.3br）のハードウェア実装（`Poncat3` 後継または別ダイか）・`ref762` 記載の8GB DRAMとCPU物理SKU・Meraki管理モードでのOTプロトコル非対応境界を一次資料で確認 |
| T51 | P2 | TODO | Cisco Embedded Services 3300 Series（`ESS3300`, `entry-2582`, `ref822`）：データシート非記載の搭載ASIC（IE3200〜3400系 `Marvell Poncat3` との世代差・共通性）、CPU物理SKU、およびメイン基板〜拡張基板間のboard-to-board内部接続仕様を一次資料で確認 |
| T52 | P2 | TODO | Cisco Catalyst IE3200 Rugged Series（`entry-2583`, `ref823`/`ref762`）：`Marvell Poncat3` の商用発注型番・CPU物理SKU（ARM Cortex-A53詳細）、および `IE-3200-8T2S-E`（Unicast MAC 8K）と `IE-3200-8P2S-E`（Unicast MAC 16K）でMACテーブル上限が異なるハードウェア／ソフトウェア要因を一次資料で確認 |
| T53 | P2 | TODO | Cisco Catalyst IE3100 Rugged Series（`entry-2584`, `ref824`）：`IE-3100`/`IE-3105` 全11モデルの搭載ASIC（`Marvell Poncat3` 採用有無または別ダイか）、CPU物理SKU、および上位 `IE3200`（MACsec-128対応）に対するMACsec非搭載境界を一次資料で確認 |

## C. 検証残件

| ID | 優先 | 状態 | 残件・完了条件 |
|---|---|---|---|
| V01 | P1 | TODO | WLC・名称監査・Security・SP・AP・PXF・アクセス・SP横断点検・EARL・QFP・Cloud Scale・XGS/DNX・Silicon One/UADP・その他シリコン/暗号・旧WANで未確認とされた検証結果を補う。対象コミットまたは最新版で build/validate/unittest/audit/build --check、個別CIログの確認。古い対象コミットの未実施検証は遡及して成功としない |
| V02 | P2 | PARTIAL | PR #47統合、回帰42/42。公開46/46 HTTP200・SHA一致、代表操作5/5、印刷3章53頁生成・縮小目視・抽出・折りたたみ復元成功。実機Safari、代表画面全章横断目視、紙実物等は未検証 | [公開・印刷記録](PUBLIC-PRINT-20261202.md)・[診断記録](BROWSER-NAVIGATION-20261202.md) |
| V03 | P2 | DONE | 最新機械棚卸し1523記録/751出典/141図、留保597、フラグ不一致候補0。技術的全件検証とは区別 | [監査JSON](EVIDENCE-INVENTORY-20261202.json) |
| V04 | P2 | DONE | 2026-12-03確認：main CI（`build.yml`）の継続的成功を確認し、R18を完了へ更新（T11詳細台帳 [REVIEW-BACKLOG-20261130.md](REVIEW-BACKLOG-20261130.md) 反映済み） |

## 直近の作業履歴

- 2026-11-30: 全体監査、名称監査第1〜3回。重点名称の編集一巡、全件原本照合は残件。
- 2026-12-01: WLC再構成（a4213d4）、Security再構成（e3d18d2）、SP主要5系列（91d3b77）。各監査記録に実施範囲・制約を保存。
- 2026-12-01: この台帳を初期化。既存の完了範囲を維持し、未確認を完了扱いしない。次回 E02-C。

- 2026-12-01: E02-Cを作業ブランチに保存（89a84c9、b7509e6、f582454）。再生成用workflow 4c1bf0a。生成・検証・公開反映は未確認、次回は同ブランチから再開。

- 2026-12-01: E02-Cの生成コミット確認、PR #1を80feac5でmainへ統合。無線LAN分割ページと出典660件を確認。個別ジョブログ・ブラウザ目視は残件。次回E03-C。

- 2026-12-01: E03-CをPR #2（7c9b467）でmain統合。出典662件、分割ページ確認。個別CIログ・ブラウザ目視は残件。次回E03-D。

- 2026-12-01: E03-DをPR #3（eed81f1）でmain統合。出典666件、分割ページ確認。個別CIログ・ブラウザ目視・実機検証は残件。次回E03-E。

- 2026-12-01: E03-EをPR #4（dfac24b）でmain統合。SP詳細ページ数を7へ訂正、GSR Engine 6追加、出典668件。入口＋7詳細ページ確認。個別CIログ・ブラウザ目視は残件。次回E04-A。

- 2026-12-01: E04-AをPR #5（7fb4f54）でmain統合。EARL独立技術章、出典670件、生成ページ・逆リンク・技術入口確認。個別CIログ・ブラウザ目視は残件。次回E04-B。

- 2026-12-01: E04-BをPR #6（01b0ae9）でmain統合。QFP/PXF/CPP独立技術章、出典674件、生成ページ・逆リンク・技術入口確認。個別CIログ・ブラウザ目視は残件。次回E04-C。

- 2026-12-01: E04-CをPR #7（d4ebe18）でmain統合。Cloud Scale/LSE独立技術章、出典675件、生成ページ・逆リンク・技術入口確認。HBM白書記載差は未解決、個別CIログ・ブラウザ目視は残件。次回E04-D。

- 2026-12-01: E04-DをPR #8（3b1a9fc）でmain統合。XGS/DNX独立技術章、出典681件、生成ページ・逆リンク・技術入口確認。R2/RSP3の個別ASIC同定、個別CIログ・ブラウザ目視は残件。次回E04-E。

- 2026-12-01: E04-EをPR #9（3365ab5）でmain統合。Silicon One/UADP技術章補強、Argon/A100L/Krypton索引、出典685件。生成ページ確認。Q200 FE記載差、製品章のC9350/C9610独立節、個別CIログ・ブラウザ目視は残件。次回E04-F。

- 2026-12-01: E04-FをPR #10（d960d88）でmain統合。その他シリコン・暗号技術章、出典688件、両生成ページ・逆リンク確認。個別CIログ・旧PDF原図・ブラウザ目視は残件。E04全6項目完了。次回E05-A。

- 2026-12-01: E05-AをPR #11（16650af）でmain統合。旧WAN章再構成、出典691件、代表図・順序・生成ページ確認。旧ガイド全原本、個別CIログ、ブラウザ目視は残件。次回E05-B。

- 2026-12-01: E05-BをPR #12（32161ed）でmain統合。ISR 6章・既存図8点を維持、2図・7分類修正。生成コミット1f62763、[作業ブランチ検証](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46649049273) のbuild/validate/unittest/audit/build --checkおよび生成コミットのステップ成功。main生成ページの新規アンカー確認済み。旧資料全原本・ブラウザ目視・main CIは未確認。次回E05-C。

- 2026-12-01: E05-CをPR #13（8a32624）でmain統合。出典693件、既存図19点・5章保持、生成コミット7db4a11。初回CIはaccess_statusのenum違反で失敗、修正後[再検証](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46656808612)のbuild/validate/unittest/audit/build --checkと生成コミット成功。main生成ページの章順・新規アンカー確認。全資料原図・実機・ブラウザ目視・main CIは未確認。次回E05-D。

- 2026-12-01: E05-DをPR #14（755438f）でmain統合。8章・既存図12点保持、出典693件のうち4件再照合・メタデータ更新。生成コミット0974c86、[検証](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46657670677) のbuild/validate/unittest/audit/build --checkと生成コミット成功。main生成ページの章順・新規アンカー確認済み。R2の物理同定、HBM記載差、全原図・実機・ブラウザ目視・main CIは残件。E05完了、次回E06-A。

- 2026-12-01: E06-AをPR #15（250336f）でmain統合。既存17記録・図1維持、6節追加、出典694–697追加（累計697件）、既存4件再確認。生成コミットe5b93e4、[検証](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46660161565) のbuild/validate/unittest/audit/build --checkと生成コミット成功。main生成ページの新規アンカー確認済み。ref516のPID全件再照合、物理ASIC・原図・実機・ブラウザ目視・main CIは残件。次回E06-B。

- 2026-12-01: E06-BをPR #16（019d9e6）でmain統合。ref262 PDF p.3原画像と日本語HTMLで2248TP=Portola、2232PP=Woodside、2248TP-E=Princetonへ訂正。既存10記録・図1維持、6節追加、出典698–701追加（累計701件）。生成コミット7532dc5、[検証](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46661641852) のbuild/validate/unittest/audit/build --checkと生成コミット成功。main新規アンカー確認済み。物理ダイ・Belmont関係・全親/OS対応・全原図・ブラウザ目視・main CIは残件。次回E06-C。

- 2026-12-01: E06-CをPR #17（75bc1f6）でmain統合。既存68記録・6図維持、5節追加、分類11件・図3件修正、出典702–707追加（累計707件）。生成コミット9326e92、[検証](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46662567496) のbuild/validate/unittest/audit/build --checkと生成コミット成功。main新規アンカー確認済み。ref197は取得失敗、ref702はHTML転載、ref707は抽出テキストのみ（画像取得リダイレクト）。K命名・物理同定、CPU資料差、全原図・実機・ブラウザ目視・main CIは残件。次回E06-D。

- 2026-12-01: E06-DをPR #18（870d39e）でmain統合。既存7製品節補強、C9350/C9610独立節追加、出典708–709（累計709件）、ref683–685/345再確認。生成コミット4fde655、[検証](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46664670360) のbuild/validate/unittest/audit/build --checkと生成コミット成功。main新規アンカー確認済み。C9350 PDF pp.24–26原画像確認、C9610 PDFはサイズ制限、図21取得失敗、図22画像と本文例で割当確認。全slot/slice・後発SKU・C9550・全IE原典・物理同定・ブラウザ目視・main CIは残件。次回E06-E。

- 2026-12-01: E06-EをPR #19（46444e9）でmain統合。12節の説明順・粒度を監査、10節補強、C9550独立節追加、全208図/カタログマーカー維持。ref6公式Table 1再確認、ref710–711追加（累計711件）。その他は既存記録に基づく編集であり原本再照合未実施。生成コミット73eb958、[検証](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46666613725) のbuild/validate/unittest/audit/build --checkと生成コミット成功。mainの代表3ページのアンカー確認済み。C9550内部配線・PHY、全原典・物理同定・実機・ブラウザ目視・main CIは残件。E06完了、次回E07。

- 2026-12-01: E07をPR #20（1f81c0c）でmain統合。トップは探索方法、products.htmlは全6分野の詳細ページ一覧、分野入口は設計概要・比較軸、詳細ページは章内目次、技術章は採用製品への導線に整理。比較系列図と関連ページは開閉式。新規4回帰テスト追加。生成コミット304bee5、[検証](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46668948169) のbuild/validate/unittest/audit/build --check・生成コミット成功。full.html・旧アンカーJS・sitemapのblob SHA不変を確認。main代表ページ確認済み。ブラウザ・モバイル目視・main CIは残件。次回E08-C/A。

- 2026-12-01: E08-C/AをPR #21（5d7b33f）でmain統合。全141図台帳生成、4図修正（07/35/38/110）、6図キャプション確認、131図未レビュー。機械フラグは線意味44、汎用キャプション4、aria-label不足2、出典アクセス確認メタデータなし78、定量ラベル候補65（重複あり）。出典ID不明0、直接出典なし0。生成コミットb041b6d、[検証](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46671640888) build/validate/unittest/audit/build --check成功、main台帳再読込確認。原本、視覚、定量の独立検証未実施。次回E08-A、章単位レビュー。図変更時はメモと台帳再生成、将来ステータス更新時に回帰テスト条件も見直す。

- 2026-12-01: E08-A第2回をPR #22（67796b4）でmain統合。LAN・技術総論・共通技術15図修正（SLI/OCI並列リンク、恣意的な継承・一対一対応の矢印撤去、aria-label 2件補完等）。個別25/141図、残116、線意味候補44→33、汎用キャプション4→2、aria-label不足2→0。数値候補65、出典アクセス確認記録なし78は不変。生成コミット052c24c、[検証](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46673367806) figure_audit --check・build/validate/unittest/audit/build --check成功。main台帳確認済み。原本・定量・目視の独立検証は未実施。次回DC・企業WAN優先。[監査](FIGURE-AUDIT-BATCH-20261201-LAN.md)

- 2026-12-02: E08-A第3回をPR #23（c8600c1）でmain統合。DC・企業WAN・技術史16図修正（9500-Rクレジット/データ経路、ASR1000管理/データ系、7000/7700別列、ISRの物理/論理分離等）。個別41/141図、残100、線意味候補33→19、汎用キャプション2→0、aria-label不足0。数値候補65、出典アクセス確認記録なし78は不変。生成コミット9d01654、[検証](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46676921342) figure_audit --check・build/validate/unittest/audit/build --check成功。main台帳確認済み。原本・定量・目視の独立検証は未実施。次回SP・無線優先。[監査](FIGURE-AUDIT-BATCH-20261202-DC-WAN.md)

- 2026-12-02: E08-A第4回をPR #24（13bf226）でmain統合。SP・無線19図修正（NPU外部メモリ、RSP/SFC、NILE/WHALES/UEAの名称階層、CHILLWAVE、SAgE、Split MAC等）。個別60/141図、残81、線意味候補19→0、汎用キャプション0、aria-label不足0。数値候補65、出典アクセス確認記録なし78は不変。生成コミット35ce506、[検証](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46694713574) figure_audit --check・build/validate/unittest/audit/build --check成功。main台帳確認済み。原本・定量・目視の独立検証は未実施。次回候補外の技術史・LAN・共通技術から。[監査](FIGURE-AUDIT-BATCH-20261202-SP-WLAN.md)

- 2026-12-02: E08-A第5回をPR #25（17a4ba5）でmain統合。技術史・LAN・共通技術24図を個別点検（16図修正、8図既存説明確認）。IFC/PBC経路、CPU制御系、ASIC/コア包含、比較列、外付け/内蔵MACsec方式等を改善。個別84/141図、残57。fig-54の包含関係明記は線意味検出の偽陽性1件として記録、汎用キャプション0、aria-label不足0、数値候補65、出典アクセス確認記録なし78。生成コミット368a893、[検証](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46756553157) figure_audit --check・build/validate/unittest/audit/build --check成功。main台帳確認済み。原典・定量・目視の独立検証は未実施。次回DC24図。[監査](FIGURE-AUDIT-BATCH-20261202-LAN-REMAINING.md)

- 2026-12-02: E08-A第6回をPR #26（83c46e1）でmain統合。DC残り24図を個別点検（18図修正、6図既存説明確認）。Nexus 5500 UPC/UCF、Redcastle 4 FA×2 XBAR対応表、M2/ELAM識別、Cloud Scale検索・分類とデータ移送、H系比較、9408 LEM、EPLD更新対象等を改善。個別108/141図、残33。線意味候補2（fig-54、fig-nexus-94はキャプションの明示的機能関係を正規表現が拾えない偽陽性）、汎用キャプション0、aria-label不足0、数値候補65、出典アクセス確認記録なし78。生成コミット454614a、[検証](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46757718364) figure_audit --check・build/validate/unittest/audit/build --check成功。main台帳確認済み。原典・定量・目視の独立検証は未実施。次回企業WAN/セキュリティ/無線12図。[監査](FIGURE-AUDIT-BATCH-20261202-DC-REMAINING.md)

- 2026-12-02: E08-A第7回をPR #27（85b25b9）でmain統合。企業WAN・セキュリティ・無線の残り12図を個別点検（8図修正、4図既存説明確認）。7500 VIP/dCEF、ISR G1/FIOとTRIPOD、ESP QFP世代呼称、Firepower内部リンク、WLC双方向矢印を改善。個別120/141図、残21（SPのみ）。線意味候補2（fig-54、fig-nexus-94の偽陽性）、汎用キャプション0、aria-label不足0、数値候補65、出典アクセス確認記録なし78。生成コミット9c1cb04、[検証](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46758465631) figure_audit --check・build/validate/unittest/audit/build --check成功。main台帳確認済み。原典・定量・目視の独立検証は未実施。次回SP21図。[監査](FIGURE-AUDIT-BATCH-20261202-WAN-SEC-WLAN.md)

- 2026-12-02: E08-A第8回前半をPR #28（f245c08）でmain統合。PXF/GSR/CRS/NCSの6図を個別点検（5修正・1説明確認）。XCMとRPメモリの誤読防止、PSA例外経路、Benes段の機能、FE世代とセル分散、MACsec機能分担を改善。個別126/141図、残15。生成コミットa69d317とmain台帳再読込を確認。再生成workflowは検証ステップ後のコミットを確認したが個別ジョブログは未確認。原典・定量・ブラウザ目視は未確認。次回アクセス系3図・ASR9000系12図。[監査](FIGURE-AUDIT-BATCH-20261202-SP-PART1.md)

- 2026-12-02: E08-A第8回後半をPR #29（8e14ebf）でmain統合。アクセス系3図・ASR9000系12図を個別点検（12修正、3説明確認）。NILE/CYLON、TDM、TOP資源、TCAM、ISM/VSM、PCIe、FPD、FIA統合、同期監視の図を改善。全141図一巡（113修正・28確認）、未レビュー0。線意味候補2（既知偽陽性）、数値候補65、出典アクセス確認記録なし78。生成コミット2d9c6afとmain台帳再読込確認。再生成workflowの個別ジョブログ・原典・定量・ブラウザ目視は未確認。E08-A完了、次回E08-B。[監査](FIGURE-AUDIT-BATCH-20261202-SP-REMAINING.md)

- 2026-12-02: E08-B第1回をPR #30（8ab2f04）でmain統合。fig-42/43/22/55/56の定量候補を一次資料照合、fig-13のref61/62は404で保留。NIAP原画像pp.11–13、Intel CPU仕様3件（ref712–714）、Cisco公式データシート/技術資料。図3件と本文を補強、既存6資料メタデータ更新。定量状態・根拠を台帳生成に追加、回帰テスト追加。生成コミットba56c61、main台帳確認。個別CIログ・ブラウザ目視・全主張の原典照合は未確認。次回E08-B継続。

- 2026-12-02: E08-B第2回をPR #31（9d5bc3b）でmain統合。fig-13/57/58の定量候補を一次資料照合。Cisco公式ウェビナーPDF第7ページ原画像（ref715）でNPU世代別公称値、ref169/170/74のFPD一覧・FN、ref716/717の製品仕様でポート数を確認。旧ref61/62は取得未確認、NPU方向・測定条件は原典に明示なし。初代スロット容量40Gと120G級最大LC値は区別。新規出典3件、既存3件メタデータ更新。生成コミットdad573a、main台帳確認。定量候補8/65確認済み、57未着手、図面個別レビュー114修正・27説明確認。個別CIログ・ブラウザ目視・全主張の原典照合は未確認。次回アクセス系・他SP系。

- 2026-12-02: E08-B第3回をPR #32（9f7eb35）でmain統合。アクセス系・Cisco 10000/uBR10012・CRS-X・NCS 5500の8図（fig-07/08/09/11、fig-router10000-pxf、fig-crs-x-slices、fig-ncs-fe3600、fig-ncs-macsec-lc）を定量候補照合。Cisco公式仕様・原画像およびCisco障害解析文書の転載テキストに基づく。ME3xの装置総バッファと第三者報告のASIC割当/ECC後容量を区別、24CXの排他的ポート構成、uBR固有帯域、NCSの別PID仕様表混入を明示。新規ref718/719、既存14出典メタデータ更新、図8件と本文補強。生成コミット796fb4e、main台帳確認。定量候補16/65確認済み、49未着手。図面レビュー115修正・26説明確認。個別CIログ・ブラウザ目視・全主張の原典照合は未確認。次回LAN系。

- 2026-12-02: E08-B第4回をPR #33（709ff72）でmain統合。C3Kの8候補（fig-03/04/05/06/51/52/53/54）を処理、6図一次資料照合、2図識別名のみで対象外。S88G統合比較・IF数・2MB共有UPB、slice用語の粒度差、CN6230、UADP 1.0/1.1の56/160G・コア数、6MB/ASIC、StackWise-480の空間再利用を明示。ref158は抽出テキスト確認、原画像取得はサイズ制限で失敗。既存6出典のメタデータ更新、図6件・本文補強、対象外ステータスの運用追加。生成コミット8af5dbd、main台帳確認。定量候補22/65一次資料確認、2対象外、41未着手。図面レビュー116修正・25説明確認。個別CIログ・ブラウザ目視・全主張の原典照合は未確認。次回C45/C65。

- 2026-12-02: E08-B第5回をPR #34（dd3b10a）でmain統合。Catalyst 4500/6500の5候補（fig-62/63/46/47/48）を処理、4図一次資料照合、1図識別名のみで対象外。Doc45640・BRKARC-3445・VS-54原画像、公式LC仕様を照合。47xxの256B超条件、WS-X6748のSFP/GE-TX別fabric割当、6708の非連番割当、TIANGANG集約、ASIC数は公開実機報告と明示。既存7出典メタデータ更新、図4件・本文補強。生成コミット4e1f7df、main台帳確認。定量候補26/65一次資料照合、3対象外、36未着手。図面レビュー117修正・24説明確認。個別CIログ・ブラウザ目視・物理ASIC数の独立検証は未確認。次回C9K。

- 2026-12-02: E08-B第6回をPR #35（76c52dc）でmain統合。Catalyst 9000の5候補（fig-cat9k-109〜113）の定量候補を公式白書HTML本文で照合。9200L-48PXG-4Xのポート割当・内部リング、9300X-48HX/24HXのASIC数とNM条件、9400の各core 360Gとeffective 720Gの区別（方向断定を除去）、9606Rの4 LC slot容量とQ200の6 sliceを明示。既存4出典メタデータ更新、図5件・本文補強。生成コミットcb13bcb、main台帳確認。定量候補31/65一次資料照合、3対象外、31未着手。図面レビュー117修正・24説明確認。白書図画像・個別CIログ・ブラウザ目視未確認、9400の方向定義は未確定。次回データセンター固定型/FEX系。

- 2026-12-02: E08-B第7回をPR #36（976a7fe）でmain統合。Nexus固定型/FEXの7図（fig-nexus-78/79/80/97/98/99/100）定量照合。2148T PDF URL修正と原画像、5548P UPC/UCF、BIGSUR TAC本文、BRKDCN-3734別ミラーのslide 18/23/27/57/64/78/80–81原画像、3636C-Rデータシートで確認。Monticelloのポート群と3636C-RのMACsec割当、slide 80の32 QSFP28表記の矛盾を記録。図7件・本文補強、既存7出典メタデータ更新、ref309解析失敗記録。生成コミットa87ba00、main台帳確認。定量候補38/65一次資料照合、3対象外、24未着手。図面レビュー117修正・24説明確認。slide 28原画像取得失敗、物理配線・個別CIログ・公開ページ目視未確認。次回Nexusモジュラー系・横断比較。

- 2026-12-02: E08-B第8回をPR #37（038c148）でmain統合。Nexus 7000/7700の6図（fig-nexus-82/88/89/90/104/105）定量照合。VDCガイド、M3 ELAM、Supervisor比較表、2013/2014 BRKARC-3470で確認。M348XPのELAM 12ポート/ASICとVDC 24ポート/ASICの不一致、F2e/F3のSoC単位とmodule単位の資源差、Fabric 1/2および7700の並列化を明記。図6件・本文・出典6件更新、ref329取得失敗は代替一次資料ref326で照合。生成コミット4761d84。定量候補44/65一次資料照合、3対象外、18未着手。図面レビュー119修正・22説明確認。2013資料原画像取得タイムアウト、物理配線・個別CIログ・公開ページ目視未確認。次回Nexus 9000系・横断比較。

- 2026-12-02: E08-B第9回：Nexus 9000/横断比較7図の定量候補をCisco公式本文と2015資料抽出テキストで照合。既存図SHA維持、手動レビュー・定量台帳を更新。累計51一次資料照合、3対象外、11未着手。ref337原画像はサイズ制限、出典メタデータ・図表記改善・生成検証・ブラウザ目視は残件。[監査](QUANTITATIVE-AUDIT-20261202-NEXUS9K-CROSS.md)。次回ASR1K、Security/WLAN、Silicon One/UADP。

- 2026-12-02: E08-B第10回：ASR1000のfig-asr-67/68を公式ガイド・Cisco資料転載抽出・ESP100基板写真原画像に照合。MARMOT入力128MB/出力8MB、SPA半高4枚/全高2枚、ESP100/200 YODA 2/4、ESP100-X/200-X Gen3 1/2を確認。YODA PPE 62/64と暗号性能20/29Gbpsの資料差を記録。原図SHA維持、出典メタデータと公開本文・図への追記は未実施。累計53照合・3対象外・9未着手。[監査](QUANTITATIVE-AUDIT-20261202-ASR1K.md)。次回Security。

- 2026-12-02: E08-B第11回：FWSM・Secure Firewall 4200の2図を照合。FWSM 6×1GbE、各NP1/2の3×1GbE（Community技術記事）、公式公称5.5Gbpsを区別。4200 slide 7/9/10原画像で暗号内部リンク50/100/200Gbps、Fabric 100/100/2×100Gbps確認。NGFW 65/80/140と65/85/145の資料差、物理/論理CPU表記、固定ポート25/50GE差を留保。既存図SHA維持、公開本文・出典メタデータ未変更。累計55照合・3対象外・7未着手。[監査](QUANTITATIVE-AUDIT-20261202-SECURITY.md)。次回WLAN。

- 2026-12-02: E08-B第12回：WLAN 5図を公式資料と実機報告で照合。C9800-40/80 single/dual QFP、SFP+4/8（Cisco Live原画像）、3502E/3702デュアルバンド・MIMO、3702Eの実機ログ直接参照先発見、4800の0×4監視無線と25アンテナ素子、MR32公式基板写真・Linux DTS追加パッチの部品構成確認。物理チップ同定・全revision共通性・未取得原本は留保。図SHA維持、公開図・本文・出典メタデータ未変更。累計60照合・3対象外・2未着手。[監査](QUANTITATIVE-AUDIT-20261202-WLAN.md)。次回Silicon One/UADP。

- 2026-12-02: E08-B第13回：G300/P200、UADP/EtherSwitchの2図を公式データシートHTMLで照合。SA/LCとSerDes信号速度、共有バッファと外部バッファ、前面ポートとホスト接続を区別。図SHA維持、公開本文・図・出典メタデータ未変更。全65候補のうち62照合、3対象外、未着手0。機械抽出候補の定義範囲でE08-B終了。E08-Dを新設し第9～13回未反映事項を扱う。[監査](QUANTITATIVE-AUDIT-20261202-S1-UADP.md)。次回E08-D。

- 2026-12-02: E08-D第1回、Nexus9000・製品横断比較を編集。図2点・本文3箇所、出典ref720/721追加と既存6件メタデータ補強。生成コミット33d2f2b、[再生成・検証](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46804005829)の図台帳再生成・build/validate/unittest/audit/build --check・生成コミット成功。出典アクセス確認記録なし40→35図、定量監査状態62件維持。原画像未取得・物理同定・公開目視は残件。次回ASR1000/Security。[編集記録](QUANTITATIVE-REFLECTION-20261202-NEXUS9K-CROSS.md)

- 2026-12-02: E08-D第2回、ASR1000・Securityの図4点、本文4箇所、出典ref722–726追加・既存6件メタデータ補強。SIP40半高条件、YODA 62/64 PPEと暗号性能差、FWSMのリンク容量と公称性能、4200の内部リンク・試験条件・単一トンネル性能・資料間差を反映。生成コミットcc9ecf7、[再生成・検証](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46814419801)成功。定量監査62件維持。物理同定・原画像未取得資料・公開目視は残件。[編集記録](QUANTITATIVE-REFLECTION-20261202-ASR-SECURITY.md)。次回WLAN/Silicon One/UADP。

- 2026-12-02: E08-D第3回、WLAN・Silicon One/UADP図7点・本文7箇所、ref727–732追加、既存10件補強。WLC80の1GEポート表記差、Aironet 3702Eログ、4800受信専用無線、MR32のDTSとパッチ、G300/P200の信号レート、EtherSwitch前面・ホスト帯域の区別を反映。生成コミット76f993b、[再生成・検証](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46816207129)成功。定量監査62件維持。原画像未取得資料・物理同定・公開目視は別管理。[編集記録](QUANTITATIVE-REFLECTION-20261202-WLAN-S1-UADP.md)。次回E09。

- 2026-12-02: E09第1回。基準main efad1fb、PR #45統合確認。Chrome 158.0.8127.36、390×844、CPU 4倍スロットリング、5回中央値。codenames 17,111要素/1,523記録/1,443名称、DCL 451.7ms/load 615.1ms、DOPPLER検索同期15.1ms/2フレーム71ms。components 9,290要素、DCL 430.6ms、diagrams 255要素、DCL 41.9ms、sources 732件/1,535要素、DCL 51.1ms。full.html 52,447要素、DCL 3075.5ms/load 3369.6ms、DOPPLER 14.4/217.1ms。初回計測サーバー404処理不具合は修正、[再実測成功](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46823286454)。作業ブランチに検索キャッシュ・差分更新と任意実行ベンチマークを実装（0cdaad6）。[比較run](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46823511175)のbuild/validate等は成功、ブラウザ前後比較と生成コミットは未確認。mainには作業状況のみ記録し、検索コードは未統合。

- 2026-12-02: E09第2回、比較run 46823511175の全工程成功、生成コミット6d1d373、実測JSON前後確認。検索件数・DOM在庫一致。codenames QFP同期10.7→1.3ms、2フレーム40→24.2ms。full.html DCL 1679.6→1879.6ms、load 3467.9→3568.7ms、検索解除387.7→352.7ms。初期表示・全章版描画は残件。次回画面外描画最適化を評価。[比較記録](INDEX-PERFORMANCE-20261202.md)

- 2026-12-02: E09第2回続き。PR #46のTASKS.md競合を既存main履歴保持で解消、最終CI 46825021230成功、squash ef0cfa0、main台帳再読込確認。E09第3回試験：`research/e09-full-rendering-20261202` にscreen限定・full-reference限定のcontent-visibility:auto/contain-intrinsic-size:auto 800pxを試験実装（49645c4）。`scripts/benchmark-full-render.cjs` で前後交互5回・実際に索引を画面内表示、初期描画、アンカー3件、window.find代理試験、print media computed style、file://検索を検証。run 46825351368の生成・検証成功、ブラウザ比較結果未確認。試験CSSはmain未統合。実機Safari・ブラウザUIの検索・印刷実物は未確認。次回同runのログ・JSONから採否判断。

- 2026-12-02: E09第3回試験結果確認。Chrome 158.0.8127.88、390×844、4倍CPU throttle、交互5回。初回案はDCL 1537.3→580.9ms、load 2919.1→1046ms、FCP 268→200ms、DOM52,447・検索1,523記録維持。DOPPLER/QFP/解除2フレーム183.9/138.2/309.3→161.4/20.4/28ms。ただし入力欄可視性は未検証、性能値は条件付き。直接アンカーfig-cat9k-120/ref732失敗（fig-asr-67成功）、window.find代理/print media/file://成功。run 46825351368の失敗を確認し初回案は不採用、JSONは試験ブランチbf2b3f9に保存。保守案9648a5aは.familyだけ遅延・:target存在時無効、索引/出典を除外。比較スクリプトに入力欄可視性・hashchange・findProxy必須を追加。run 46828680569開始、結果未確認。試験CSSはmain未統合。

- 2026-12-02: E09第4回。保守案run 46828680569、生成/静的検証成功、ブラウザ比較は必須hash検査で失敗。現行/試験両方でref732同一ページ内移動失敗、直接3/3・hash2/3、検索欄可視性・file://・印刷media・window.find代理成功。load 3692.8→1660.3ms。描画遅延は不採用、PR #46の現行版維持。試験生データと再現スクリプトをmain保存。[採否記録](FULL-RENDER-20261202.md)。E09定義範囲完了、原因切り分けとブラウザ検証をV02に移管。

- 2026-12-02: V02第1回着手。E09採否記録main ea0774bを再読込し、`research/v02-browser-check-20261202` にscripts/verify-browser.cjsを作成（2dd54a6）。Chrome mobile 390×844/desktop1280×900、4倍CPU throttle、3アンカーの直接/hash/実リンククリック/hash-autoの最終位置履歴、旧index URLからの移動・検索クエリ展開を比較。[run 46829828424](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46829828424) は開始済み、結果未確認。公開サイト実URLではなくローカルHTTPの生成済みHTMLを対象。印刷実物・実機Safari・目視未確認。mainの表示コード未変更。

- 2026-12-02: V02第1回の診断run 46829828424成功、結果b48530d確認。モバイル15/16・PC16/16、ref732連続gotoだけ未到達（scrollY319867、target top176226.58px、6秒）、実click/hash-auto・旧URL・検索展開成功。smooth関与は可能性、内部原因未確定。[診断記録](BROWSER-NAVIGATION-20261202.md)・生データをmain保存。作業ブランチab0f507に全章版限定scroll-behavior:auto、prefers-reduced-motion、fresh/安定判定/カタログ展開/file://追加検査を実装。run 46830300491のbuild/validate成功、ブラウザ比較未確認。公開URLは外部閲覧手段で取得不可、サイト停止とは断定しない。mainの表示コード未変更。

- 2026-12-02: V02第2回、修正検証run 46830300491全工程成功、生成コミットd8212ce。Chrome 158.0.8127.36、390×844/1280×900、4倍CPU throttle。fresh/direct/hash/link/hash-auto各3件、分割/旧URL4件、検索結果からentry-1075展開、file://ref732各1件、両幅42/42成功、pageerror0。全章版のsmooth無効化を採用し、分割版通常時smooth維持、reduced-motion対応。公開サイト・印刷実物・目視・Safari実機はV02残件。

- 2026-12-02: V02第2回続き。PR #47最終CI 46833784961成功、main squash 88f6544、main台帳確認。第3回用branch `research/v02-public-print-20261202` にscripts/verify-public-print.cjs (f360a5e) を作成。sitemap全URL・full/2 assetsのHTTP status/SHA256、代表公開アンカー/検索・カタログ展開、ローカル分割版3ページのPDF生成・pdfinfo/pdftotext/折りたたみ復元・先頭ページPNGを試験。run 46833963388開始済み、結果未確認。PDF/PNGはCI artifact、JSONのみ記録。目視・実機Safariは未確認、印刷テストは紙実物ではない。mainの表示コード追加変更なし。

- 2026-12-02: V02第3回、公開・印刷run 46833963388成功、結果5248c13。公開46/46 HTTP200・SHA256完全一致、旧URL/代表アンカー4/4、DOPPLER検索・entry-1075展開成功、JSエラー0。UADP14頁/ASR1K12頁/出典27頁PDF（全53頁）、折りたたみ復元、縮小レンダリング目視、ページ外文字bbox0、白紙0、出典番号1〜732抽出成功。目視は縮小全頁確認で細部校正ではない。実機Safari・全章画面目視・紙印刷は未確認としてV02 PARTIAL維持。記録・生データ・再現コードをmain保存。次回E11/V03。

- 2026-12-02: E11第1回/V03連携。PR #47最終CI 46833784961のartifact 15581671035を取得し、1523記録・67カタログ・732出典・141図、official1262/other201/pending60、留保586、出典直接なし23、確認済み出典なし581、留保不一致11、出典accessible409/redirected5/not_checked316/unavailable2、関係70件を確認。11件（ROHINI/JANUS/STRIDER-MADMAX/C9500 8 SKU）descriptionを確認しフラグtrueのみ修正（2e46def）。E11第1回報告・原本照合優先順を作業ブランチ保存。run 46834709248開始、生成・候補0・統合未確認。技術主張の新規原本照合なし。次回CI確認後23記録の原本照合。

- 2026-12-02: E11第1回/V03再生成run 46834709248全工程成功、生成コミット939bb09。機械監査JSONの記録1523/出典732/図141・直接出典なし23・確認済み出典なし581を維持、留保586→597、留保不一致候補11→0。V03完了、E11の主張別原本照合は継続。

- 2026-12-02: PR #48最終CI 46835141838成功、main squash 9e5551a、台帳再読込確認。E11第2回、Aironet MALLORCA/ABRAXAS/ACT2とASR9K PLX/AZTECA-DNV/ZOLA-PIZZA BOX/BCM5618を公開ログ・CRS公式guide Table 3-11と照合。ref733–739追加、7記録を補強（4 other、1 official、2 pending維持）、全留保維持、物理型番や全SKU同定は未確定。作業コミットf8d97fc、[run 46835568144](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46835568144) 開始済み。再生成・統合未確認、直接出典なし23→16は予定値。次回確認後残16件。

- 2026-12-02: E11第2回run 46835568144成功（build/validate/build --check/unittest 14/14/figure_audit --check/監査JSON）。一時workflow削除、PR #49 CI [46861186478](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46861186478) 全工程成功、main squash cb4ce98。main監査JSONを再読込し1523記録/739出典/141図/直接出典なし16/留保597を確認。Pages再公開・目視は未確認。次回残16件。
- 2026-12-02: GitHub失敗通知を調査。run 46795443525 は図台帳不一致（test_ledger_current_and_unique）、46823199732 はHTTP二重応答（現行benchmark-index.cjs修正確認）、46825351368/46828680569 は不採用の描画実験のアンカーassertion（PR #47で本体対処）。今後はPR作成前に生成・監査・テストを完了し、一時workflowを除去。必須検証の失敗を隠蔽しない。

- 2026-12-02: E11第3回、NPU FPGA・EPM FPGA・TAM FPGA・PRISM・HULCプロセス・TOPAZ・NL11Kの7記録にref740–747を追加。公式確認2、実機・公開資料3、pending維持2。物理同定・Firepower TAM・ASR9K NL11K/NL12000対応は未確定。FCCラベルはミラーのメタデータのみ、PRISMはAIR-PCM340個体。作業ブランチ `research/e11-direct-source-fpga-wireless-20261202`、監査P3、再生成workflow起動4947e9a。PR未作成、生成・CI・統合未確認。次回再生成確認後に残9件を調査。

- 2026-12-02: E11第3回生成コミット3c0b789、監査JSON 1523/747/141、直接出典なし9。通常CI [46862618357](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46862618357) 成功、PR #50 main a3c911f、監査JSON再読込確認。一時workflow削除。push-run個別ログ未取得。第4回はNFL/QFP刻印/RHL/BCM49408/IPQ8078/IPQ8076/IPQ6010/TCAM2CRの8記録を補強（ref748–751追加、ref2/85/131再確認）。PDF原図目視はNFL/QFP/CC、TCAM2CRは転載抽出テキストのみ。DOPPLER派生名は未確認。第4回ブランチで再生成workflow起動03216ac、PR未作成・生成/CI/main未確認。次回検証後に直接出典なし1件の留保とアクセス確認済み出典なし記録の監査へ。

- 2026-12-02: E11第4回初回run [46863029851](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46863029851) 失敗（ref2等のアクセス状態変更によりFIGURE-AUDIT.json不整合、test_ledger_current_and_unique）。修正5cd39a1でfigure_audit.pyをunittest前に実行・台帳をコミット、生成b7fde5c確認。PR #51通常CI [46872745990](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46872745990) 成功、main cc6de8c、監査再読込1523/751/141、直接出典なし1、アクセス確認済み出典なし575、図定量62/3維持。AGENTS.mdに再発防止手順追記ae058c1。Pages・個別再試行ログ未確認。
- 2026-12-02: E11第5回、公式HTML6資料ref69/350/349/292/293/312の本文・locator・更新日を確認しsource metadataを更新（f157e42）。アクセス未確認記録85件（重複除外）に影響、575→490以下は期待値。記録の全主張・図面の原本照合を完了扱いしない。監査P5、作業ブランチ `research/e11-source-access-p5-20261202`、図台帳再生成を含む一時workflow c5bf0db 起動。生成・CI・main未確認、PR未作成。次回確認後に次の資料群。

- 2026-12-02: E11第5回生成ffbb24c、PR #52通常CI [46907357406](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46907357406) 成功、main 1523714、監査JSON再読込490件・直接出典なし1。図のアクセス確認済み参照なし30→24。第6回ref309/83/270/235/314/241/70/358/221の9資料本文を確認（重複除外121記録に影響）。ref309/314は検索経由の抽出本文のみ、ref309の原図は同一講演別ミラーref310を目視、ref83はHTML抽出、ref235/221は対象ページ原図目視。ref430/220直接取得失敗。監査P6、ブランチ `research/e11-source-access-p6-20261202`、一時workflow24a91d8起動。490→369以下は期待値、PR未作成・生成/通常CI/main未確認。全主張の立証とは別。Pages未確認。

- 2026-12-02: 第6回生成ca7cdcb確認（1523記録/751出典/141図、アクセス確認済み出典なし369、未確認出典299、図のアクセス確認済み参照なし19、留保不一致0）。一時workflow削除、PR #53作成。通常CI [46907940914](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46907940914) 成功、main 1ffbeea9059e6e50722a082ed8a49bd11618eff5、監査JSON再読込。 Pages再確認未実施。

- 2026-12-03: 第7回ref348/61/62/219/256/76/71/115/325/110/225/226/66の13資料を確認、未確認記録67件を対象。ref348/62原画像確認、ref61/219はページ指定URLの抽出本文のみ。ref220のCisco Russia公開転載発見（原PDF未取得）、ref430取得不可。監査 [P7](EVIDENCE-AUDIT-20261203-P7.md) は作業ブランチ。起動d387971。生成未確認。通常CI・main統合・Pages未確認。

- 2026-12-03: 第7回生成734e7df、PR #54 CI [46914939900](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46914939900) 成功、main d43db8c、監査再読込302件・未確認出典286・図参照なし12。第8回ref772（Cisco Russia転載）をASR16記録に追記、ref430はページ指定URL抽出本文取得・画像失敗、ref275/340/342/198本文確認。40記録対象、監査P8、作業ブランチ `research/e11-source-access-p8-20261203`、起動fd40e72。生成485e3d7、アクセス確認済み出典なし262、未確認出典281、図参照なし12。通常CI/main統合/Pages未確認。

- 2026-12-03: 第8回一時workflow削除、PR #55（head ede6d31）。通常CI in_progress、main未統合。 Pages未確認。
- 2026-12-03: 第11回調査（ブランチ `auto/research-20261203-0154`）。Windows `scripts/figure_audit.py` の `/` 正規化修正、`ref81/86/88/236/313/318/319/399` 本文・メタデータ照合、`ref208/252` Cloudflare制限記録、Q200 FIB scale（`entry-1062`：ASIC 10M/5M vs SDM 2M/1M）解消、`C9550`/`N9364E-SP2R`/`N9K-X9836E-SP2R-O`/`N9100 NS4`/`Cisco 8200・8800 K100`/`Acacia 400G ULH・800G ZR+`/`Cisco L800G OSFP LPO` を `ref773`〜`ref780` で一次資料調査。`fig-acacia-coherent-dsp`・`fig-board-peripherals` SVG図解および `data/relations.json` 11関係を追加し、新規課題 `T16`〜`T18` を登録。
- 2026-12-03: 第12回調査（ブランチ `auto/research-20261203-0233`）。T13: CAVP検索でXGStub=Cisco AES 2057（Cat4K ASIC）、Radian=Broadcom AES 1589を確認（ref782/783、一覧のみ）。T18: N9164E-NS4-O設置ガイド（ref781、目次のみ）。新規: Cisco 8100 Series PID表（ref784、entry-2554）。HEAD要求は404を返すためCAVPはGET 200で到達確認。build/validate/scripts配下unittest14件成功。新規課題T19〜T21。
