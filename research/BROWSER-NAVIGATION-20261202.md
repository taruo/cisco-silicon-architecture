# V02 第1回：アンカー移動の診断

2026-12-02 JST。基準 main ea0774b（E09完了後）。[診断run 46829828424](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46829828424) 成功、結果コミット b48530d。Chrome 158.0.8127.36、CPU 4倍スロットリング、ローカルHTTPの生成済みHTML。公開URL実接続・Safari実機・目視・印刷実物の検証ではない。

| 操作 | 390×844 | 1280×900 |
|---|---:|---:|
| direct | 2/3 | 3/3 |
| hash | 3/3 | 3/3 |
| link | 3/3 | 3/3 |
| hash-auto | 3/3 | 3/3 |
| 分割版・旧URL | 4/4 | 4/4 |

directは同一ページURLのハッシュを連続してpage.gotoする手順であり、全件新規ロードではない。linkは実リンクclick、hashはlocation.hash変更、hash-autoはCSS smooth無効。成功基準はgetBoundingClientRectによるviewportとの交差で、旧試験では安定前の一時通過も成功し得る。各環境でDOPPLER検索105名称/106記録・該当details展開成功、pageerrorなし。

失敗はモバイル相当directのref732のみ。hashは正しく更新されたがscrollY 319867px、target top 176226.578125px、文書高 496827px、viewport 844px。6秒の観測中に到達しない。実clickおよびhash-autoは成功。E09でも同一ページ内移動失敗を観測したが、今回のhashは成功。smoothが寄与する可能性は高いがブラウザ内部原因は未確定。

対策候補：full.htmlのhtml要素にfull-referenceクラスを付け、その場合のみscroll-behavior:autoとする。prefers-reduced-motionにも対応。分割版の通常時smoothは維持。技術データ・アンカーIDは変更しない。作業ブランチab0f507。[修正検証run 46830300491](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46830300491) ではfreshロードと連続移動を分離、位置の安定を待つ、検索から個別カタログへのリンクとdetails開閉、file://参照を追加する。検証結果を確認して採否を判断する。

公開URL https://taruo.github.io/cisco-silicon-architecture/ および reference/codenames.html、reference/sources.html は今回の外部閲覧手段で取得不可。これはサイト停止を意味しない。V02で公開HTTP実測、印刷実物、Safari等を別途検証する。

生データ: BROWSER-NAVIGATION-20261202.json。
