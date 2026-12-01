# E04-C Cloud Scale / LSE

対象 main 4ef2da5。既存silicon/cloud-scale.htmlを独立技術章とし、全章一括版にも収録。既存URL・カタログ・図IDを維持し、Nexus9000製品章の4節から逆リンクを追加。

- Cisco公式HTML ref279（2023分類TCAM白書、Table 2/Atomic ACL）、ref280（2022 flexible forwarding、Table 2）、ref281（2025更新9500白書、Table 7/複製）、ref302（TAHUSD buffer）、ref307（2026-10-27 Hシリーズ白書）を再確認。新規ref675はintelligent buffer management白書。PDF原図の再照合は今回行わない。
- ASIC/unit、slice/instance、Forwarding TCAMと分類TCAM、flex tiles、routing template、atomic ACL更新、バッファのpool-group、AFD/ETRAP/DPP、HBMの静的閾値、9500 LC/FMのIPv6検索と多段複製を説明。
- H2RのHBM 8GB・4slice×2GBという本文と、同節後半の16384 novels/slice（256KB/novel）・6881280 cells/slice（624B/cell）の換算不一致を明示。実効容量・計数単位は未確定。2022/2023資料のtile集約単位の差も単純比較しない。
- 残件：全SKUのASIC/ダイ名、HシリーズのHBM計数と実効量、スライス間配線、全図面照合、実機診断、ブラウザ。T07/E05-D/E08/E11/V01/V02へ継続。本文内の論理経路はSVG索引に追加しない。
- 生成・検証結果は別途追記する。

検証追記：専用Actionsのbuild/validate/unittest/audit/build --checkを前段に置いた生成コミットを確認。PR #7（d4ebe18）でmain統合。mainのCloud Scaleページ、Nexus9000製品章からの逆リンク、技術入口、出典675件を再確認。個別ジョブログ、ブラウザ目視・実機検証は未実施。
