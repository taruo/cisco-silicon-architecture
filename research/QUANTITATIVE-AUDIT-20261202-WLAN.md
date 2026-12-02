# E08-B WLAN定量監査（第12回）

2026-12-02 JST、基準main 3ec3dab。無線LAN系5図の定量ラベルをCisco公式資料・原画像と照合。チップ名・周波数帯対応・論理構成に関する第三者実機資料の証拠強度は別に記録。既存図の定量ラベルに変更を要する誤りは認めなかったため、図本体のSHAを維持。

- fig-wlc-9800-hw: ref462 BRKEWN-3013 2019 slide 17/27付近の転載テキストとCisco Live BRKEWN-3628 2023 PDF p.12原画像でNP5c、10G PHY、SFP+×4/×8、Astro、Single/Dual QFP、別暗号チップ、バッファ・CPU制御接続を確認。公式Deployment Guideと9800-40データシートで内蔵10GE/1GE 4/8を確認。QFP complex数は物理ダイ・パッケージ数ではない。9800-80拡張ポートを除く。ref463 PDFは50.1MB制限で原画像取得失敗、別Cisco Live原画像で代替。
- fig-26: Cisco Aironet 3500公式データシートTable 1で3502Eのデュアルバンド2.4/5GHz、2×3:2、最大300Mbps（40MHz、短GI）、1GbEを確認。ref102のAIR-CAP3502E-A-K9部品調査で各無線の88W8364C/88W8063、PowerPC460、BCM54610を再照合。NIST #2421/#2745 Hardware Versionsでは3502e/iと88W8364の対応を確認、C suffixとRFチップ、全revision・物理バスは公式仕様による確認ではない。
- fig-27: Cisco公式Aironet 1700/2700/3700 Deployment Guide（2014-10）p.2原画像で4×4:3、80MHz最大1.3Gbps、Enterprise Mobility 8.5設計ガイドの3700節で2.4/5GHzデュアルバンドを確認。DeviWiki AIR-CAP3702E-A-K9（VID V01、A0、IOS 15.3(3)JA1の転載実機ログ）でRadio0=8764/Q2、Radio1=8864/Q5、PowerPC 800MHz、第三者部品欄P1020を確認。ref100/101 NIST Hardware Versionsは3702と88W8764Cの認証対応を支持するが8864の物理型番や全BOMを証明しない。従来未特定のログ参照先を発見、公開図の出典追加は未実施。
- fig-28: Cisco Aironet 4800 Getting Started Guide Access Point Features、Antennas and Radios、Internal Antennasと公式データシートでFlexible 2.4/5GHz、Dedicated 5GHz、Analytics（2.4/5GHz対応、listen-only 0×4）、BLEを確認。25アンテナ素子=4 dual band+4 single band+16 Hyperlocation+1 BLE送信。BLE受信は16素子側。第三無線は受信専用で16空間ストリームを意味しない。Flexible radioは監視モードもあり。AP-COS CPU・物理IC型番は別途調査、ref114 FCC原本未確認。
- fig-32: Cisco MR Seriesデータシートp.2基板写真とp.6比較表の原画像で2.4GHz/5GHzクライアント無線、専用デュアルバンドWIDS/WIPS、BLE、1GbE/PoE、2×2:2を確認。ref117 Linux DTSのEspresso/BCM53016 compatibleと128MiB、追加パッチ2020-08-22の実機記録でBCM53016A1 1GHz 2core、BCM43520 2基（an+ac/bgn各2×2:2）、BCM43428 abgn 1×1:1、BCM20732 BLE、128MiB NANDを照合。DTS単体には全チップ型番が明記されない。パッチは実機調査であり公式BOMではない。MR32単独データシートPDF取得タイムアウト、公式MRシリーズ資料で代替。

## 原典・代替資料

- Cisco Live BRKEWN-3628 (2023): https://www.ciscolive.com/c/dam/r/ciscolive/apjc/docs/2023/pdf/BRKEWN-3628.pdf#page=12 — p.12原画像。ref462転載テキスト https://pdfcoffee.com/brkewn-3013-pdf-free.html — slide 17、Life of a Packet。ref463は容量制限（50,089,586 bytes）。
- Cisco Catalyst 9800-40/80 Deployment Guide: https://www.cisco.com/c/en/us/td/docs/wireless/controller/technotes/8-8/b_cisco_catalyst_9800_wireless_controller_series_dg.html — model別内蔵ポート。
- Cisco Aironet 3500データシートTable 1: https://www.cisco.com/c/ja_jp/products/collateral/wireless/aironet-1250-series/data_sheet_c78-594630.html — 3502E、2.4/5GHz、MIMO、PHY速度、1GbE。ref102 https://deviwiki.com/wiki/Cisco_AIR-CAP3502E-A-K9 — 第三者部品調査。
- Cisco Aironet 1700/2700/3700 Deployment Guide: https://www.cisco.com/c/en/us/td/docs/wireless/technology/apdeploy/8-0/Cisco_Aironet_3700AP.pdf#page=2 — p.2原画像。旧HTML版はretired.htmlへリダイレクト。
- Cisco Enterprise Mobility 8.5 Design Guide（3700節）: https://www.cisco.com/c/en/us/td/docs/wireless/controller/8-5/Enterprise-Mobility-8-5-Design-Guide/Enterprise_Mobility_8-5_Deployment_Guide/ch7_HREA.html#page=60
- 3702E実機ログ・部品調査: https://deviwiki.com/wiki/Cisco_AIR-CAP3702E-A-K9 — Bootlog、Radio0/1、VID V01、P1020は部品欄。ref100/101 NIST CMVP https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2421 および https://csrc.nist.gov/projects/cryptographic-module-validation-program/certificate/2745 — Hardware Versions。
- Cisco Aironet 4800 Getting Started Guide: https://www.cisco.com/c/en/us/td/docs/wireless/access_point/4800/quick/guide/ap4800getstart.html — Access Point Features、Antennas and Radios、Internal Antennas。データシート https://www.cisco.com/c/en/us/products/collateral/wireless/aironet-4800-access-point/nb-09-air-4800-acces-ds-cte.html — Integrated antenna。
- Cisco MR Series datasheet: https://www.cisco.com/c/dam/global/en_uk/solutions/meraki/pdf/meraki_datasheet_mr.pdf — p.2/p.6原画像確認。MR32単独PDF https://meraki.cisco.com/lib/pdf/meraki_datasheet_MR32.pdf は取得タイムアウト。
- ref117 Linux DTS: https://code.googlesource.com/linux/torvalds/linux/+/3c8f504b3a486e4e984ac8dc619eba3afa24cec4/arch/arm/boot/dts/bcm53016-meraki-mr32.dts — model/compatible、memory、BLEノード。追加パッチ実機記録: https://lists.infradead.org/pipermail/linux-arm-kernel/2020-August/594655.html — 2020-08-22、各Wi-Fiチップ仕様、BLEとUART接続。

## 残件

3702実機ログへの公開図の直接参照追加、MR32 DTSと追加パッチの証拠範囲の分離、4800 flexible radio監視モード・0×4表記の補足、出典メタデータ更新は未実施。WLCの物理QFP個数、無線チップ物理型番と全revisionへの外挿、原典未取得資料、ブラウザ目視は未解決。今回は公開本文・図を変更せず監査記録のみ更新。累計60照合（チップ同定の第三者根拠は上記留保）、3対象外、2未着手。次回Silicon One G300/P200とUADP/EtherSwitch。
