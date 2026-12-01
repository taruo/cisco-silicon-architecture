# E04-A EARL/PFC/DFC

対象 main c822c65。既存のsilicon/earl.htmlは概要と製品章リンクのみだったため、research/layout.htmlに独立技術章を設け、既存URLへ分割。全章版にも掲載。製品章の既存情報とIDを維持し、共通技術への逆リンクを追加。

- ref143（PFC/DFC/CFC FAQ）、ref145（Sup6T white paper）、ref4（Sup2T ELAM）、ref153（Sup2T data sheet）、ref517（初期EARL advisoryへの到達）を確認。初期EARL世代対応は既存ref456の抽出テキストの記録を維持し、PDF原図の再照合は未実施。
- ref669 FN63866とref670 Switch Fabric Functionalityを新規追加。集中・分散検索と本体経路、FIB複製とNetFlow独立、PFC混在、PFC4 IFE/OFE、検索資源・公称性能、512K経路問題を説明。FIB TCAMの2M記載とTable 14の1M比較値の関係は未確定。
- 製品ごとの物理ダイ・初期EARL subtype・Sup6Tの部品番号、実機CLI、全図面・全原典の照合はT05/E06/E08/E11/V01/V02へ残す。新規図は本文内の論理経路で、SVG図索引に追加しない。
- 生成・検証結果は別途追記する。

検証追記：専用Actionsのbuild/validate/unittest/audit/build --checkを前段に置いた生成コミットを確認。PR #5（7fb4f54）でmain統合。mainのEARLページ、6500からの逆リンク、技術入口、出典670件を再確認。個別ジョブログ・ブラウザ目視・実機確認は未実施。
