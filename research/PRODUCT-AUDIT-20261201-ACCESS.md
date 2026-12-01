# E03-D ME / ASR 900 / 920

対象 main 7582d32。WHALESとUEAの2章に、名称階層、固定／モジュラー構成、NILEポート分割と外部メモリ、CYLON内蔵バッファ、H-QoSとVOQ、CPU／基板識別、診断を追加。既存カタログIDと図5点を保持し、カタログを章末へ移動。出典663–666を追加。

- ref127/128/134の第三者資料本文とref137の公式RSPデータシートTable 1を再確認。RSP3 200/400G製品呼称と240/480Gb/s最大IF throughputを区別。
- ref663はMEのEFP scheduling階層制限、ref664/665はRSP3 VOQ、policer、TCAMの単位とWREDの入口ASIC別動作、ref666はASR920のバッファ枯渇とCYLON跨ぎpolicer制約。
- ASR920の実機例のCPUとSTRIKER_Cのsysfs識別を反映。PEGASUS/CRETEの全PID対応や全リビジョンは未確定。
- 未完：ARAD正確なBCM型番・バッファ、NILE/CYLON物理部品番号、UEA展開、FPGA DDR用途、24CXの詳細配線、図5点の全原典照合、実機CLI、ブラウザ目視。T03/T04/E08/E11/V01/V02へ継続。
- 生成・検証結果は別途追記する。

検証追記：専用Actionsのbuild/validate/unittest/audit/build --checkを前段とする生成コミットを確認。PR #3（eed81f1）でmain統合。mainの分割ページの追加見出し、STRIKER_C、240 Gb/s、出典相対リンク、出典666件を再確認。個別ジョブログ・公開ブラウザ目視・実機検証は未実施。既存図5点のラベルと凡例を確認したが、原典との全件照合は未完。
