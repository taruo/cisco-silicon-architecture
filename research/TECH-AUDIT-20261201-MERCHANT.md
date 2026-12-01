# E04-D XGS / DNX

対象 main e0dc904。既存silicon/merchant.htmlを独立章とし全章一括版にも掲載。既存URL、記録、図IDを保持。Nexus3000/3600-R/9500とNCS5500/5700から逆リンクを追加。

- ref676–681（BroadcomのTrident4/Tomahawk3/DNX/Jericho2とCiscoのNCS/Nexus R診断）を新規追加。メーカーのNPLプログラム性、HBM選択、credit、入口VOQの証拠を確認。ref377/378はCisco公式HTMLを確認。既存ref309/313/314のデータはカタログから利用し、原図・全SKUを再検証したとはしない。
- XGSのMMUとパイプ別共有単位、DNXのPP/TMとcredit、深いバッファ・eTCAM、Jericho/Qumran/Ramon、固定・モジュラー構成、入力discardから出口輻輳への診断を説明。Trident4のプログラム性とQumranの集中型を明示し、固定/可変の二分法を避ける。メーカー型番とCisco採用は別の証拠。
- 未完：Nexus R2の個別ASIC、ASR900 RSP3のBCM型番、全SKU/パッケージ、旧Cisco Live PDF原図、全図照合、実機とブラウザ。T04/T07/E05-D/E08/E11/V01/V02へ継続。
- 生成・検証は別途記録する。

検証追記：専用Actionsのbuild/validate/unittest/audit/build --checkを前段に置いた生成コミットを確認。PR #8（3b1a9fc）でmain統合。mainの商用ASICページ、製品章からの逆リンク（Nexus固定型/9000、NCS）、技術入口、出典681件を再確認。個別ジョブログ・ブラウザ目視・実機確認は未実施。
