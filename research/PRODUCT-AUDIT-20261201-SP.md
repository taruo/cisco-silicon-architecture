# E02 製品章再構成：SPルータ

対象 main e3d18d2b75b9d03ca3c975586f22335461a57ea4。GSR、CRS、ASR 9000、NCS 5500/5700、Cisco 8000の既存カタログを維持し、分散転送・内部接続・輻輳制御の比較を追加した。5章のカタログを章末へ移動し、既存図5点を対応本文の近くに移動（ID維持）。

- GSR: 0/1と2の通常・例外処理、64-byte内部セルの内訳、CSC許可。
- CRS: LCC/FCCのS1/S2/S3分担、複製、CRS-Xは旧世代の2倍速機能の対象外。
- ASR 9000: 2019年ガイドのVOQ調停とfabricの区別、マルチキャストの例外、EOBC。
- NCS: 単一FA、back-to-back、SFE搭載固定型の3形態、機種別バッファ、局所転送、FE3600/Ramon世代。
- 8000: SA/LC/FE、scheduled fabricとECMP、前面ポート帯域とASIC帯域の区別。

既存Cisco HTML出典178,371,373,375,376,377,378,382,505,605,515の該当本文を確認。新規出典ID・物理ASIC同定はなし。既存出典の全件再照合、全図面の詳細監査、全SKUの帯域・ダイ・診断コマンド検証は未完。PXF、ME/ASR900/920およびASR9000補助章の全面添削は今回の対象外。MDS/UCS保留を維持。

再生成および全検証の結果は別途追記する。

検証追記：専用Actionsのbuild/validate/unittest/audit/build --check後の生成コミットを確認。分割5ページを再取得し、新規見出しとGSR比較表から他4ページへのアンカー書換え（crs.html#crs、asr9000.html#asr9k、ncs.html#ncs55、cisco8000.html#cisco8000）を確認。出典数654を維持。ジョブログ個別確認・ブラウザ目視は未実施。
