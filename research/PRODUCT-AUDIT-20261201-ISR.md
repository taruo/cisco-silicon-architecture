# E05-B ISR製品章監査

- 基準: f72bee5。対象: ISR G1/G2/4000、C8200/8300、音声DSP、既存図70–77。
- 既存の6 family ID、全カタログentry ID、図8点を維持。全体構成→データパス→CPU型番→C8K→音声の順に再配置。識別名表を各節末に移動。
- ref237のMGF/PCIe、ref241のPPE/送信シェーパとBoost、ref256のパケット経路・コア配分をCisco HTML原本で再確認。新規資料IDは不要。その他の既存資料は引用範囲を維持し、全原本再確認は未実施。
- 図72のGE PHY経路の本文・図の矛盾を修正。図77でQATとIOSdを分岐として表現し、物理配線と区別。その他の図は移設のみ。全図の視認性・原図照合はE08/V02へ。
- NIM、PVDM、PIM、DSPRM、Services plane、FIB lookup等の索引分類を修正。Cavium型番の個別割当、DXN物理刻印、音声DSPのSKUは未確定。
- 生成と検証は作業ブランチの一時workflowで実施する。CIログ、main統合、公開ブラウザ確認は実施結果をTASKS.mdに追記。
