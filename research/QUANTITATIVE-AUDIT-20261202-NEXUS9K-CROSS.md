# E08-B Nexus 9000・横断比較定量監査（第9回）

基準 main f15c6d8。2026-12-02 JST。7図の定量ラベルを現行Cisco公式HTMLおよび旧Cisco資料の抽出テキストに照合。図本体は定量値に訂正を要する相違を認めず、既存SHAを保持。本文・図・出典メタデータの編集は今回行わず、定量状態・根拠を手動レビュー記録と台帳に記録する。

- fig-nexus-86: ref278 Table 2、ASIC Overview、On-die Packet BufferおよびHBM Packet Buffer本文でH1 6.4Tbps/2 slices/40MB、H2/H2R 12.8Tbps/4 slices/80MB、H2Rのみ8GB HBMを照合。N9332D-H2Rデータシートの25.6Tbpsは32×400Gの送受信合算に相当。旧資料の容量表記差・物理HBM構成は別件。
- fig-nexus-92: ref281 N9K-X9716D-GX Line Card節、Fig.20/21前後の本文で16×400G、LS6400GX×2、MACsec ASIC×8、各ASICの前面8・内部8ポート、FM-G×4で6.4Tbps/LCを確認。公式LCデータシートは12.8Tbpsを掲示（16×400Gの送受信合算に相当）。MACsec ASIC物理型番・個別配線・暗号性能は未確認。
- fig-nexus-95: ref306 Product overview、ref18 Table 1/2でN9408集中型、LEM最大8、64×400Gまたは128×200G、LS25600GX2A対応、25.6Tbpsを確認。最大構成の公称値、LEM混成時・実効性能は別。64×400Gの片方向ポート合計に一致。
- fig-nexus-96: ref307 On-die Packet Buffer、HBM Packet Buffer本文でH2R 4 slices、80MBオンチップ、8GB HBM、各slice最大2GB、HBM静的閾値・オンチップ動的alphaを確認。物理HBM個数やパッケージ構成は未確認。
- fig-cross-106: ref337 Cisco Open Class ASR9000 (2015) p.31抽出テキストでOctopus 130nm/60Gbps、Santa Cruz 130nm/90Gbps、Skytrain 65nm/60Gbps、Sacramento 65nm/220Gbpsを照合。PDF原画像取得はサイズ制限で失敗。方向・試験条件は未記載。ref334/335でNexus側識別名を確認、物理ダイ・Nexus側帯域の同一性は未証明。
- fig-cross-107: ref334 N7K-M224XP-23L dev-port-map全24ポートとnum_inst欄を照合：PHYS 6（4ポートごと、左右各3）、MAC_0 2、RWR_0 4、L2LKP 2、L3LKP 2、QUEUE 4、SWICHF 1。前面1–12/13–24で対応群が切り替わる。表示は論理インスタンス、物理チップ数・Linksec対応・L4検索範囲は未証明。ref336は別途SKT–SAC障害例。
- fig-cross-108: ref335 Fabric CRC Detection Overview本文で7018 M1、1枚のXBARにSanta Cruz 2 instances、3-stage fabric、ingress/egress Octopusを確認。S3 CRCはS1/S2起因もあり得る。複数FMを含む装置全体の物理配線・原図画像は未確認。

## 原典

- ref278/307: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-nexus-9300-h-series-switches.html — Table 2、On-die/HBM Packet Buffer。
- ref281: https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/white-paper-c11-737199.html — N9K-X9716D-GX節。
- LCデータシート: https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/datasheet-c78-736677.html
- H2Rデータシート: https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/nexus-9332d-h2r-switch-ds.html
- ref306: https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/nexus9400-series-switches-ds.html
- ref18: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/acl-tcam-in-cisco-cloud-scale-asics-for-nexus-9000-series-switches-white-paper.html
- ref334: https://www.cisco.com/c/en/us/support/docs/switches/nexus-9000-series-switches/218096-troubleshoot-nexus-cheat-sheet-for-begin.html
- ref335: https://www.cisco.com/c/en/us/support/docs/routers/7000-series-routers/116458-technote-product-00.html
- ref336: https://www.cisco.com/c/en/us/support/docs/switches/nexus-7000-series-switches/118959-troubleshoot-hw-arch-nexus7000-00.html
- ref337: https://community.cisco.com/kxiwq67737/attachments/kxiwq67737/6011-events-networking/518/1/CSC%20Open%20Class_13th-ASR-9000.pdf#page=31 — 抽出テキスト確認、p.31原画像取得は12.6MBサイズ制限により失敗。

## 残件

H2Rの8G表記を8 GBへ明確化、fig-cross-107のL3/L4・EDC物理個数に関する表記と診断範囲を再点検。ref278/334–337等のアクセス確認メタデータ、補助データシートの正式登録、原画像、物理同定、公開目視は未反映・未確認。生成スクリプト実行とCIは別途確認が必要。定量候補累計51照合・3対象外・11未着手。次はASR1K 2図、セキュリティ、WLAN、Silicon One/UADP。
