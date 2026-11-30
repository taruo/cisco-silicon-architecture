# E02 製品章再構成：Security

対象 main の a4213d4e9854b95102d1c16000242d661831993a。FWSM、ASA / Firepower、Secure Firewallを対象とし、既存カタログ・関係台帳・安定IDを維持した。

- FWSM: NP1/2、NP3、CPの選択経路を既存図fig-39で修正。6×1GbEの合算と実効FW性能を区別。Cisco Community記事648は技術解説であり製品BOMの公式証明ではない。
- ASA / FTD: LINA/SnortとNIC offloadの分岐、接続生成・例外、routed/BVIでの転送先決定、診断観測点を追記。
- Secure Firewall: 中継フローoffload、IPsec、DTLS暗号の役割を分離。既存図fig-sec-4200-offloadを維持。
- 新出典648–654はHTML本文確認。物理ASIC名や数量の新規断定なし。既存出典全件の原本照合、図面の全面監査、チップ型番・配線の同定、全SKU性能比較は未完。

編集元はlayout、fig-39、sources。再生成・validate・unittest・audit・CI・ブラウザ目視の結果はこの記録作成時点で未確認。次の製品章はSPルータ。MDS/UCS独立章は保留。
