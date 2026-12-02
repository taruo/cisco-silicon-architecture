# E11 第6回：高頻度参照資料のアクセス確認

2026-12-02 JST。基準PR #52、main 1523714、CI 46907357406成功。1523記録・751出典・141図、直接出典なし1、アクセス確認済み出典なし490、出典not_checked 308。

| ID | 確認範囲・留保 |
|---|---|
| ref309 | BRKDCN-3734 (2018)、#page=84経由の抽出本文、slide57の基板図テキスト。元URLの直接取得・画像取得失敗。同一講演別ミラーref310でslides13/57/75目視（Trident3、Tofino、Jericho+）。 |
| ref83 | Security Target VID11208 v2.0、pp15–17のCPU/暗号部品表、HTML転載抽出本文のみ。PDF直接取得不可。 |
| ref270 | Cisco社員Daijiro Kidoの2017-01-23 Community記事、ASIC名・製品対応表。メーカー正式仕様書とは区別。 |
| ref235 | Ning Jia CSC Open Class、2016-01、slides16/17/19/23/25/27目視。共通HW、基板写真、MGF。Tripod/DXNの名称は今回未照合。 |
| ref314 | BRKDCT-3640 (2017)、#page=203経由の抽出本文、slides176–185のNexus9500 LC比較・Jericho構成。元PDF直接取得と画像取得失敗。全数値・図面の確認ではない。 |
| ref241 | ISR4000 Performance License、PPE比較、I/O coreのAggregate Shaper、Boost、2026-06-25更新。 |
| ref70 | Cisco Communityの2012-04-24 Ivan Krimmel回答、LCコード対応表。投稿者回答の範囲。 |
| ref358 | IOS XE17.9 System Management Commands、FPGAレジスタ表示例のDopplerD Misc等。物理ダイを確定しない。 |
| ref221 | NIST CMVP公開Cisco Security Policy、印刷p18/PDF p21、Table10のESP-Cavium対応を目視。 |

9資料の本文に到達したためアクセス状態を更新。ref309/314は検索経由の取得可能な抽出本文をアクセス確認として扱い、ファイルそのものの取得失敗をlocatorに明記。ref83はHTML抽出のみ。図面や個別主張の全面検証とは別。対象未確認記録の重複除外121件、490→369以下を期待。ref430/220は直接URL取得失敗、not_checkedを維持し代替資料調査対象。図台帳再生成をunittestより先に実行。個別記録の説明・証拠区分・留保は変更しない。DOPPLER A/B/C/Fは未確認を維持。

生成・PR CI・main統合は別工程。

生成コミットca7cdcb確認。監査JSONは1523記録・751出典・141図、アクセス確認済み出典なし369（121件減）、直接出典なし1、留保不一致0。図のアクセス確認済み参照なし19。個別push-runログ未取得。通常PR CIを確認してから統合する。
