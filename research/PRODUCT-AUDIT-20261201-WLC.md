# E02 製品章再構成：WLC

対象 `26cb9fef76cb8638f7b34f3b274370caa56e4af6`。WLC章31記録を維持し、用途・機種別実装・全体構成・転送経路・制御処理・診断・プラットフォーム識別・留保・カタログの順に再構成した。SVG 2点（WLAN-10/11）を追加。既存出典19,20,462–465,470,473–480を使用。Cisco文書213949/221965とBRKEWN-3013外部転載のLife of a Packet、Block Aを再確認。Cisco Press replacement figures（ref463）は取得容量制限のため今回原図を確認できず、既存の抽出記録に依拠。物理配線・パッケージ数・新旧NPU同一性は未確定。新規の物理部品断定なし。診断CLIは読取り例、適用モデル・リリース差を明示した。

既存build.pyの生成ルールに従い、対象章・図索引・図数・収録範囲の変更箇所を反映。既存split-site.cjsのgenerateで全43ページを生成し、1519記録、141図、647出典、旧アンカー維持と内部リンク検証を確認。変更分割ファイル: assets/legacy-anchors.js、index.html、wireless/index.html、reference/coverage.html、reference/diagrams.html。Python完全再ビルド、validate.py、unittest、audit.py、CI、ブラウザ目視は未実施。E02のSecurityは残件。次はSecurity、次いでSP概説。MDS/UCS独立章は保留。
