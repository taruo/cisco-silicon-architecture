# E08-B Security定量監査（第11回）

2026-12-02 JST、基準main 4b3212c。図39とSEC-03の定量候補をCisco公式資料・Cisco Community技術記事と照合。数値の訂正は不要と判断し、図本体のSHAを維持した。FWSMのNP別3リンクの根拠はCommunity記事であり、公式仕様書と同等の証拠強度ではない。定量照合済みは全物理実装の独立検証を意味しない。

- fig-39: ref15/648 Cisco Community技術記事（NP1 and NP2; NP3; Control Point）で各NP1/2の3×1GbE・合計6GbE、既存セッション検索・NAT/TCP検査とNP3新規セッション/ACL、CP選択処理を確認。ref588は6Gbps EtherChannelと単一フローの制約を説明。Cisco公式Server Farm Security v2.1設計ガイドのFWSM節で単体5.5Gbps公称転送を照合。各NPのリンク内訳はCommunity技術記事によるもので、公式ハードウェア配線図による独立確認は未実施。旧公式仕様ページの取得タイムアウト。ref36/37の物理ASIC同定は本監査の範囲外。
- fig-sec-4200-offload: ref592 Cisco Live BRKSEC-2239 (2025) slide 7/9/10原画像確認。4215/4225/4245順にFPGA–Crypto Engines chip-to-chip 50/100/200Gbps、FPGA–Internal Switch Fabric Ethernet 100/100/2×100Gbps。CPU 1/1/2基、slide 9の64/128/256 coresはslide 7の32–128 (64–256)との比較から論理CPU数と解釈、正確なCPU型番・SMT状態は未確認。RAM 256/512GB/1TB。ref594 DTLS crypto acceleration節でFPGAとNitrox V（FTD 7.6以降、DTLS 1.2、クラスタ/マルチインスタンス等の制限）を確認。公式4200データシートTable 1とslide 10のNGFW 65/80/140対65/85/145Gbps差を留保、IPsec 45/80/140は一致、測定条件を保持。内部リンクの方向合算定義・暗号ASIC物理数のSKU別割当は未確認。

## 原典と確認箇所

- ref15/648: https://community.cisco.com/t5/security-knowledge-base/fwsm-network-processors-np-roles-and-functionality/ta-p/3127300 — NP1 and NP2; NP3; Control Point。2010年の投稿、2019年編集。
- ref588: https://community.cisco.com/t5/security-knowledge-base/single-tcp-flow-performance-on-firewall-services-module-fwsm/ta-p/3126988/page/2 — Backplane Etherchannel、単一TCPフローの制約。
- Cisco Server Farm Security in the Business Ready Data Center Architecture v2.1: https://www.cisco.com/en/US/docs/solutions/Enterprise/Data_Center/ServerFarmSec_2.1/4_FWSM_ns750_Networking_Solutions_Design_Guide_Chapter.html — FWSMの公称5.5Gbps。
- ref592: https://www.ciscolive.com/c/dam/r/ciscolive/emea/docs/2025/pdf/BRKSEC-2239.pdf#page=9 — slide 7,9,10の原画像確認。slide 9のSystem Bus/Ethernet/Chip-to-Chip Linkの色分けを確認。
- ref594: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/encrypted-traffic-overview.html — DTLS crypto acceleration; Crypto accelerator details; Limitations; Supported versions。
- Cisco Secure Firewall 4200 Datasheet: https://www.cisco.com/c/en/us/products/collateral/security/firewalls/secure-firewall-4200-ds.html — Table 1 FTD、Table 2 ASA、Table 3 hardware。FTD IPsec（1024B TCP fastpath）45/80/140Gbps、ASA IPsec（450B UDP L2L）50/60/70Gbpsは別の条件。NGFWは1024B条件で65/80/140Gbps、slide 10のHTTP 1024B平均パケット65/85/145との差の理由は未確定。TLSもスライドとデータシートで試験プロファイルが異なる。

## 残件

NP1/2の3×1GbE物理配線を示す一次ハードウェア資料、ref36/37によるASIC物理同定、4200のCPU SKU・論理コア/物理コア、暗号チップSKU別個数、固定ポートの50GE表記とデータシート25GE表記の差、性能差の理由は未解決。旧FWSM仕様ページの取得タイムアウト。今回は既存図面・公開本文・出典メタデータを変更せず監査記録だけを更新。累計55一次資料照合（NP別内訳の根拠強度は上記留保）、3対象外、7未着手。次回WLAN 5図、Silicon One/UADP 2図。
