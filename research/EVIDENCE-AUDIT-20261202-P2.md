# E11 第2回：直接出典なし記録（Aironet・ASR9K/CRS）

2026-12-02 JST、基準main 9e5551a。公開原資料・実機ログの該当箇所を照合。ref733–739追加、entry-0439/0440/0441/0339/0340/0341/0342の7記録を補強。全て留保維持。ABRAXASとAZTECA/DNVはpending維持、実機ログ4記録other、BCM5618 official（CRSのみ）。

- ref733: [Aironet 1815i boot log](https://community.cisco.com/t5/wireless/aeronet-not-connecting-to-wlc/m-p/3897106) — 2019-06-16の起動ログ：board mallorca、IPQ4019/hw.1の2G/5G boardData、1815i PID。 確認箇所: 投稿内の起動ログ 19:31:17–23。
- ref734: [Aironet 1542I boot log](https://community.cisco.com/t5/wireless/wlc-3504-communication-with-cisco-air-ap-15421-e-k9/m-p/4437404?attachment-id=203843) — AP1542I/D board type、AIR-AP1542I-E-K9、mallorca、ACT2による真正性確認・SUDI・乱数初期化。 確認箇所: 起動ログ Board type、2019-09-01 00:00:02–05、00:00:43。
- ref735: [Aironet 2802i U-Boot filename report](https://community.cisco.com/t5/wireless/init-gt-gt-prompt-on-2802i-access-point/td-p/4104855/page/2) — 2802iの旧ファームウェアから抽出したとするU-Bootファイル名の報告。実ファームウェア未照合。 確認箇所: 2025-06-20投稿、手順1–2。
- ref736: [Aironet 3802i ACT2 boot log](https://community.cisco.com/t5/wireless/upgraded-code-to-8-5-171-0-recently-and-now-having-issues-with/td-p/4531534) — AP3800 ACT2認証と乱数初期化の起動ログ。 確認箇所: Jan 8 18:16:55 kernel: ACT2認証。
- ref737: [ASR9K RSP880-LT-TR ROMMON log](https://community.cisco.com/t5/routing-and-sd-wan/asr9k-rsp880-lt-tr-can-t-access-rommon/m-p/4872072) — 起動時に表示されたBIOS変更履歴のPLX、Azteca、DNV等の識別名。全対象基板での物理実装を証明しない。 確認箇所: V21.9、V21.11、V21.14–V21.16。
- ref738: [ASR9000 satellite troubleshooting guide: show version log](https://community.cisco.com/t5/service-providers-knowledge-base/asr9000-satellite-troubleshooting-guide/ta-p/3143505) — ASR9000v 15.1(3)SVF4aのshow version、MPC8500、CARDTYPE、FPGA REV、CPLD REV。 確認箇所: 2014-07-04のコメント内 LC:Satellite#show version。
- ref739: [Cisco IOS XR Getting Started Guide for the Cisco CRS Router, Release 4.1](https://www.cisco.com/c/en/us/td/docs/routers/crs/software/crs_r4-1/getting_started/configuration/guide/gs41crs/gs41mss.html) — 22-port SCGEのラック内BCM5618、ラック間BCM5690、CPU制御Ethernet接続。ASR9K実装の証拠ではない。 確認箇所: Implementing the Integrated Switch Through ROMMON, Table 3-11。

原本の区別：Communityの利用者ログは公式仕様ではない。ABRAXASはファイル名報告のみ、ファームウェア自体未取得。DNVのDenverton説は未確認。ZOLAとPIZZA BOXは別の表示欄。BCM5618のASR9K搭載は未確認。物理型番・ダイ・全SKUへの一般化を行わない。残る16件は今回未調査。再生成監査 [run 46835568144](https://github.com/taruo/cisco-silicon-architecture/actions/runs/46835568144) 成功：直接出典なし23→16、1523記録・141図・739出典、留保597、unittest 14/14、figure_audit --check、build --check成功。
