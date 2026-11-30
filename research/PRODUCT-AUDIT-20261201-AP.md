# E02-C 無線AP製品章再構成

対象 main 5eb44db。Aironet、Cognio/CleanAir、Meraki/Airespaceの3章を再構成し、カタログを章末に移動。既存IDと図9点を保持。新規出典655–660を追加。

- Aironet: CPU、MAC/BBP、RF、PHYの役割、3502E/3702E/3800の実装差、認証資料の証明範囲。Split MACとWLC中央転送・FlexConnectローカル転送を区別。
- CleanAir: ref109の本文を再確認（50万ゲート超、256点FFT、78 kHz RBW、APとWLCの機能分担）。3500の無線チップセット内蔵解析と9130・CW9166の独立監視系を比較。
- Meraki: クラウド管理とユーザデータの分離、Campus Gatewayと分散転送、Air Marshalとスペクトル解析の目的差。MR26のLinux stable実機記録を確認し、部品・無線数・メモリを明示。Linuxパッチはメーカー公式BOMではない。
- 未完: 全SKU・基板リビジョンの物理同定、CHILLWAVE個別ダイ、診断CLI実機検証、既存図9点の全原典照合、公開ブラウザ目視。T02/E08/V01/V02へ継続。

生成・検証は専用ブランチのActionsで実施する。実行結果確認前は完了扱いにしない。

検証追記: 専用Actionsの生成コミットを確認（build/validate/unittest/audit/build --checkを前段に設定）。PR #1を80feac5でmainへ統合。mainの無線LAN分割ページを再取得し、追加見出し・MR26型番・Campus Gateway・出典660への相対リンクを確認。出典660件。個別ジョブログ・公開ブラウザ目視は未確認。
