# E08-A 通信事業者向け図面（第8回・前半）

基準 709db9d。既存SVG構造・キャプションとresearch/layout.htmlの該当製品節を照合。原典・定量・ブラウザ目視は別工程。

- fig-router10000-pxf: PRE1/2のXCMを共有メモリと誤読させる線を削除。uBR ESR-PRE2のRPメモリ・PXFメモリ仕様を物理配線から分離。
- fig-gsr-engine2: PSA例外時のRawQ/LC CPU経路、CSC調停と省略範囲を明記。
- fig-crs-benes: S1分散、S2/S3交換・複製、並列要素省略を明記。
- fig-crs-x-slices: PAT×2/INBAR×4、legacy 200G mode、CDR箱と物理個数の区別を確認。
- fig-ncs-fabric: FE3600とFE9600 (Ramon)の世代差、Ingress FAのセル分散と同一FA内局所転送を明記。
- fig-ncs-macsec-lc: 各FAのMACsec機能分担を直列配線と誤読させる線を削除。

計6図（5修正、1既存説明確認）。残り15図（アクセス系3、ASR9000系12）。出典ID維持、定量値変更なし。原典・実機・ブラウザ目視未実施。
