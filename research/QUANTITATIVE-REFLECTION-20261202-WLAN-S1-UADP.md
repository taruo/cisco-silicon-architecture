# E08-D 第3回：WLAN・Silicon One/UADPの公開資料反映

基準main f2e8c12。第12/13回定量監査の指摘を公開本文・図へ反映。既存ref392を直接引用し重複登録しない。公式HTML・NIST認証・DTS・Linuxパッチ・Aironet 3700およびMR32 PDF原画像を再確認。

- fig-wlc-9800-hw: C9800-40の内蔵SFP/SFP+は4ポート、C9800-80は8ポート（拡張Bay 1を除く）。公式Deployment Guideは80の概要・OIR欄で8ポートの1GE/10GE対応を示唆する一方、Front PanelおよびSupported SFP欄は6×10GE＋2×1/10GEと記載する。全8ポートの1GE対応は断定しない。QFP complex数から物理ASIC数は推定しない。 [20] [727]
- fig-26: 3502Eは2.4/5 GHz各2×3:2、最大300 Mbps/無線（40 MHz、短GI）、有線1GbE。NIST認証は88W8364を支持するが、C suffixや88W8063・BCM54610の個別基板対応は第三者部品調査による。 [100] [101] [102] [728]
- fig-27: 3700系列の公称無線仕様は4×4:3、80 MHz・256QAMで最大1.3 Gbps。AIR-CAP3702E-A-K9 V01（IOS 15.3(3)JA1）の転載実機ログはRadio0=8764/Q2、Radio1=8864/Q5を示す。P1020と周波数帯対応は同ページの第三者部品欄、NIST認証は88W8764Cの対応を支持する。全BOM・全revisionを証明するものではない。 [392] [729] [100] [101]
- fig-28: 4800は通信用無線2系統に加え、送信0・受信4系統（0×4）の受信専用Analytics Radioを持つ。Flexible Radio Assignmentでは2.4/5 GHz、Dual 5 GHz、または5 GHz通信＋2.4/5 GHz監視を選択する。16素子Hyperlocationアンテナは位置推定用で、16空間ストリームを意味しない。 [730]
- fig-32: MR32のLinux DTSはEspressoという基板識別名、BCM53016互換、128 MiB RAM、BLEノード等を記録する。2020-08-22のLinux追加パッチの実機報告はBCM53016A1（1 GHz、2コア）、BCM43520×2（各2×2:2）、BCM43428（監視用1×1:1）、BCM20732 BLE、128 MiB NANDを列挙する。Cisco MRシリーズデータシートp.2の基板写真とp.6の比較表は2通信無線＋専用デュアルバンド監視無線、BLE、1GbE/PoEを支持するが、個別チップ型番・全基板revisionの公式BOMではない。 [117] [731] [732]
- fig-silicon-one-buffer: G300の公称SA容量102.4 Tbps（最大64×1.6TbE）に対し、512×224 Gbps SerDesの信号レート合計は114.688 Tbps。P200はSA 51.2 Tbps、LC 25.6 Tbps、512×112 Gbps SerDes、最大800GbEに対応する。いずれも信号レートの積とEthernet容量は別指標。G300の低遅延プログラマブル処理は複雑フローに対するRTCの柔軟性も備えるため、P200の分散RTCと排他的な分類にはしない。P200はオンチップ共有バッファとパッケージ内外部バッファを持つが、具体的な容量・メモリ種別・ダイ構成は未確定。 [508] [510]
- fig-cat9k-120: 公式Table 1の前面ポート構成から算出した片方向合計は16P4M2Xが46 Gbps（16×1＋4×2.5＋2×10）、40P8M2Xが80 Gbps（40×1＋8×2.5＋2×10）。ホスト内部接続はいずれも2×10 Gbps。比は2.3:1／4:1だが全フローがホストを通るわけではなく、モジュール内L2転送能力や実測性能の比ではない。L3サービスはホスト側SVIを使用する。データシートの1Gポート説明には10G/100Gという混在表記があるためTable 1の1Gを採用。ASIC数、内部配線、ホスト実効性能は未確定。 [362]

- ref727–732追加、ref20/100/101/102/117/362/392/463/508/510補強。ref362を公式canonicalへ変更（旧URL https://meraki-go.xgslb-v3.cisco.com/c/en/us/products/collateral/routers/catalyst-8300-series-edge-platforms/catalyst-8000-sm-switch-module-ds.html は第13回記録のとおり未確認）。BRKEWN-3628は前回の原画像確認記録を保持するが今回再取得不可のため新規ref727はnot_checked。Cisco Press原PDFおよびMR32単独PDFは引き続き未取得。実機報告の全revision共通性、物理ダイ、実測性能は未確定。WLC80の1GE対応ポート数の資料内差を新規記録。
- 定量監査第9～13回の編集反映はこの変更で一巡。全原典・物理同定・公開ブラウザ表示はE11/T系/V02に残す。次回E09の索引性能実測。
