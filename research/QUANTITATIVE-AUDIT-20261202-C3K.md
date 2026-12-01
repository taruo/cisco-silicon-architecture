# E08-B Catalyst 3K定量監査（第4回）

基準 fa5ca07。定量候補8図を個別判定。

- fig-03: ref120 slide 52/53原画像。比較設計48×GE＋4×10GE、STRIDER×4＋MADMAX×1→S88G×1、90→25W。ASIC名中の88Gは名称だがキャプションの実数も照合。
- fig-04: ref120 slide 53/54/55/57原画像。QSGMII 12、XGXS 4、PCIe 1、共有2 MB、4 DP・2 FC。slide 55のslice＝DPとslide 57のslice 2組は粒度が異なる。全ASICのIF数であり各slice数ではない。
- fig-05: 検出ラベルSTRIDER88Gは固有ASIC名のみ。図の定量仕様値なし。名称の独立同定・系譜はE01/E11の範囲。ref120 slide 53はS88Gと2960-S初採用を確認。
- fig-06: ref120 slide 52原画像で90/25W、比較設計48×GE＋4×10GE。65W差、約72.2%低減は算術。装置電力や実測条件は非対象。
- fig-51: 検出ラベル3560G / 3750Gは製品系列名のみ。図の定量仕様値なし。名称と採用系譜の原典独立照合はE01/E11の範囲。
- fig-52: ref156 Table 5 pp.14–15原画像でCN6230/MIPS64、ref160転載CPU Complexで800 MHz・4 core・4 GB DDR3 ECC・2 GB Flash。ref158 p.117抽出テキストで24×1GE＋2 uplink/ASIC、48ポート2 ASIC・24ポート1 ASIC、ref618 slide 22原画像で6×40G=240G・空間再利用480G。ref158原画像取得はサイズ制限で失敗。
- fig-53: ref158 p.118とp.133 Table 7の抽出テキストで6 MB/ASIC確認。ref618 slide 16原画像で初期48ポート版総12MBと整合。ref158原画像取得はサイズ制限で失敗。
- fig-54: ref159 印刷頁64–65（PDF pp.67–68）原画像。1.0単一コア56 Gbps、1.1 2コア/パッケージ最大160 Gbps（80/core）。公称aggregate、物理ダイ構成・測定条件は未確定。

6図一次資料照合、2図は識別名のみで定量対象外。図6件・本文補強、既存6出典のメタデータ更新。累計22確認済み、2対象外、41未着手（65候補）。ref158原画像はサイズ制限で取得できず、数値は抽出テキスト確認。ブラウザ目視は未実施。次回Catalyst 4500/6500。
