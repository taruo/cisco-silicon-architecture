# E11 第1回：根拠監査の最新版棚卸しと留保フラグ

2026-12-02 JST。基準 main 7d2ea83。PR #47の最終CI [46833784961](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46833784961) の research-audit artifact 15581671035（head 3860b72、技術データはmainと同じ）を取得、機械監査結果を確認。V03と連携。原本照合の完了とは区別する。

| 項目 | 件数 |
|---|---:|
| カタログ | 67 |
| 記録 | 1523 |
| 構成図 | 141 |
| 出典 | 732 |
| 公式・一次分類 | 1262 |
| 実機・二次分類 | 201 |
| 部分・未確認分類 | 60 |
| 留保記述あり | 586 |
| 直接出典リンクなし | 23 |
| アクセス確認済み出典なし | 581 |
| 留保不一致候補 | 11 |
| 出典 accessible / redirected / not_checked / unavailable | 409 / 5 / 316 / 2 |
| publisher / document_type / locator / verified_at メタデータあり | 438 / 434 / 390 / 414 |
| 関係台帳 | 90実体・70関係（documented53/observed11/candidate5/inferred1）、48記録 |
| カタログ・本文・図・関係に未使用の出典 | 9 |

各分類は主張の独立検証済みを意味しない。数値は重複し得る。発行日等が原資料に存在しない場合のnullは正当であり、自動で埋めない。

## 留保フラグ不一致11件

実際のdescriptionを確認。次の11件はフラグのみtrueに訂正する。主張・出典・evidence分類・安定IDを変更しない。原本の新規照合ではない。

| 記録 | 留保 |
|---|---|
| entry-0121 ROHINI | 全SKU同一ダイと断定しない |
| entry-0122 JANUS | 番号割当・物理ポート接続未確認 |
| entry-0031 STRIDER / MADMAX | ダイRev・個数、MADMAXダイ/IP直接流用未確認 |
| entry-1045〜1052 Catalyst 9500 8 SKU | 個別CPU型番未確定 |

## 次の原本照合順（E11）

1. 直接出典なし23記録：未確定の名称・部品同定を優先。根拠を原本で確認できた場合のみ追加。既存の未確認記述を保持する。
   - 4500 NFL(entry-0487)、8500 08-1083-02(entry-0223)、Aironet MALLORCA/ABRAXAS/ACT2/PRISM(entry-0439〜0442)、ASA FPGA(entry-0150〜0152)、ASR9K FPD(entry-0339〜0342)、NL11K/NL12000(entry-0278)、DOPPLER A/B/C/F(entry-1085)、HULC実装(entry-0026)、Meraki TOPAZ(entry-0469)、RF(entry-0452〜0454/0456/0457)、TCAM2CR(entry-0233)。
2. アクセス確認記録のない581記録：出典ID単位にまとめ、同一資料の該当箇所から主張を個別照合。アクセス確認のみと主張確認を区別。
3. 部分・未確認60記録、留保ありの記録、関係台帳の候補・推定、図・本文の根拠の範囲を評価。既存監査記録を再利用し重複調査を避ける。
4. 残る全主張は章単位で照合。出典リンクやメタデータの完全性のみで完了としない。T系・R系の残件を尊重。

留保フラグ修正後の再生成・監査JSONは試験ブランチで実行し、結果確認後に統合する。

## 再生成・検証結果

[run 46834709248](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46834709248) 全工程成功、生成コミット939bb09。記録1523、出典732、図141、直接出典なし23、アクセス確認済み出典なし581を維持。留保597、留保不一致候補0。生データ EVIDENCE-INVENTORY-20261202.json。V03完了、E11原本照合は継続。
