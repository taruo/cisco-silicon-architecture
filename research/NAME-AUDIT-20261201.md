# 名称階層監査 E01（第2工程・第2回）

対象: `0825d2f19b6ac9f60d0fb5bc75f58a8078f487f3`。前回の重点語112件の分類棚卸しに基づき、23記録・12カタログを修正。記録ID・名称・機種・出典・根拠分類・留保フラグは維持。索引の種別は検索用であり確認状態や物理ダイの同一性を意味しない。

- EARLの世代をarchitectureに統一。FRU対応を保持。PFC4-Eは転送コントローラ名称としてfunctionに分類、単一ASICへの統合と固有ダイ名未確定を明記。[Sup6T白書](https://www.cisco.com/c/en/us/products/collateral/switches/catalyst-6500-series-switches/white-paper-c11-737405.html)（ref145）。
- LSEは公開転送系列、LSE2はスケーラビリティ分類としてotherを維持。[APIC 5.0ガイド](https://www.cisco.com/c/en/us/td/docs/switches/datacenter/aci/apic/sw/5-x/verified-scalability/cisco-aci-verified-scalability-guide-501.html)（ref272）でFX2の一部がスケール上LSEであってもLSE2機能に対応することを確認。
- QFP 3.0は転送ASIC世代。[8500設定ガイド](https://www.cisco.com/c/en/us/td/docs/routers/cloud_edge/c8500/software-configuration-guide/c8500-software-config-guide/overview-of-c8500/overview-c8500.html)で8500と8500Lの処理差を確認。WLCのハードウェアQFPとISRの論理QFP/Software CPPを分離。関係台帳の9800-40/80のQFP complex数1/2は物理パッケージ数・ASR1000とのダイ同一性を保証しない。関係は変更しない。
- SASQUATCH-Iの候補はsiliconに分類するがpending維持。同名Meraki基板はboard。DOPPLER D/Eは証拠範囲に合わせ診断・機能名上の識別とし、A/B/C/Fは未確認のまま。UADP暗号認証名を物理ダイ扱いしない。NGWCは計画、NG3Kはプラットフォーム。HULCのIOSプロセス・パスをdiagnosticへ。JAX/TABOMは関係台帳でもfirmware_designで変更しない。

| 記録 | 名称 | 旧分類 | 新分類 | 種別 |
|---|---|---|---|---|
| entry-0004 | SASQUATCH-I | other | silicon | 内部転送ASICコード派生（転送ASIC派生候補） |
| entry-0504 | UADP（Sup9-E） | function | silicon | 無線機能ASIC |
| entry-0109 | EARL6 / PFC2 | other | architecture | 転送アーキテクチャ世代 |
| entry-0132 | PFC4-E | silicon | function | 転送コントローラ名称（統合ASIC実装） |
| entry-0222 | QFP 3.0 | board | silicon | 公開転送ASIC世代名 |
| entry-0023 | HULC LED Process | other | diagnostic | IOSプロセス |
| entry-0024 | src-hulc / src-sasq | other | diagnostic | ソースパス識別 |
| entry-0027 | HULC multifs / Warm Upgrade / TB / LICENSE / Collect Entropy | other | diagnostic | IOS機能・プロセス識別（部分確認） |
| entry-0037 | NGWC | other | architecture | 有線・無線統合のアーキテクチャ計画 |
| entry-0051 | DOPPLER Crypto | silicon | function | ASIC内暗号実装 |
| entry-2190 | EARL1 | silicon | architecture | 転送ハードウェア世代 |
| entry-2191 | EARL1+ | silicon | architecture | 転送ハードウェア世代 |
| entry-2192 | EARL1++ | silicon | architecture | 転送ハードウェア世代 |
| entry-2193 | EARL2 / EARL2-A | silicon | architecture | 転送ハードウェア世代 |
| entry-2194 | EARL3 / EARL3-A | silicon | architecture | 転送ハードウェア世代 |
| entry-0693 | EARL8 | other | architecture | 転送エンジン系列 |
| entry-0725 | LSE | other | architecture | 公開転送系列（Leaf Spine Engine） |
| entry-0726 | LSE2 | other | other | ACIスケーラビリティ分類（物理ASIC名ではない） |
| entry-0193 | QFP | function | silicon | ハードウェアQFP転送ASIC系列 |
| entry-0056 | DOPPLER D | function | diagnostic | エミュレーション・FPGAレジスタ上の識別 |
| entry-0057 | DOPPLER E関連詳細 | other | diagnostic | 公式機能名に現れる派生識別（物理SKU未確定） |
| entry-1082 | UADP MSC | other | diagnostic | 暗号認証実装名 |
| entry-1083 | UADP SEC / Stardust 2.28.10 | other | diagnostic | CAVP実装・動作環境 |

## 検証・残件

カタログ正本を更新し、build.pyの行・検索レコード・逆引きの生成規則を変更箇所について再現。変更前HTMLの断片との完全一致を確認。既存split-site.cjsのgenerateで全43ページを生成、1519記録・139図・647出典・2503安定ID・内部リンクの検査成功。変更分割ページ: lan-switching/classic.html、lan-switching/6500.html、data-center/9000.html、enterprise-wan/asr1000.html、wireless/index.html、silicon/uadp.html、reference/components.html、reference/codenames.html。コンテナからGitHubへの接続ができないためPython全再生成、validate.py、unittest、audit.pyは未実施。CI・ブラウザ・全図目視・全出典原本再検証は未実施。E01全体は未完了。残りの説明文・図・関係台帳・その他の名称の監査を継続する。
