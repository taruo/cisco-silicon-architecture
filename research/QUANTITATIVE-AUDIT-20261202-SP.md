# E08-B SP定量監査（第3回）

基準 61cf8cd。定量候補8図の一次資料照合（Cisco資料の転載テキストを含む）。数値以外の全主張や第三者報告の原典独立照合とは別。

- fig-07: ref129/130 表6・製品構成、ref718 PDF p.25原画像で24GE/2×10GEを照合。NILE別ポート割当はref127/128の第三者報告であり、原典配線は未確認。
- fig-08: ref120 slide 57原画像のS88G共有UPB 2 MB、ref129/130 表6の装置44/352 MB、ref718 p.25原画像の24CX 44 MBを照合。2 NILE配分22/176 MBとECC後18/146 MBはref127/128第三者報告のまま。
- fig-09: ref718 p.23/25原画像でGE/10GE、24GE＋2×10GE、16GE＋3×10GE、8GE＋4×10GEを確認。ref131 slide 23抽出テキストでTDM構成を参照。個別配線は未確定。
- fig-11: ref719 p.2原画像でASR920装置総バッファ12 MB、1GE/10GEデフォルトqueue buffer 48/120 KBを確認。ref134のCYLON内部構成は第三者報告。全CYLON製品のASIC単体容量ではない。
- fig-router10000-pxf: ref537/538 Cisco障害解析文書転載テキストのPRE1/2 FP節でBackplane Interface ASIC各1、PXF 2/4基。ref634 pp.2,4,5,10原画像でESR-PRE2 RM7000 500 MHz、RP ECC DRAM 1 GB、128 MB/column、総1 GB（8列は除算）、packet buffer 256 MB、uBR10012 WAN 6.4G・RF slot 3.2G full duplexを確認。ESRスロット仕様ではない。
- fig-crs-x-slices: ref599 slide 76/78/81原画像でPAT×2・INBAR×4、PAT 200 Gbps、400G 2 active slices / 200G 1 active sliceを確認。SerDes合算とは別。
- fig-ncs-fe3600: ref377 Figure 7前後およびTable 4でNCS-55A1-36H-S/-SE-Sの4×900G Jericho+とFE3600×1、装置3.6T、3340 MPPSを確認。SerDesリンク帯域ではない。
- fig-ncs-macsec-lc: ref378 Figure 30直前の本文で6 forwarding ASIC×3 MACsec ASIC×2 100GE（18 MACsec ASIC・36ポート）、ref608 Table 2で6 forwarding ASIC・36×100GE line-rate MACsec確認。白書の直後Table 17は別PID NC55-36X100-A-SEの4 ASIC記載で矛盾を明示。

全8図の定量候補の公称値を確認。第三者報告由来のASIC割当・ECC除外後容量、内部配線は確認範囲外。ref718/719追加、既存出典14件のメタデータ更新。図8件と本文を補強。累計16/65図、未着手49図。次回はLAN系（C3K・C45・C65・C9K）を優先する。ブラウザ目視は未実施。
