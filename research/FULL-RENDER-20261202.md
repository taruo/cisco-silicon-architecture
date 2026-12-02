# E09 全章一括版の画面外描画試験・採否

2026-12-02 JST。基準 main ef0cfa0（PR #46の検索最適化を含む）。試験ブランチ `research/e09-full-rendering-20261202`。Chrome、390×844、CPU 4倍スロットリング、ローカルHTTP、前後交互各5回の中央値。試験環境は実機iOS/Safariではない。

## 試験1: 広い適用範囲

- run [46825351368](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46825351368)、結果コミット bf2b3f9、Chrome 158.0.8127.88。
- .family、#relationship-ledger、#index-panel、#sourcesにscreen限定でcontent-visibility:auto、contain-intrinsic-size:auto 800px。
- 直接アンカー fig-cat9k-120 と ref732 が失敗、fig-asr-67は成功。初回案は不採用。
- 索引入力欄の可視性を検証していないため、検索応答の大幅改善値は参考値。印刷はmedia切替とcomputed styleのみ。

## 試験2: 保守案

- run [46828680569](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46828680569)、結果コミット c3b8919、Chrome 158.0.8127.36。
- screen限定・full-reference限定で .full-reference:not(:has(:target)) .family に適用。索引・出典は除外。hash指定時は無効化。
- 直接アンカー3件は前後とも成功。同一ページ内hash変更は前後ともref732で失敗し、他2件成功。indexVisible、window.find代理、印刷media、file://検索、ページエラーなしは前後とも成功。DOM52,447要素、全1,523記録、検索件数一致。

| 指標 (ms) | 試験1 現行→試験 | 試験2 現行→試験 |
|---|---:|---:|
| dcl | 1537.3 → 580.9 | 3675.5 → 758.6 |
| load | 2919.1 → 1046 | 3692.8 → 1660.3 |
| fcp | 268 → 200 | 312 → 264 |
| scroll | 42.2 → 45.5 | 66.6 → 28.4 |
| DOPPLER検索 2フレーム | 183.9 → 161.4 | 243.4 → 185 |
| QFP検索 2フレーム | 138.2 → 20.4 | 189.4 → 135.1 |
| (clear)検索 2フレーム | 309.3 → 28 | 411.4 → 370.4 |

## 結論

試験2のload短縮55.0%は同一run内では明確。ただし互換性試験の必須条件を満たさず、現行版でも同じ失敗が発生したため、回帰とは断定しない。既存動作・測定方法の切り分けをV02へ移管。両試験CSSは採用せず、PR #46の検索最適化を維持する。E09は計測・改善・採否判断の範囲で完了。Safari実機、ブラウザUIの検索、印刷実物、視覚検証はV02/E10に残す。描画遅延再検討はアンカー問題解決後、必要な場合のみ。

生データ: FULL-RENDER-20261202-TRIAL.json / FULL-RENDER-20261202-GUARDED.json。再現スクリプト scripts/benchmark-full-render.cjs（保守案の検査強化版、playwright-coreとChromeが別途必要）。両JSONは別ランナー/Chrome版であり、run間の絶対値の比較はしない。2フレームは実INPではない。スクロール位置確認はgetBoundingClientRectに基づく代理検証であり、表示の目視確認ではない。
