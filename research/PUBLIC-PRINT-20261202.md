# V02 第3回: 公開サイトと印刷PDF

2026-12-02 JST。基準 main 88f6544、[run 46833963388](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46833963388) 全工程成功、試験結果コミット 5248c13。Chrome 158.0.8127.36。公開確認時刻 2026-12-02T07:36:34.465Z (UTC)。

- sitemap 43 HTML、full.html、style.css、legacy-anchors.js の計46件すべてHTTP 200、SHA-256がcheckoutの生成済みファイルと完全一致。公開版はPR #47反映済み。
- 390×844 Chromiumで旧index→UADP図、旧index→ref732、full→ref732、sources→ref732、4/4到達。DOPPLER 105名称/106記録、entry-1075へのクリック・カタログ展開成功。pageerror 0。
- ローカル生成済み分割HTMLをChromiumでA4 PDF生成。UADP14頁、ASR1000 12頁、sources27頁。計53頁、抽出と代表語確認、開閉状態復元。印刷紙実物ではない。
- [PDF/PNG artifact 15580518637](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46833963388/artifacts/15580518637) を取得し、PDFをPyMuPDFで全53頁縮小レンダリング、一覧画像を目視確認。白紙ページ・重大な図表の分断は認めず、一部図の改頁前に余白あり。文字単位の校正や全図の視認性保証ではない。抽出テキストspanのページ外bbox 0件、白紙0頁。出典一覧の番号1〜732が全件抽出できた（記載内容の正誤とは別）。
- 生データ PUBLIC-PRINT-20261202.json、再現用 scripts/verify-public-print.cjs。PDF artifactは期限付き（2027-03-02予定）。
- V02の自動ブラウザ・公開接続・代表印刷の試験範囲完了。代表画面の全章横断目視、実機Safari、全印刷ページの細部・紙実物、ブラウザUIのページ内検索は未検証としてV02 PARTIALを維持。優先順位はE11の根拠監査へ移行。E10の最終校正時にV02残件を再確認。
