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
- [ ] R07 RO、XMENのASR9000開発コード調査。BRKSPG-2904 (2013) slide 72でRO=Trident LC、XMEN=Typhoon LCを確認。NPUの別名ではなくLC識別。PDF原画像は容量制限で取得できず抽出表を確認。
- [ ] R08 SASQUATCH派生とMEシリーズの対応調査。entry-0004–0007、0012/0013、0028/0029から派生・PIDを照合。
- [ ] R09 YETI2と3750Xの対応調査。entry-0003の2960との対応と、3750Xの実機CPU表記・物理SKUを区別。
- [ ] R10 SUPER SOLANOとSSOの関係調査。未確認。
- [ ] R11 Catalyst 9500のCPU型番確認。C9500、9500 High Performance、9500Xを分ける。

## 優先度：中
- [ ] R12 Sup720の帯域算出根拠追加。単方向/双方向、crossbar/fabric、バス、slot、実効packet rateを区別。
- [ ] R13 Skytrainのフレームサイズ別性能追加。entry-0260/0981の60Gbps、FIA・NPU・M2の対応を区別。
- [ ] R14 JANUS・PINNACLEの定量情報補足。entry-0122/0099を起点に各LCの配置・帯域を確認。
- [ ] R15 uBR10012 PRE2の内部接続図追加。entry-2247の10000 ESR PRE2を根拠なく流用しない。
- [ ] R16 5x20U、5x20H、SBETH、MMAの調査。5x20H/UはuBR10012向けBPEであることを公式MC20X20V DSで確認。SBETH/MMAは未確認。
- [ ] R17 STARDUSTのIOSデバッグイメージとの関連調査。entry-1083の暗号認証名から物理ダイやデバッグイメージを同一視しない。
- [ ] R18 旧Catalystの診断コマンド追記。対応機種・IOS/CatOS・出力・実行影響を確認。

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
