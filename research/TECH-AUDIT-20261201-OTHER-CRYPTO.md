# E04-F その他シリコン・暗号

対象 main 8dea8c1。既存silicon/other.htmlを独立技術章化、silicon/crypto.htmlを補強し、両方とも全章一括版に収録。既存URL・図・カタログID保持。4500、HULC、CRS、ASR9000から共通章へ逆リンク。暗号カタログを章末に移動。

- ref373 Cisco/IBM 2004年発表、ref686 NIST CAVP概要、ref687 Cisco WAN MACsec診断、ref688 Catalyst4500設置ガイドをHTMLで確認。ref644のCPU資料は検索結果で確認。ref686–688を新規登録。旧K/STRIDER/NPUの比較値は既存根拠から再構成し、PDF原図・全SKUを再検証したものではない。
- K系列の集中検索・PPE/FFE・周辺FPGA、STRIDER-CR/88Gの比較、SPPの188 RISC・47 BIPS、CRSとASR9000の転送/ファブリック分割、FIA統合とVOQを整理。Kの命名由来、K3/K4、6L-E等の資料差、名前の一致とダイ同一性を未解決として保持。
- MACsec/IPsecの保護境界、鍵管理、外付けPHYと内蔵IP、CAVP/CMVP/CCの証明範囲。個々のCAVPレコードは再取得時にフレーム警告が見えたため既存記録を維持し、全件再確認扱いにしない。K150等の採用・物理同定は未確定。
- 残件：T01/T03/T05/T06/T07、E05/E06/E08/E11、V01/V02。図原本・実機・ブラウザの確認は未実施。本文の論理経路はSVG図索引に追加しない。
- 生成・検証結果を別途追記する。

検証追記：専用Actionsのbuild/validate/unittest/audit/build --checkを前段に置いた生成コミットを確認。PR #10（d960d88）でmain統合。mainの両技術章・技術入口、4500/HULC/ASR9000/CRSからの逆リンク、出典688件を再確認。個別ジョブログ、ブラウザ目視、実機は未実施。
