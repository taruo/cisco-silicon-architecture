# E11 第7回：ASR・産業用IE・高頻度参照資料

2026-12-03 JST。基準PR #53、main 1ffbeea、1523記録/751出典/141図、アクセス確認済み出典なし369、未確認出典299、図のアクセス確認済み参照なし19。

| ID | 確認箇所・制限 |
|---|---|
| ref348 | BRKIOT-2104 slide16原画像目視。IE9300/C9200X Doppler G共用、IE4000/4010/5000とC2960X CPU/ASIC共用、他系列の違い。 |
| ref61 | BRKARC-2000 slide31のページ指定URL経由抽出本文。画像取得失敗。 |
| ref62 | 2022-01-19 Cisco SP Router Portfolio Update PDF pp24–25の原画像目視。5世代NPU/FIA/crossbar/CPUの表を確認。p25の初代40Gとp24の120Gを同一測定値とみなさない。 |
| ref219 | ASR1000 CSC Open Class slides17–20のページ指定URL経由抽出本文、原画像取得失敗。SIP40 Marmot、ESI、IOCP、ESP構成。公開ホスト資料のConfidential表記を明記。 |
| ref256 | Catalyst 8300/8200 architecture white paper、2022-09-23更新、DPDK/QAT、x86、転送パス。 |
| ref76 | ASR9000 Overview and Physical Description、RSP/RP、同期ポート、CMP。 |
| ref71 | XR 24.2.21 release notes、show fpd packageのFPD一覧（EOL PID含む）。 |
| ref115 | WatchMySys実機解析記事のMeraki基板コードとPID対応7件。独立記事。 |
| ref325 | F3障害解析、FlankerドライバとSacramento Xbar ASICの診断例。 |
| ref110 | US7254191B2特許本文、FIG.1のSA/SD/SB/USS/DPR機能。製品搭載証明とは別。 |
| ref225 | ASR1000 MIP HIG、MIP100と2 EPAサブスロット、100 Gbps full-duplex。 |
| ref226 | ASR1000 Ethernet LC data sheet、Tables 4–6、固定LC/MIP/EPA対応。 |
| ref66 | EZchip FY2014 Form 20-F、pp16–17、Cisco向けカスタムNP-3/NP-4とMarvell契約。 |

13資料、対象未確認記録67件（重複除外）。369→302以下を期待。ref61/219は抽出本文取得のみ、ref62はページ指定で実画像取得。元URLの取得失敗と抽出本文アクセスを区別。各記録の証拠区分や全主張の正しさ、図の手動監査は変更しない。

取得阻害資料の代替調査：
- ref220: Cisco Russia公開転載の同講演（Oleg Tipisov、2015-04）https://www.slideshare.net/slideshow/iosxe-asr1k-isr4400/47466490 のslides12–14/19でMCP/SCOOBY/MARMOT/CPP10/10+/YODA/LUKEを抽出本文で確認。元PDFは未取得。次回は独立出典として登録し、対象記録への対応を精査する。
- ref430: cBR-8 OSS mem_table.txtの元PDFまたは同一版の代替資料は今回取得できず。未確認維持。

DOPPLER A/B/C/Fの直接根拠は未確認。生成、通常CI、main統合は別工程。

生成コミット734e7df確認。1523記録・751出典・141図・留保597、アクセス確認済み出典なし302、未確認出典286、図のアクセス確認済み参照なし12、直接出典なし1、留保不一致0。生成コミットは全検証後のpush。個別push-runログ未取得。通常PR CI確認後に統合する。
