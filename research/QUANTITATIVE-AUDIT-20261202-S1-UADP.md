# E08-B Silicon One / UADP 定量監査（第13回）

2026-12-02 JST、基準main b3a2385。残り2図をCisco公式HTMLデータシートで照合。図の定量ラベルの訂正は不要と判断し、図本体のSHAを保持した。

- fig-silicon-one-buffer: ref508 Cisco G300 Data Sheet (2026-02-10) Product overview、Table 1、Featuresで102.4Tbps full-duplex SA、512×224Gbps LR SerDes、512 MAC、最大1.6TbE、共有オンダイバッファ、低遅延programmable processor＋複雑フローのRTC柔軟性を確認。ref510 P200 Data Sheet (2025-10-08) Product overview、Table 1、Features、Traffic management、Network processorでSA 51.2Tbps/LC 25.6Tbps full-duplex、512×112G SerDes、最大800GbE、共有オンダイ＋パッケージ内外部バッファ、分散RTCを確認。公称Ethernet容量とSerDes信号レートの単純合計を区別。G300の外部バッファは資料未記載、容量・メモリ種類・物理ダイ数は未確認。G300/P200を排他的なpipeline/RTCとして分類しない。
- fig-cat9k-120: ref362の公式canonical URL https://www.cisco.com/c/en/us/products/collateral/routers/catalyst-8300-series-edge-platforms/catalyst-8000-sm-switch-module-ds.html (2024-06-17) Product highlights、Table 1/4/7でUADP 2.0 mini準拠、C-SM-16P4M2X=16×1G+4×2.5G+2×10G、C-SM-40P8M2X=40×1G+8×2.5G+2×10G、両者ホスト内部2×10Gbps、local line-rate L2 switching、MAC 32000/VLAN 1000を確認。前面片方向ポート合計46/80Gbps対ホスト20Gbpsは算術上2.3/4倍、全フローのホスト経由を前提にしない。ASIC物理個数、内部配線、リンク分散方式、ホスト実効性能は未確認。既存ref362のミラーURLは未確認、公式canonical本文で代替。

## 原典

- ref508: https://www.cisco.com/c/en/us/solutions/collateral/silicon-one/silicon-one-g300-ds.html — 更新2026-02-10、Product overview、Table 1、Features、NPU。
- ref510: https://www.cisco.com/c/en/us/products/collateral/networking/silicon-one/silicon-one-p200-processor-ds.html — 更新2025-10-08、Product overview、Table 1、Features、Traffic management、Network processor。
- ref362の公式canonical: https://www.cisco.com/c/en/us/products/collateral/routers/catalyst-8300-series-edge-platforms/catalyst-8000-sm-switch-module-ds.html — 更新2024-06-17、Product highlights、Table 1/4/7。既存ミラーは未確認。前面ポート容量とホストリンク比は算術値で測定値ではない。データシート中の1GbEポートauto-negotiation説明に10Gの混在表記があるためTable 1の1Gを採用。

## 定量候補全件の終了と留保

65候補のうち62を照合、3を識別名のみで対象外、未着手0。機械抽出候補の定量監査を定義した範囲で終了。ただし公式資料に加え一部でCommunity記事・第三者実機資料・Cisco資料転載テキストを使ったため、全定量値の公式資料による独立証明ではない。全141図の全主張、物理実装、原画像、ブラウザ目視は未完了。第9～13回の公開図・本文・出典メタデータへの反映は未実施。E08-Dで監査記録から編集・出典更新の残件を抽出して反映し、E11/V02で全主張とブラウザの検証を進める。E08親項目はPARTIALのまま。今回のG300/P200 buffer容量・チップレット物理構成、EtherSwitchのASIC数とホスト実効性能も未確定。
