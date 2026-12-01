# E05-A 旧WANルータ
対象 main ccbded0。ent-legacyを7000/7500→7200/7304に変更。既存2 section、2 figure、全catalog ID、分割URLを保持。代表図を説明直後、catalogを章末へ。7200図のmb0をI/O controllerとJacket Cardの選択構成として明示。
- 既存ref529/545/546の公式HTML、追加ref689（CEF基本）、690（MEMD parity）、691（7304実装）を参照。7500のIPC/FIB/adjacency配布と共有バス、RSP16基板、MEMD診断を整理。7200のPCI帯域ポイントとNPE世代、7304のPXF/RP別性能を比較。ポイントはMbpsではない。PXF非対応機能のRP fallbackと中央CEFを区別。
- 旧RSP16ガイド転載、1999年構成資料、NPE旧ガイドの全原本再照合は未実施。VIP個別CPU/ASIC、7000旧版の部品、PXF個数はT08に残す。図の原典完全照合・実機・ブラウザはE08/E11/V01/V02。
- 生成・検証結果は別途追記。

検証追記：再生成ページの9節アンカー、既存section順、PCI図の選択構成、出典リンクを確認。PR #11（16650af）でmain統合し再読込。専用workflowにはbuild/validate/unittest/audit/build --checkを配置したが、個別ジョブログ、ブラウザ目視、実機は未確認。
