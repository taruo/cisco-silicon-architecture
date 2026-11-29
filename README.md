# Cisco Silicon Architecture Reference

Cisco製品のASIC・CPU・内部開発コード・基板・転送アーキテクチャの非公式技術リファレンス。Cisco公式資料ではありません。

[閲覧用HTML](docs/index.html)（ダウンロード後、ブラウザで開く）。

初期収録：1,160記録、55カテゴリ、122図、369参照資料。記録数は物理ASIC数ではなく、同名の識別子も同じダイとは限りません。

## 編集用ソース

- data/catalog/ — 製品・技術章別JSON。既存のセル内容・安定ID・根拠を保持。
- data/sources.json — 出典一覧。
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
```

初期HTMLと生成物は横断索引の表示順や空白が異なる場合があります。初期移行は既存記録を分離したものであり、物理シリコンの完全な正規化・全外部出典の再検証は未完です。

第三者の商標・資料の権利は各権利者に帰属します。出典リンクを参照してください。ライセンスは未指定です。
