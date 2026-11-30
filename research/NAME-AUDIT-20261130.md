# 名称階層監査 E01（第2工程・第1回）

対象: `be894026a8fb175f24144245246b455036b2ba3e`。全 1519 カタログ行と 1519 検索レコードを対応付け、重点語を含む名称 112 件を抽出した。下表は現行分類・索引分類・出典IDの棚卸しであり、全件の個別出典原本再検証や正しい分類の認証ではない。

## 確認結果と修正

- 資料の分類基準における製品・基板名と共通設計基盤の混同を解消。製品／FRU、基盤・計画、プロジェクト／基板、公開系列、内部コード／型番、機能、FPGA更新対象、ソフト／診断／認証環境の8区分に整理。各区分は独立した名前空間である。
- HULC（entry-0008）とLOTR（entry-0001/0009）、MIRAGE（entry-0010）、PIXAR（entry-2078）、NGWC/NG3K（entry-0037/0038）は別識別対象。既存の根拠・留保を維持。全SKUやRTL継承は未確定。
- SASQUATCHは転送ASIC系列（entry-0028）とMerakiの基板コード（entry-0464）という同名別実体。STRIDER/MADMAXの統合説明はref120、個別ダイ・SKU・刻印は留保。
- UADPは公開系列（entry-2075）、DOPPLERは内部コード（entry-0055/1077）。D/E/Gは根拠の範囲が異なる。A/B/C/F（entry-1085）の存在を連番で推定しない。StardustはCAVP認証環境（entry-1083/0419）、別ASIC名ではない。
- EARLはref517およびref520にEncoded、ref150にEnhanced。Cisco公式の[5000 advisory](https://www.cisco.com/c/en/us/support/docs/csa/cisco-sa-20010413-cat5k-8021x.html)、[6500 SIP/SPA設定ガイド](https://www.cisco.com/c/en/us/td/docs/interfaces_modules/shared_port_adapters/configuration/6500series/sipspasw/76cfgsip.html)、[6500メッセージガイド](https://www.cisco.com/c/ja_jp/td/docs/sw/lanswt-core/cat6500swt/smg/004/6222-01/6222-01-1.html)の公開検索結果でも両表記を確認。5000→6500で改名と断定できない。方法ページに既存出典付きで併記。原本全体の再検証ではない。
- EARL5/PFC1（entry-0108）はarchitecture、EARL6/PFC2（entry-0109）はother。類似世代の索引分類不統一を確認。PFC4-E（entry-0132）はカード系列と統合ASICを一つの分類に含めるため、物理ASIC名と混同し得る。次回カタログと索引型の見直し対象。
- LSE（entry-0725）は統合転送系列、LSE2（entry-0726）はACIスケール分類。いずれも索引はother。前者のarchitecture化と後者の扱いは分類体系・実機根拠を確認して決める。
- QFP（entry-0193/0618）はWLCの物理ASICとISRの論理機能で区別。CPP（entry-0619/0280/0530/0531）はソフト制御、サービスプロセッサ、ASIC系列と文脈が異なる。ESPはFRU/基板。JAX/TABOM（entry-2149/2150）はFPGAイメージ・設計識別、物理型番は未確定。EPLD/FPDは更新対象と実チップを分離する。

## 重点語の候補台帳

| 記録 | 名称 | 現行種別 | 検索分類 | 出典ID |
|---|---|---|---|---|
| [entry-0001](../docs/full.html#entry-0001) | LOTR | 製品プラットフォーム／HW・SWリリース | board | 56, 400, 401, 413, 409, 411 |
| [entry-0004](../docs/full.html#entry-0004) | SASQUATCH-I | 内部転送ASICコード派生（転送ASIC派生候補） | other | 57 |
| [entry-0005](../docs/full.html#entry-0005) | SASQUATCH-CR | 内部転送ASICコード派生（転送ASIC派生） | silicon | 8, 628, 629 |
| [entry-0006](../docs/full.html#entry-0006) | SASQUATCH 4G | 内部転送ASICコード派生（転送ASIC派生） | silicon | 58 |
| [entry-0007](../docs/full.html#entry-0007) | SASQUATCH 8G | 内部転送ASICコード派生（転送ASIC派生） | silicon | 58, 627 |
| [entry-0008](../docs/full.html#entry-0008) | HULC | 共通ハードウェア設計基盤／プラットフォーム | architecture | 56, 121, 123, 402, 403, 404, 405, 426, 427 |
| [entry-0009](../docs/full.html#entry-0009) | LOTR | 初期製品プラットフォーム／HW・SWリリース | board | 56, 400, 401, 413, 409, 411 |
| [entry-0010](../docs/full.html#entry-0010) | MIRAGE | LOTR派生の製品開発識別 | board | 122, 56, 414, 415 |
| [entry-0012](../docs/full.html#entry-0012) | SASQUATCH-I | 内部転送ASICコード派生（転送ASIC識別） | silicon | 8, 58 |
| [entry-0013](../docs/full.html#entry-0013) | SASQUATCH-CR | 内部転送ASICコード派生（転送ASIC識別） | silicon | 8, 58 |
| [entry-0014](../docs/full.html#entry-0014) | STRIDER | 内部ASICコード（ポートASIC） | silicon | 120 |
| [entry-0015](../docs/full.html#entry-0015) | STRIDER-CR | 内部ASICコード（ポートASIC派生） | silicon | 120 |
| [entry-0016](../docs/full.html#entry-0016) | MADMAX | 内部ASICコード（スイッチングASIC） | silicon | 120 |
| [entry-0017](../docs/full.html#entry-0017) | MADMAX-CR | 内部ASICコード（ファブリックASIC派生） | silicon | 120 |
| [entry-0018](../docs/full.html#entry-0018) | STRIDER88G / S88G | 統合ASIC | silicon | 120 |
| [entry-0019](../docs/full.html#entry-0019) | STRIDER88GSCR | ASIC派生 | silicon | 124 |
| [entry-0020](../docs/full.html#entry-0020) | HULC MIC | CPUインターフェース | function | 120 |
| [entry-0023](../docs/full.html#entry-0023) | HULC LED Process | IOSプロセス | other | 56, 405 |
| [entry-0024](../docs/full.html#entry-0024) | src-hulc / src-sasq | ソースパス識別 | other | 123 |
| [entry-0025](../docs/full.html#entry-0025) | src-common / src-strider | 共通／STRIDER固有ソースパス | diagnostic | 402, 403, 404 |
| [entry-0026](../docs/full.html#entry-0026) | HULC running config / DAI / DHCP Snooping | IOSプロセス識別 | diagnostic | 直接リンクなし |
| [entry-0027](../docs/full.html#entry-0027) | HULC multifs / Warm Upgrade / TB / LICENSE / Collect Entropy | IOS機能・プロセス識別（部分確認） | other | 428, 429 |
| [entry-2078](../docs/full.html#entry-2078) | PIXAR | 製品プラットフォーム／SDM互換性識別 | board | 410, 409, 120, 160 |
| [entry-0028](../docs/full.html#entry-0028) | SASQUATCH | 転送ASICの内部コード系列 | silicon | 1, 160 |
| [entry-0029](../docs/full.html#entry-0029) | SASQUATCH-I | 転送ASIC派生 | silicon | 161 |
| [entry-0031](../docs/full.html#entry-0031) | STRIDER / MADMAX | 内部ASICコード（ポート／Fabric） | silicon | 120, 168, 618 |
| [entry-0037](../docs/full.html#entry-0037) | NGWC | アーキテクチャ計画 | other | 157 |
| [entry-0038](../docs/full.html#entry-0038) | NG3K | プラットフォーム系列 | board | 157, 166 |
| [entry-0039](../docs/full.html#entry-0039) | DOPPLER（UADP 1.0） | 内部転送ASICコード／公開世代 | silicon | 157, 159, 347, 618 |
| [entry-0040](../docs/full.html#entry-0040) | UADP 1.1 | 公開ASIC世代名 | silicon | 159 |
| [entry-0051](../docs/full.html#entry-0051) | DOPPLER Crypto | ASIC内暗号実装 | silicon | 157 |
| [entry-0079](../docs/full.html#entry-0079) | K10 + UADP | 複合構成 | other | 33, 197 |
| [entry-0093](../docs/full.html#entry-0093) | UADP（Sup8-E） | 無線終端ASIC | silicon | 197, 185 |
| [entry-0504](../docs/full.html#entry-0504) | UADP（Sup9-E） | 無線機能ASIC | function | 200 |
| [entry-2149](../docs/full.html#entry-2149) | JAX | FPGAイメージ／設計識別 | diagnostic | 467, 468 |
| [entry-2150](../docs/full.html#entry-2150) | TABOM | FPGAイメージ／設計識別 | diagnostic | 467, 469 |
| [entry-2189](../docs/full.html#entry-2189) | EARL | 転送系列／Encoded Address Recognition Logic | architecture | 517, 520 |
| [entry-2190](../docs/full.html#entry-2190) | EARL1 | 転送ハードウェア世代 | silicon | 516, 517 |
| [entry-2191](../docs/full.html#entry-2191) | EARL1+ | 転送ハードウェア世代 | silicon | 516, 517 |
| [entry-2192](../docs/full.html#entry-2192) | EARL1++ | 転送ハードウェア世代 | silicon | 516, 517 |
| [entry-2193](../docs/full.html#entry-2193) | EARL2 / EARL2-A | 転送ハードウェア世代 | silicon | 516 |
| [entry-2194](../docs/full.html#entry-2194) | EARL3 / EARL3-A | 転送ハードウェア世代 | silicon | 516 |
| [entry-0095](../docs/full.html#entry-0095) | EARL7 | 転送アーキテクチャ | architecture | 143, 144 |
| [entry-0102](../docs/full.html#entry-0102) | EARL8 | 転送アーキテクチャ | architecture | 4, 145, 153 |
| [entry-0107](../docs/full.html#entry-0107) | EARL | 転送エンジン名称 | architecture | 150 |
| [entry-0108](../docs/full.html#entry-0108) | EARL5 / PFC1 | 転送アーキテクチャ世代 | architecture | 144, 154, 456 |
| [entry-0109](../docs/full.html#entry-0109) | EARL6 / PFC2 | 転送世代 | other | 35, 141, 154, 456 |
| [entry-0132](../docs/full.html#entry-0132) | PFC4-E | 統合転送ASIC／カード系列 | silicon | 145 |
| [entry-2140](../docs/full.html#entry-2140) | EARL1 | 転送アーキテクチャ世代 | architecture | 456 |
| [entry-2141](../docs/full.html#entry-2141) | EARL2 | 転送アーキテクチャ世代 | architecture | 456 |
| [entry-2142](../docs/full.html#entry-2142) | EARL3 | 転送アーキテクチャ世代 | architecture | 456 |
| [entry-2143](../docs/full.html#entry-2143) | EARL4 | 転送アーキテクチャ世代 | architecture | 456 |
| [entry-0998](../docs/full.html#entry-0998) | UADP 2.0 mini | 転送SoC | silicon | 183 |
| [entry-1011](../docs/full.html#entry-1011) | UADP 2.0 | 2コアASIC | silicon | 182 |
| [entry-1012](../docs/full.html#entry-1012) | UADP 2.0 XL | 2コアASIC | silicon | 182 |
| [entry-1013](../docs/full.html#entry-1013) | UADP 2.0sec | 単コアASIC | silicon | 182 |
| [entry-1034](../docs/full.html#entry-1034) | UADP 3.0sec shared buffer | ASIC内メモリ | function | 341 |
| [entry-2111](../docs/full.html#entry-2111) | DOPPLER G embedded CPU | 組み込み制御コア（設計案） | function | 438, 341 |
| [entry-1057](../docs/full.html#entry-1057) | UADP 3.0 interconnect | ASIC間接続 | function | 12 |
| [entry-0693](../docs/full.html#entry-0693) | EARL8 | 転送エンジン系列 | other | 267 |
| [entry-0799](../docs/full.html#entry-0799) | Forwarding Engine EPLD | FPGA/EPLD識別 | diagnostic | 292, 293 |
| [entry-0802](../docs/full.html#entry-0802) | Inband EPLD | FPGA/EPLD識別 | diagnostic | 292, 293 |
| [entry-0725](../docs/full.html#entry-0725) | LSE | Leaf Spine Engine | other | 270 |
| [entry-0726](../docs/full.html#entry-0726) | LSE2 | ACIスケール分類名 | other | 272 |
| [entry-0618](../docs/full.html#entry-0618) | QFP（論理機能） | 転送機能の呼称 | function | 242 |
| [entry-0619](../docs/full.html#entry-0619) | CPP | 転送処理ソフトウェア／ドライバ | diagnostic | 246 |
| [entry-0217](../docs/full.html#entry-0217) | ESP100-X / ESP200-X | ESP基板（ASIC名ではない） | board | 22 |
| [entry-0530](../docs/full.html#entry-0530) | CPP10 | 転送ASIC系列 | silicon | 220, 229 |
| [entry-0531](../docs/full.html#entry-0531) | CPP10+ | 転送ASIC系列 | silicon | 220 |
| [entry-0555](../docs/full.html#entry-0555) | ESP5 | FRU / 転送基板 | board | 22 |
| [entry-0556](../docs/full.html#entry-0556) | ESP10 | FRU / 転送基板 | board | 22, 220 |
| [entry-0557](../docs/full.html#entry-0557) | ESP10-N | FRU / 非暗号型 | board | 22 |
| [entry-0558](../docs/full.html#entry-0558) | ESP20 | FRU / 転送基板 | board | 22, 220 |
| [entry-0559](../docs/full.html#entry-0559) | ESP40 | FRU / 転送基板 | board | 22, 220 |
| [entry-0560](../docs/full.html#entry-0560) | ESP100 | FRU / 転送基板 | board | 22, 220 |
| [entry-0561](../docs/full.html#entry-0561) | ESP200 | FRU / 転送基板 | board | 22, 220 |
| [entry-0562](../docs/full.html#entry-0562) | ASR1000-ESP100-X | FRU / 転送基板 | board | 22 |
| [entry-0563](../docs/full.html#entry-0563) | ASR1000-ESP200-X | FRU / 転送基板 | board | 22 |
| [entry-0222](../docs/full.html#entry-0222) | QFP 3.0 | 製品・世代名称 | board | 7 |
| [entry-2243](../docs/full.html#entry-2243) | PXF | Parallel eXpress Forwarding | architecture | 536, 544, 546 |
| [entry-0280](../docs/full.html#entry-0280) | CPP | パケットプロセッサ | other | 69 |
| [entry-0193](../docs/full.html#entry-0193) | QFP | データプレーンASIC | function | 19, 20 |
| [entry-2144](../docs/full.html#entry-2144) | YODA / QFP complex | 転送処理識別 | silicon | 462, 463 |
| [entry-2158](../docs/full.html#entry-2158) | Software CPP | ソフトウェア転送実装 | function | 478 |
| [entry-0464](../docs/full.html#entry-0464) | SASQUATCH | 基板コード | board | 115 |
| [entry-2162](../docs/full.html#entry-2162) | Silicon One | 公開アーキテクチャ／シリコン系列 | architecture | 505, 507, 501 |
| [entry-2075](../docs/full.html#entry-2075) | UADP | 公開アーキテクチャ／ASIC系列名 | architecture | 368, 347, 11 |
| [entry-0055](../docs/full.html#entry-0055) | DOPPLER | 内部転送ASICコード | silicon | 10, 25, 157, 347, 368 |
| [entry-0056](../docs/full.html#entry-0056) | DOPPLER D | UADPデータプレーン識別 | function | 31, 342 |
| [entry-0057](../docs/full.html#entry-0057) | DOPPLER E関連詳細 | ASIC派生識別・物理SKU未確定 | other | 344, 359 |
| [entry-0058](../docs/full.html#entry-0058) | DOPPLER G関連詳細 | 転送ASIC | silicon | 30, 348, 355 |
| [entry-0059](../docs/full.html#entry-0059) | UADP 2.0 XL | 公開ASIC世代・派生名（製品上のASIC派生） | silicon | 11, 13 |
| [entry-0060](../docs/full.html#entry-0060) | UADP 3.0 | 公開ASIC世代・派生名（製品上のASIC世代） | silicon | 11, 12 |
| [entry-0069](../docs/full.html#entry-0069) | UADP 2.0 | 公開ASIC世代・派生名（転送ASIC） | silicon | 182 |
| [entry-0070](../docs/full.html#entry-0070) | UADP 2.0 mini | 公開ASIC世代・派生名（転送ASIC / SoC） | silicon | 183, 184 |
| [entry-0071](../docs/full.html#entry-0071) | UADP 2.0sec | 公開ASIC世代・派生名（転送・暗号ASIC） | silicon | 182 |
| [entry-0072](../docs/full.html#entry-0072) | UADP 3.0sec | 公開ASIC世代・派生名（転送・暗号ASIC） | silicon | 184 |
| [entry-0073](../docs/full.html#entry-0073) | Silicon One Q200 | 転送ASIC | silicon | 11, 184 |
| [entry-1077](../docs/full.html#entry-1077) | DOPPLER（UADP 1.0） | 内部ASICコード／公開世代の対応 | silicon | 347, 157 |
| [entry-1080](../docs/full.html#entry-1080) | DOPpler Examiner / dope.sh | 低レベル診断 | diagnostic | 350 |
| [entry-1082](../docs/full.html#entry-1082) | UADP MSC | 暗号実装名 | other | 353 |
| [entry-1083](../docs/full.html#entry-1083) | UADP SEC / Stardust 2.28.10 | CAVP実装・動作環境 | other | 98 |
| [entry-1084](../docs/full.html#entry-1084) | DOPPLER G | ASIC共用 | silicon | 348, 355 |
| [entry-1085](../docs/full.html#entry-1085) | DOPPLER A / B / C / F | 未確認の派生名 | other | 直接リンクなし |
| [entry-1086](../docs/full.html#entry-1086) | UADP 2.0m / 2.0sec | 仕様差異 | other | 346, 182, 183 |
| [entry-1116](../docs/full.html#entry-1116) | Doppler Misc 0x311 | FPGAレジスタ値 | diagnostic | 358 |
| [entry-1146](../docs/full.html#entry-1146) | Doppler Magic Decoder | 開発関係者の資料 | other | 367 |
| [entry-1152](../docs/full.html#entry-1152) | Doppler UADP / Silicon 1 | 特許上のプラットフォーム分類 | diagnostic | 369 |
| [entry-1066](../docs/full.html#entry-1066) | Doppler Misc Reg | FPGAレジスタ名 | diagnostic | 342 |
| [entry-1069](../docs/full.html#entry-1069) | Doppler Frame Descriptor | 診断構造体 | diagnostic | 343 |
| [entry-2101](../docs/full.html#entry-2101) | BIGBANG-STARGAZER / NGWC-INTREPID | 筐体・RPBOARDTYPE識別 | board | 430 |
| [entry-0419](../docs/full.html#entry-0419) | STARDUST | 認証動作環境識別 | diagnostic | 98 |

## 検証と残件

現行full.htmlと編集元の同一方法ブロックを照合し、編集元の置換を反映した一括版から既存split-site.cjsのgenerateを実行した。変更される分割ページはabout.htmlのみ。43 ページ、1519 記録、139 図、647 出典、2503 安定ID、内部リンク検証成功。Python全再生成・テスト・CI・ブラウザは未確認。カタログ個別分類の修正は今回未実施。次回は分類不統一をカタログ正本と検索分類に反映し、候補以外の名称・説明文・図・関係台帳を監査する。E01全体は未完了。MDS/UCS独立章は保留。
