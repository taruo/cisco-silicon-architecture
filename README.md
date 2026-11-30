# Cisco Hardware & Silicon Architecture Reference

Cisco製品のASIC・CPU・内部開発コード・基板・転送アーキテクチャの非公式技術リファレンス。Cisco公式資料ではありません。

[公開サイト](https://taruo.github.io/cisco-silicon-architecture/) · [ポータル](docs/index.html) · [全章一括HTML](docs/full.html)（一括HTMLは単独でオフライン閲覧可能）。

用途別の製品ページ、技術史、共通シリコン技術、機種・部品台帳、開発コード名の横断検索、構成図・出典索引に分割。公開版では分野別の概説から既存の構成図・解説・機種別記録へ進み、各詳細章の識別名一覧は末尾に折りたたんで配置する。EARL・QFP・Cloud Scale・商用シリコンなどの技術別概説は既存の根拠付き詳細章を参照する。調査方法と詳細目次は about.html に集約する。Catalyst等のブランドは用途別分類の下に配置し、製品名のリブランドで階層を変更しない。旧トップページのアンカーは分割先へ転送する。

収録：1519記録、67カテゴリ、139図、647参照資料（分割時点）。記録数は物理ASIC数ではなく、同名の識別子も同じダイとは限りません。

## 編集用ソース

- data/catalog/ — 製品・技術章別JSON。既存のセル内容・安定ID・根拠を保持。
- data/relations.json — 根拠つきの機種・部品関係（90識別子・70関係）。全記録の機種原表記逆引きとは区別。
- data/sources.json — 出典一覧。既存ID・表示用HTMLと構造化URL、内部参照、確認状況を保持。未確認のメタデータは null。
- diagrams/ — SVG構成図のHTML断片。
- research/layout.html — 本文・目次・図索引・検索UIとテンプレート。
- schema/ — データ形式。
- scripts/ — Python 3標準ライブラリによる元HTML生成・検証と、Node.js標準ライブラリによる分割生成（split-site.cjs）。
- AGENTS.md — 調査・編集ルール。
- [research/TASKS.md](research/TASKS.md) — 残作業・進捗・次回着手の正本。作業ごとに更新。
- docs/index.html — ポータル。docs/full.html — 全章一括版。docs/ 以下の分割ページ・CSS・サイトマップ・旧アンカー転送も生成物。

## 更新方法

Python 3 と Node.js 18 以上が必要（外部パッケージ不要）。

```sh
python3 scripts/build.py
python3 scripts/validate.py
python3 scripts/build.py --check
python3 -m unittest discover -s scripts -p 'test_*.py'
python3 scripts/audit.py --output research-audit.json
```

初期HTMLと生成物は横断索引の表示順や空白が異なる場合があります。初期移行は既存記録を分離したものであり、物理シリコンの完全な正規化・全外部出典の再検証は未完です。明示的関係台帳と全機種欄の逆引きを追加し、監査スナップショットは research/audit-20261130.json を参照。

第三者の商標・資料の権利は各権利者に帰属します。出典リンクを参照してください。ライセンスは未指定です。

## 調査品質管理

CIは再生成前にコミット済み全章HTML・分割ページ・アセットの一致を検査し、JSONの型・ID・出典参照・図索引を検証します。分割生成では全既存IDの一意な所属、全内部リンク、記録・図・出典件数の一致を検査します。章の配置変更時は scripts/split-site.cjs のページ対応表を更新し、不要になった生成ファイルを削除してください。`audit.py` は章別件数、出典URL重複、未確認・留保・出典リンクなしの記録を機械的に集計します。根拠分類は現行の調査記録のラベルであり、外部資料の全件検証を意味しません。詳細は [調査方針](research/ROADMAP.md) を参照してください。
