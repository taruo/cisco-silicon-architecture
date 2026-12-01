# E04-B QFP/PXF/CPP

対象 main b6c090b。既存silicon/qfp.htmlを概要・リンクだけのページから独立技術章にし、全章一括版にも収録。既存URL・記録・図IDを保持。10000、ASR1000、8500、ISR4000、WLCから逆リンクを追加。

- ref536（EE Times 2000年設計者取材）、ref7（8500公式white paper）、ref22（ESP hardware installation guide）、ref232（ASR1000 FAQ Table 3）、ref222（packet drop技術資料）、ref478（WLC DP区分）をHTMLで再確認。追加ref671–674は初期QFPの別体TM、C8000vソフトウェア転送、10720のToasterベースPXF、ISR4300/4400の物理実装差。
- 物理ASIC/カード/コア/スレッドを区別。ESP200の4 ASIC、ESP100-Xの1 ASIC、ESP200-Xの2 ASICとESP200の局所QoS制約を記載。ESP200の資料内で2nd/3rd表記が混在するためダイ同定は保留。TCAMのMb/MB表記にも資料差があるため比較表では採用せず、原記録を保持。
- 初期ToasterとToaster 2、QFP 3.0のPPE・FIA・GPM・BQS、Software CPP・worker/creditの概念を比較。CPP=Control Plane Processorという別用法にも注意。10720の製品別BOMは未調査。QFPの機能・実行モデルを回路の直接継承としない。
- 未完：QFP固有ダイ・メッシュ状態同期・ASICごとの記憶資源詳細、全製品/OSの診断照合、既存PDF原図の再照合、全図監査、ブラウザと実機検証。T02/E05/E08/E11/V01/V02に残す。本文の論理経路はSVG図索引に追加しない。
- 生成・検証結果は別途追記する。

検証追記：専用Actionsのbuild/validate/unittest/audit/build --checkを前段に置いた生成コミットを確認。PR #6（01b0ae9）でmain統合。mainのQFPページ、製品章からの逆リンク（ASR1000/8500、ISR、10000、WLC）、技術入口、出典674件を再確認。個別ジョブログ・ブラウザ目視・実機確認は未実施。
