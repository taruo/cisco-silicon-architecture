# E08-B ASR1000定量監査（第10回）

2026-12-02 JST、基準main 98c9d5c。図67/68の定量候補をCisco公式HTML・Cisco作成資料の公開転載および抽出テキストと照合。図本体は変更せずSHAを保持。

- fig-asr-67: ref219原PDFは10.9MB制限で取得失敗。同名Cisco資料のdevice.report転載抽出 slide 19/20で入力128MB、出力8MB、IOCP SC854x、MARMOT分類・スケジューラ確認。Cisco SIP hardware guideのSIP40節で40Gbps aggregate、4 HH/2 FH/2 HH+1 FH、最大96ポート確認。SIP40以外・個別配線・元PDF画像未確認。
- fig-asr-68: ref22 Table 3・ESP200/100-X/200-X節でdual/quad QFP complexおよび1/2 third-generation ASIC（crypto内蔵）確認。ref220 slide 19抽出テキストでESP100/200 2/4 Yoda、原画像11.15MB制限で取得失敗。ref453別ミラーCisco Connect p.10原画像でYoda 0/1実装確認。ref22のsecond/third generation混在、Cisco Connectの62 PPE/ASIC・124/ESP100とref219転載slide 28の64 PPE/ASIC差を保持。物理コア/有効コアの差かは未証明。

## 原典・代替経路

- ref219 Cisco ASR1000 System & Solution Architecture、slide 19/20/28: https://device.report/m/778bce102706d7ce41d7d80abf5f56f0510e942689c1e0e22b62d8606ffeecd2 （Cisco資料の第三者転載テキスト。原PDFはサイズ制限）。
- Cisco SIP installation guide: https://www.cisco.com/c/en/us/td/docs/routers/asr1000/install/guide/asr1routers/asr-1000-series-hig/asr-hig-sips.html — SIP40のSPA構成と集約帯域。
- ref22: https://www.cisco.com/c/en/us/td/docs/routers/asr1000/install/guide/asr1routers/asr-1000-series-hig/asr-hig-esp.html — ESP200・ESP100-X/200-X節、Table 3。旧ESP200のQFP世代表記不整合。
- ref220: https://community.cisco.com/legacyfs/online/aprill22_russian_webcast_inside_ios-xe_software_architecture.pdf#page=19 — 検索索引から本文抽出成功、PDF画像取得失敗（11.15MB制限）。
- ref453別ミラー: https://setilend.ru/wa-data/public/site/info/Cisco/Datasheets/ASR1000_architecture.pdf#page=10 — p.10原画像を確認。62 PPE/ASIC、ESP100 124、232K queues、Yoda 0/1。暗号帯域29Gbpsのスライド記載はref22 Table 3の20Gbpsと測定条件が不明のため同値として扱わない。

## 残件

SIP40の最大4 SPAは半高モジュール限定という図表記の明確化、YODA 62/64 PPE差（物理コア・有効コアの仮説は未証明）、暗号性能20/29Gbpsの条件差、ref219/220原画像・出典メタデータおよび本文への追記は未実施。図67/68は定量候補のみ照合済み。既存SHAと監査台帳を維持し、公開本文・図は変更しない。累計53一次資料照合、3対象外、9未着手。次回Security 2図、WLAN 5図、Silicon One/UADP 2図。
