# E08-B Nexus固定型・FEX定量監査（第7回）

基準 9a9e0e1。公式資料およびCisco Live 2018の別ミラーの原画像・本文を照合。

- fig-nexus-78: ref262のURLを/c/en/usへ修正しPDF p.3原画像でrmon 0–5各8 HIFと上位ASIC 6・4 uplinkの診断図を確認。ref700 Table 1で48×1GE、4×10GE、片方向公称1.2:1。ASIC 6の物理型番未確定。
- fig-nexus-79: ref264 PDF p.5原画像でUPC 8×1/10GEまたは8×1/2/4/8G FC、各port専用12G UCF link（20% overspeed）、100×100単段crossbarを確認。ref263製品概要と照合。
- fig-nexus-80: ref266 Unicast Traffic Flow And BufferingのNexus 6001/7.1(3)N1(1)本文で12×10G/3×40Gの共有Ingress 16MB・Egress 9MB、UCはegress満杯後ingress、MCはegressで保持・廃棄。25MB一体プールではない。
- fig-nexus-97: ref310 slide 18/57原画像でChimay/Leffe共用、Haggan Trident3 32×QSFP28＋2×10G SFP(MC)、Boddington Tofino 48×10/25G＋6×40/100G QSFP、BearValley×3。基板識別とASIC名を区別。
- fig-nexus-98: ref310 slide 23/27原画像でBCM56970、4×1.6T、42MB=4×10.5MB、64 QSFP28=48＋16 MACsec、8 BearValley、Tyskie/MIFPGA0/1。slide 28画像取得失敗のため個別pipe-port配線は未確認。ref309取得試行は解析失敗。
- fig-nexus-99: ref310 slide 64原画像、slide 63抽出テキストで3×6MB=18MBの出力バッファと各16ポート。Buffer 0=9–12/21–24/33–36/45–48、1=5–8/17–20/29–32/41–44、2=1–4/13–16/25–28/37–40。ref309解析失敗。
- fig-nexus-100: ref310 slide 78/80/81原画像で4GB GDDR5/port groupのIngress VOQ・16MB内蔵Egress、4 Jericho+と2 XBAR、各9前面ポート、29–36のみ4 BearValley経由。slide 80の32 QSFP28は同図28+8と矛盾、ref321 Table 3/Configurationで36、8 MACsec、16GB、7.2T合算（線速は115B超）。ref309解析失敗。

7図の定量候補照合、図7件・本文補強、既存7出典メタデータ更新、ref309の取得失敗を記録。累計38一次資料照合、3対象外、24未着手。slide 28の画像取得、物理配線、公開ページ目視は未確認。次回Nexusモジュラー系。
