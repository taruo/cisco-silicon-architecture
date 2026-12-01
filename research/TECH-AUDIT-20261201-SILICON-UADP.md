# E04-E Silicon One / UADP
対象 main 9d7ba48。既存2技術章のID・カタログ・図を保持し、読み順と解説を補強。UADPカタログを章末に移動。ref682–684を追加し、ref182/368/425/505のHTML本文を再確認。

- Silicon One: SA/LC/FEの差、Q200の2020年データシートと2025年系列白書でFE記載差、Rx/Tx NPU・SMS・descriptor・VOQ・credit、HBMの役割を説明。C9350のArgon A100/L、C9610 E100/K100×4＋Q200L×1を公式白書から確認。A100LとArgonの索引を新設。C9350の約1.3TとA100系列白書の0.2–1.2Tを区別。C9610のdefault SDMも比較。Kryptonは当初ミラーで取得失敗したが、正規www.cisco.comの設置ガイド本文を確認しref685と索引entry-2503を追加。C9610白書の異ASIC間2:1 oversubscription条件も追記。
- UADP: C9300のIFC/EFC/PBC/IQS/EQS/RWEの役割、局所・別ASIC転送、UADP2/3のEM/LPM/TCAMの実機例、mini/XL/secを整理。既存Doppler対応の留保を維持。
- 残件: C9350/C9610の製品別独立節、全SKUポートマッピング・ASIC刻印、Q200 FE記載差、A100/Lの物理同一性、既存PDF原図、実機、ブラウザ。E06-D/T07/E08/E11/V01/V02に残す。HTML本文を用い、PDF原図の再照合は実施していない。
- 生成・検証結果は別途追記。

検証追記：専用Actionsのbuild/validate/unittest/audit/build --checkを前段に置いた最終生成コミットを確認。PR #9（3365ab5）でmain統合。mainの両技術ページ、Argon/A100L/Krypton、2:1 oversubscription、UADPのEM/LPM例、出典685件を再確認。個別ジョブログ・ブラウザ目視・実機は未実施。
