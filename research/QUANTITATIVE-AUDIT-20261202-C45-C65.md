# E08-B Catalyst 4500/6500定量監査（第5回）

基準 aece500。候補5図を個別照合。

- fig-62: ref203 Cisco Doc45640転載PDF pp.2–3の原画像でASTRO 8×10/100・1G backplane、NiceR 4GE、LEMANS 8×10/100/1000を確認。管理トラフィックもSERDESを共有。Cisco旧URLは製品TechNotes一覧にリダイレクト。
- fig-63: ref197 BRKARC-3445 slide 30/31/32の転載PDF原画像で4 Stub MACsec、4×2×6G、48GE/12×SFP+を照合。ref201で48G/slot・12G/group・1:1/2.5:1、4712の筐体制約。非ブロッキング条件256B超（4712は1×10G+2×1G/group）。
- fig-46: 機械検出のSup2T/PFC4・Sup6T/PFC4-Eは製品/機能カード識別名のみ。定量仕様なし。世代同定はE01/E11で扱う。
- fig-47: ref620 Table 2-40/50で4×12GE、2×20Gbps、1.2:1。SFP型channel 1/2=偶数/奇数、GE-TX型=25–48/1–24。ROHINI4/JANUS2/SSA2はref35公開実機ログ、ref148コミュニティ報告で確認。物理ダイ数の独立確認は未実施。
- fig-48: ref620 Table 2-56で8×10GE・2×20Gbps・2:1、channel 1=2/3/6/8, channel 2=1/4/5/7。ref141 VS-54原画像で2 R2D2/TIANGANG集約。ref35の公開show asic slotログでR2D2 8、TIANGANG 4、METRO_ARGOS 2、SSA 2。正確な物理配線・個体差・実機ログの独立検証は残る。

4図の定量候補を一次資料と照合（ASIC数の公開実機ログは第三者提供、独立検証ではない）。1図は識別名のみで対象外。図4件・本文補強、既存7出典のメタデータ更新。累計26一次資料照合、3対象外、36未着手。ブラウザ目視は未実施。次回Catalyst 9000。
