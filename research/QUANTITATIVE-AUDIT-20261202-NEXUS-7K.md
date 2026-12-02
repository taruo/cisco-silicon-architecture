# E08-B Nexus 7000/7700定量監査（第8回）

基準 a3e6310。Nexusモジュラー系のうち6図を先行。Cisco公式HTML本文、2013/2014 Cisco Live資料を照合。

- fig-nexus-82: ref276 2013 slide 35–38抽出テキストでM1 80G、M2 240G、F2/F2e 480G、Fab1 46G×5、Fab2 110G×5確認。slide 37/38画像取得はタイムアウト。7004はFMなし。
- fig-nexus-88: ref288 Interface Allocation、Tables 18/20/22、M3 guidelinesで2/4/6 ASICと24×10G/6×40G/2×100Gを確認。ref193はN77-M348XP-23Lを2 F4 ASIC各12ポートと記載、VDCガイドと不一致。後者の24ポート群を採用、物理ダイ対応未確定。
- fig-nexus-89: ref288 Interface Allocation, Tables 8/10/14でF312FQ 6×2×40G、F312CK 12×1×100G、F348XP 6×8×10G確認。全revisionの物理パッケージ数の独立検証は残る。
- fig-nexus-90: ref289 Supervisors表でSup1 2 core/1.66GHz/8GB、Sup2 4/2.13/12、Sup2E 8（dual quad）/2.13/32、Sup3E 8 Broadwell DE/2.0/64。ref290 Table 2でSup2/2E確認。待機Supと合算しない。
- fig-nexus-104: ref326 slide 33/34原画像でF2e/F3の60/148Mpps（L2とL3個別）、4×10G/8×10G・2×40G・1×100G、MAC 16K/64K、FIB 32K/16Kと64K/32K、CL 16K/16Kを確認。module FIB同値、MAC/CL合算は特定設定。ref329取得タイムアウト、代替一次資料ref326。コード名自体の独立同定は別工程。
- fig-nexus-105: ref326 slide 37/38原画像で7000 110G×5、7700 220G×6（550G/1.32T per slot）、3-stage crossbar、図示LC/FM ASIC 1/2基。7700の110Gは2×55Gの1組、FM当たり2組。7004対象外、実効帯域はLCとFM依存。

6図の定量候補照合、図6件・本文補強、6出典メタデータ更新とref329取得失敗記録。累計44一次資料照合、3対象外、18未着手。2013年資料の原画像、ref329、物理配線、公開ページ目視は未確認。次回Nexus 9000の4図・横断比較。
