# E11 第5回：原資料アクセス監査（第1バッチ）

2026-12-02 JST。PR #51 main cc6de8c、CI 46872745990成功。基準: 1523記録、751出典、141図、直接出典なし1、アクセス確認済み出典なし575、出典not_checked 314。参照される未確認記録数が多いCisco公式HTML資料を優先し、実際の本文と下記箇所を確認した。

| ID | 確認箇所 | 対象未確認記録数（重複含む） |
|---|---|---:|
| ref69 | ASR9000 Differences Between Line Card Generations、Ethernet/Carrier Ethernet/High Density Line Cards | 41 |
| ref350 | Catalyst silent reloads: DOPpler Examiner、ASIC version、Changing ASIC in Dope.sh | 12 |
| ref349 | C9400 Stub ASIC、SLI、OCI、portgroups、Interface to UADP 2.0 Instance Mapping | 11 |
| ref292 | Nexus 7000/7700 EPLDs Available for Releases 8.x、Tables 3–6 | 11 |
| ref293 | Fundamentals Commands、install all例のFE Bridge(1)/(2)、Linksec Engine(1)–(8) | 11 |
| ref312 | N9500 R-Series仕様表、Processor and DRAM、Packet buffer | 10 |

重複を除く対象は85記録。6出典のアクセス状態、確認日、発行者、文書種別、locator、資料の更新日を更新。出典の内容を開けることと、各記録の全主張・全SKU・物理ダイを立証することは別。各記録のevidence・description・caveatは変更しない。アクセス確認済み出典なし575→490以下を期待。原資料未確認のDOPPLER A/B/C/Fは維持。図面・手動監査状態は変更せず、アクセスメタデータ変更に伴い機械図台帳を再生成する。

第4回の初回失敗46863029851はFIGURE-AUDIT.jsonの不整合。AGENTS.mdに図台帳再生成をunittestより先に行う規則を追記済み。第5回の再生成・CI・main統合は別工程。

生成コミットffbb24c確認。監査JSONはアクセス確認済み出典なし490（85件減）、直接出典なし1、出典751、図141、留保不一致0。図のアクセス確認済み参照なし30→24。個別push-runログ未取得。通常PR CIを確認してから統合する。
