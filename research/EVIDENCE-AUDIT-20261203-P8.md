# E11 第8回：取得阻害資料の回復と追加確認

2026-12-03 JST。基準PR #54 main d43db8c、CI 46914939900成功。1523記録/751出典/141図、アクセス確認済み出典なし302、未確認出典286、図参照なし12。

- ref752: Cisco Russiaが公開した2015-04-22 Oleg TipisovウェビナーのSlideShare転載。slides12–14/19の抽出本文を照合し、ASRカタログのref220参照16記録に追加。MCP、SCOOBY、HT-DP、CPP10/10+、YODA/LUKE、ESP世代の裏付け。原ref220は未取得のまま保持。原PDF・スライド画像は未確認。表紙Public、各ページConfidential表記あり。追加引用は全技術主張を証明するものではない。
- ref430: cBR-8 17.12.1z2公開OSS資料、#page=3179/3208経由で抽出本文取得。印刷pp3179–3180列定義、3200–3202 C8500-12X/12X4QCと1RM/1GD、3204 MACALLANとNGMOD-JURA、3207–3208 STARFLEET群、BIGBANG-STARGAZER/NGWC-INTREPID、MARTIAN/FARSCAPE/BORG/SCORPIONを確認。画像取得2回失敗。アクセス状態は抽出本文取得としてaccessible、元PDF直接取得は未確認。メモリ構成の列挙であり出荷PID・ASICダイの立証ではない。
- ref275: Cisco社員のNexus7000 VDC記事、2020-03-09（更新03-12）、M1/M2、M3、F1–F4の制約と組合せ表、F4のSup3/Fab3。画像未確認。
- ref340: C9200CX白書、2026-03-04更新、UADP2.0 mini、28nm、100G、291Mpps、6MB、ARM4コア最大500MHz、4GB DDR3、ポート割当。本文確認、図画像未確認。
- ref342: IOS XE17.18 System Management Commands、C9300/C9500のFPGA出力例。DopplerDレジスタ名は他派生ASIC名の証明ではない。
- ref198: Catalyst4500日本語設定ガイド、WS-C4506-EとWS-C4500X-32のshow environment例、Xgstub/XPP/VFE2/NFE、VFE/Stub。

5既存資料アクセス確認、新規出典1、16記録への追加引用。アクセス未確認記録40件に影響（重複除外）、302→262以下を期待。既存ID、記録の証拠区分、留保、図の手動監査を維持。DOPPLER A/B/C/Fは直接根拠なしのまま。再生成・CI・main統合は別工程。

生成コミット485e3d7確認。1523記録、752出典、141図、アクセス確認済み出典なし262、未確認出典281、図参照なし12、直接出典なし1、留保不一致0。個別push-runログ未取得。通常PR CI確認後に統合。
