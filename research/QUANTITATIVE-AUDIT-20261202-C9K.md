# E08-B Catalyst 9000定量監査（第6回）

基準 627210a。公式アーキテクチャ白書HTML本文を確認、図画像・公開ページのブラウザ目視は未実施。

- fig-cat9k-109: ref183 ASIC interconnect Fig.8本文（40G×2、80G、累積160G）、Fig.14本文（1–40 ASIC1、41–48 ASIC0、各uplink2本）。筐体間StackWiseと区別。図画像自体は未確認。
- fig-cat9k-110: ref182 Fig.34/35前後の本文およびUADP ASIC節（48HX 2 ASIC、24HX 1 ASIC、各24 mGig、最大4/2×100G）。UADP 2.0sec単コア。対応NM条件、48HXの1–24/25–48の割当を確認。
- fig-cat9k-111: ref341 ASIC interconnect Fig.21/22前後の本文でSUP-1系3×UADP 2.0 XL、SUP-2系3×UADP 3.0sec。LC節Fig.27–40前後の本文でStubのPHY集約と非転送検索を確認。個別物理型番は未確定。
- fig-cat9k-112: ref341 ASIC interconnect節とUADP ASIC節。SUP-1系3 ASIC、各core interconnect 360G（6×60G）、effective bandwidth 720G、SUP-2系3 ASICと1.6T DPP。従来の片方向/双方向断定を除去、方向定義は同一と断定しない。
- fig-cat9k-113: ref12 Supervisor 1/2節、UADP ASIC/Q200節、Chassis節。3 UADP×2 core（1.6T/800G per core）と1 Q200×6 slice、9606R 4 LC slotsの片方向1.2/3.2T per slot、装置9.6/25.6T送受信合算。図画像未確認、冗長Sup非加算。

5図の定量候補照合、図5件・本文補強、既存4出典メタデータ更新。累計31一次資料照合、3対象外、31未着手。次回データセンター系から順次照合。9400の方向・集計条件は未確定として維持。
