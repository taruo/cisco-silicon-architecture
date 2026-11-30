# Cisco Silicon Architecture Reference

Cisco製品のASIC・CPU・内部開発コード・基板・転送アーキテクチャの非公式技術リファレンス。Cisco公式資料ではありません。

[閲覧用HTML](docs/index.html)（ダウンロード後、ブラウザで開く）。

収録：1509記録、67カテゴリ、139図、609参照資料。記録数は物理ASIC数ではなく、同名の識別子も同じダイとは限りません。

## 編集用ソース

- data/catalog/ — 製品・技術章別JSON。既存のセル内容・安定ID・根拠を保持。
- data/relations.json — 根拠つきの機種・部品関係（90識別子・70関係）。全記録の機種原表記逆引きとは区別。
- data/sources.json — 出典一覧。既存ID・表示用HTMLと構造化URL、内部参照、確認状況を保持。未確認のメタデータは null。
- diagrams/ — SVG構成図のHTML断片。
- research/layout.html — 本文・目次・図索引・検索UIとテンプレート。
- schema/ — データ形式。
- scripts/ — Python 3標準ライブラリによる生成と検証。
- AGENTS.md — 調査・編集ルール。
- docs/index.html — 閲覧用HTML。

## 更新方法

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

CIは再生成前にコミット済みHTMLとの一致を検査し、JSONの型・ID・出典参照・図索引を検証します。`audit.py` は章別件数、出典URL重複、未確認・留保・出典リンクなしの記録を機械的に集計します。根拠分類は現行の調査記録のラベルであり、外部資料の全件検証を意味しません。詳細は [調査方針](research/ROADMAP.md) を参照してください。
