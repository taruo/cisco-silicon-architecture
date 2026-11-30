# 既存調査結果の収録監査

2026-11-30 / 起点 main 0c5757882b0f46cf80a2d667405a8fd7b82d9f06

目的：チャット調査→HTML→構造化カタログの収録漏れを検出し、再発を防止する。旧HTMLだけとの比較は十分ではない。取得可能な過去チャットの検索結果と保存HTML、現行カタログを照合。全チャット全文の回収は未完。

## 今回の回収記録

| entry ID | カタログ | 識別名 | 発見経路 | 根拠 |
|---|---|---|---|---|
| entry-2122 | 6500 | COIL | ユーザー指摘・既存調査の再照合 | ref446, ref447, ref450 |
| entry-2123 | 6500 | COIL3 | 公開資料の再照合 | ref448 |
| entry-2124 | 6500 | LEMANS | 公開資料の再照合 | ref449 |
| entry-2125 | 6500 | REVATI | 公開資料の再照合 | ref449 |
| entry-2126 | 6500 | VISHAKHA | 公開資料の再照合 | ref449 |
| entry-2127 | 6500 | DHANUSH | 公開資料の再照合 | ref449 |
| entry-2128 | 6500 | SANTA ANA | 公開資料の再照合 | ref450 |
| entry-2129 | 6500 | METROPOLIS | 公開資料の再照合 | ref141, ref146, ref147, ref338 |
| entry-2130 | wlc | CN5230C-SCP | 過去チャットから回収 | ref390 |
| entry-2131 | wlc | CN5645-NSP | 過去チャットから回収 | ref451 |
| entry-2132 | wlc | NIC_XLE_10G | 過去チャットから回収 | ref452 |
| entry-2133 | asr | JASPER FOREST | 過去チャットから回収 | ref453 |
| entry-2134 | uea | RUDY | 製品章への横断参照回収 | ref440, ref441, ref438 |
| entry-2135 | uea | PEGASUS | 過去チャット候補の再同定 | ref454, ref455 |
| entry-2136 | uea | CRETE | 過去チャット候補の再同定 | ref454 |
| entry-2137 | uea | STRIKER | 過去チャット候補の再同定 | ref454 |

## 既存記録の補強

- entry-0099 PINNACLE：旧ラインカードの採用範囲・revを追加。
- PEGASUSはASR903ではなくASR920の名称として資料に明記。ASR903用のPrime管理パッケージ名を製品名と混同しない。

## 未解決（候補を削除しない）

| 対象 | 状況・次の確認 |
|---|---|
| 4500 K6/K7/K8/K9 | 連番から実在を推定しない。各名称の直接出典を探す |
| WLC 5520/8540 Xeon E5 | 過去回答の型番を製品別に一次資料・実機で確認 |
| WLC DOPPLER、ASTRO、EZMAN | WLC個別PIDとASICコードの対応を再調査 |
| FWSM/ASA CRYPEN | 暗号章に既存記録あり。製品への割当未確定 |
| MONICA | SANTA_MONICAとの別名関係未確定。既存記録を維持 |
| 全製品系列 | 過去チャット全文と旧HTML全版の比較未完。検索結果の限界を明記して逐次回収 |

## 再発防止

新規調査時に識別名、製品、出典、確度、収録先IDを対応づける。未確認候補も台帳に残し、同名異物・別章・表記揺れを区別する。回収記録のentry IDは回帰テストで存在を確認する。

## 第2回回収（2026-11-30）

| entry ID | カタログ | 識別名 | 発見経路 | 根拠 |
|---|---|---|---|---|
| entry-2138 | 4500 | MOBAT | 過去チャット候補の再照合 | ref211, ref458, ref459 |
| entry-2139 | 4500 | PREDATOR | 公開資料の再照合 | ref457 |
| entry-2140 | 6500 | EARL1 | 公開資料の再照合 | ref456 |
| entry-2141 | 6500 | EARL2 | 公開資料の再照合 | ref456 |
| entry-2142 | 6500 | EARL3 | 公開資料の再照合 | ref456 |
| entry-2143 | 6500 | EARL4 | 公開資料の再照合 | ref456 |
| entry-2144 | wlc | YODA / QFP complex | 公開資料の再照合 | ref462, ref463 |
| entry-2145 | wlc | UCS C220 M4 / C240 M4 | 公開資料の再照合 | ref465 |
| entry-2146 | wlc | AIR-CT6870-NIC-K9 | 公開資料の再照合 | ref466 |
| entry-2147 | fwsm | Pentium-class processors | 過去チャットから回収 | ref386 |
| entry-2148 | fwsm | Daughter Card processors | 過去チャットから回収 | ref386, ref36, ref37 |

既存記録の再照合：entry-0108（EARL4/5の区別）、0109、0189/0190（processor revisionのPID対応）、0194/0195/0196（ASTRO・EZMAN・NP5c/QFP）。

残件：JAX、TABOM、K6〜K9は検索で直接根拠未取得。MOBATを回収。WLC Xeon E5の個別型番、CW9800H1、FWSMの個別CPU型番、旧ISR・Nexusの履歴全文照合は未完。PDFの一部は画像取得不可で抽出テキストに依拠。

## 第3回回収・統合候補（2026-11-30）

| entry ID | カタログ | 識別名 |
|---|---|---|
| entry-2149 | 4500 | JAX |
| entry-2150 | 4500 | TABOM |
| entry-2151 | wlc | AIR-CPU-E52609D / Xeon E5-2609 v3 |
| entry-2152 | wlc | AIR-CPU-E52680D / Xeon E5-2680 v3 |
| entry-2153 | wlc | Ice Lake-D (12C) |
| entry-2154 | wlc | Ice Lake-D (20C) |
| entry-2155 | wlc | Programmable multicore network processor |
| entry-2156 | wlc | Ice Lake-D LCC (8C) |
| entry-2157 | wlc | CW9800L / Campus Gateway |
| entry-2158 | wlc | Software CPP |
| entry-2159 | wlc | DPDK 24.11.2 |
| entry-2160 | wlc | WNCd |
| entry-2161 | wlc | CW9800H / CW9800M / CW9800L |

JAX/TABOMの実機ログを再確認。WLC CPUのPIDとCPU仕様は公式EoLで再確認、個別機種割当は一部原典再取得不能のため候補扱い。K6〜K9とKの命名由来は未確定。WLC-HARDWARE-20261130.md と 4500-FPGA-RECOVERY-20261130.md に詳細。カタログ統合と生成物の検証はブランチで実施する。
