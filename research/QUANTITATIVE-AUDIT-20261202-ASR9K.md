# E08-B ASR9000定量監査（第1回）

基準 cf3d284。図の定量候補のみを本文・一次資料と照合。図全体の原典検証とは別。

| 図 | 結果 | 根拠・確認範囲 |
|---|---|---|
| fig-42 | 確認 | NIAP ST v1.1 Table 4 pp.11–13原画像でCPU型番、Intel ref712–714のCPU Specificationsで70/54/45 W。TDPと装置消費電力を区別 |
| fig-43 | 確認 | 同資料で2.00/2.70/2.10 GHzベースクロック。Turbo・実測性能とは別 |
| fig-22 | 確認 | ref179 機能と利点、[英語版](https://www.cisco.com/c/en/us/products/collateral/routers/asr-9000-series-aggregation-services-routers/datasheet-c78-744035.html) Features and benefits。固定1.6T＋20HG PEC 2T＝3.6T全二重容量。8HG PECは800G。固定ポート組合せはいずれも片方向1.6T、送受信合算値とは区別 |
| fig-55 | 確認 | ref64 Introduction, Fabric Overview, Tomahawk、ref174 Features。3段、9006/9010 RSP型、9912/9922専用SFC最大7枚。旧Typhoonは5枚、9906/9910は専用最大5枚 |
| fig-56 | 確認 | ref173 Table 2でアプリ用CPU2基＋XR用1基、ref172 Table 2でカード全体40物理コア。個別CPU型番は未確定 |
| fig-13 | 未確認 | 本文世代表と図は一致、ref61/62のPDF取得は404。原典の帯域定義・条件は未確認 |

新規一次資料ref712–714、既存6資料のメタデータ更新。5図の定量候補確認、1図取得阻害、残59図未着手。原典未確認の数値は変更しない。図面のブラウザ目視は未実施。
