# WLC CPU・CW9800H1/H2 ハードウェア調査
確認日 2026-11-30。カタログ統合前の根拠台帳。既存 entry-2145 等と照合して統合する。

## AIR-CT5520 / AIR-CT8540
- 5520: UCS C220 M4、Xeon E5-2609 v3 (Haswell-EP), 6C, 1.9GHz, 15MB LLC, 85W, Cisco PID AIR-CPU-E52609D。PEZA機器台帳の5520関連明細と実機ログに対応。
- 8540: UCS C240 M4、Xeon E5-2680 v3 (Haswell-EP), 12C, 2.5GHz, 30MB LLC, 120W, Cisco PID AIR-CPU-E52680D。機種とCPUの対応は販売仕様・転用実機事例に依拠。全ロットへの一般化不可。
- 両CPU PIDと仕様はCisco公式EoL表に明記。ただし同表単独で個別機種への割当を証明しない。
- 5520に AIR-CT6870-NIC-K9 (PCIe 20G), TPM, SSD, SD 等が存在することもPEZA台帳で確認。
根拠:
1. Cisco EoL, replacement/product part-number table: https://www.cisco.com/c/en/us/products/collateral/wireless/aironet-antennas-accessories/aironet-accessories-eol15454.html
2. Cisco wireless release 8.5.160/161, CIMC: https://www.cisco.com/c/en/us/td/docs/wireless/controller/release/notes/crn85mr6.html
3. PEZA-HO-2019-04, equipment inventory near printed p.64: https://www.peza.gov.ph/images/PEZA_HO_2019_04_Bid_Documents.pdf (PDF抽出テキストのみ。画像取得502)
4. PEZA equipment list around printed p.25-26: https://www.peza.gov.ph/sites/default/files/bid_docs_-_cisco_wireless_network_equipment.pdf (PDF抽出テキストのみ。画像取得502)
5. 5520実機ログ（第三者投稿）: https://www.reddit.com/r/Cisco/comments/t45mpt/
6. 8540販売仕様（第三者）: https://www.zones.com/site/product/index.html?id=102968976&page_name=product_tech_spec
7. 8540転用実機（第三者）: https://wiki.cnap.hv.se/cnap/CNAP-hardware

## CW9800H1/H2
Cisco HIG Overview Table 1 (updated 2025-11-07): Intel Ice Lake D 20C 2GHz; control plane DDR4 128GB, bootflash 32GB, disk 480GB, TCAM 80Mb; 6000 AP / 64000 clients; throughput 80Gbps. Both: EPA bay0 8x1/10GE. H1 bay1 3x25GE, bay2 1x25GE; H2 bay1 2x40GE. H2 bay2 port未記載。
Data sheet updated 2026-08-10: 100Gbps maximum, programmable multicore network processor, hardware crypto offload. 80 vs 100Gbpsの相違を維持、理由は未確認。物理NPU・QFP世代、TCAM配置、暗号エンジン、内部バス、CPU SKUは未確定。
Intel公表SKUの例: D-2796TE (118W), D-2896NT (117W), D-2896TER (110W) は20C/2GHzに合致するが、搭載を示す証拠ではなく、候補リストの網羅性も未確認。
Cisco FPGA/ROMMON手順の例: CW9800H2 processor/revision 1WKPH, CW9800M 1WSP; 診断識別子でありASICコードではない。M/H1/H2 共通 FPGA package CW9800-hw-programmables.17.18.03.SPA.pkg の例、R0/F0/0 のCPLD/FPGA診断欄あり。共通パッケージは同一ダイを証明しない。
根拠:
8. HIG Overview Table 1: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/9800-h/installation-guide/b-wlc-ig-9800-h/overview.html
9. Data sheet, Product overview / Feature highlights / Table 1: https://www.cisco.com/c/en/us/products/collateral/networking/wireless/wireless-lan-controllers/cat-cw9800h1-cw9800h2-wireless-controllers-ds.html
10. Intel Ice Lake D platform specs: https://www.intel.com/content/www/us/en/products/platforms/details/ice-lake-d.html
11. Intel Xeon D SKU table: https://www.intel.com/content/www/us/en/ark/products/series/87041/intel-xeon-d-processor.html
12. Cisco upgrade guide, M/H1/H2 section: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/config-guide/b_upgrade_fpga_c9800.html

## 統合残件
WLC章の既存IDを照合、出典ID付与・カタログ統合・必要に応じ図更新。build/validate/unittest/build --check/auditを実行後、生成HTMLと監査台帳を更新する。今回の実行環境ではgithub.comのDNS解決が失敗し、リポジトリのローカル取得と全テスト実行ができなかったため、生成物には未反映。

## 追加調査：CW9800M/Lと転送実装の境界
確認日 2026-11-30。
- Cisco TAC資料「Troubleshoot Catalyst 9800 Wireless LAN Controllers」Data Plane節：C9800-40/-80はhardware QFP complex、C9800-L/-CLはsoftware CPP、9800-SWはCatalyst 9k Doppler。ここで列挙されるのは旧機種でありCW9800へ自動的に外挿しない。qfp CLIはsoftware CPPにも存在し、物理QFPの証明ではない。
- CW9800M HIG Overview Table 1：Ice Lake D 12C/2GHz、DDR4 64GB、bootflash 32GB、SSD 480GB、TCAM 80Mb、50Gbps、3000 AP/32000 clients、EPA bay0 4x1/10GE、bay1 2x25GE。H1/H2とTCAM容量一致だが同一NPUダイの証拠ではない。新世代の物理NPU型番は未確認。
- Cisco configuration best practices Table 1：WNCd数 C9800-40/CW9800M=5、C9800-80/CW9800H1/H2=8、旧C9800-L=1。WNCdは制御プレーンのプロセス数でありNPUコア数ではない。
- CW9800L data sheet Table 1：Ice Lake-D LCC 8C/2GHz、10Gbps、500 AP/10000 clients、2x1/10G SFP+、最大90W (USB 4.5W込み)。Intel LCCはD-1700系列に対応するがSKU未確定。HIG OverviewではWireless ControllerとCampus Gatewayが同一ハードウェアでソフトウェア・設定が異なると明記。32GB pSLC eMMC、オプション32GBメモリ。HIGのdata port表は1x1/10G、data sheetは2x1/10Gで資料差がある。
- CW9800L-MCG 26.1.1 OSS開示 p.30 §1.554：DPDK 24.11.2を列挙。ソフトウェア収録の証拠であって、実際の転送パス・PMD・PCI ID・WLC personaでの使用の証明ではない。PDF画像取得404、抽出テキストのみ。
- IOS XE 26.1.x release notes Software images：CW9800H1/H2共通CW9800H-wlc-universalk9、M/Lは各専用image prefix。共通imageは物理NPUの同一性を証明しない。
出典（2026-11-30確認）:
13. https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/213949-wireless-debugging-and-log-collection-on.html
14. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/9800-m/installation-guide/b-wlc-ig-9800-m/overview.html
15. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html
16. https://www.cisco.com/c/en/us/products/collateral/networking/wireless/wireless-lan-controllers/cw9800l-wireless-controller-ds.html
17. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/cw9800-l/installation-guide/b-wlc-ig-cw9800l/overview.html
18. https://www.intel.com/content/www/us/en/products/platforms/details/ice-lake-d.html
19. https://www.cisco.com/c/dam/en_us/about/doing_business/open_source/docs/CW9800L-MCG-2611-1772171949.pdf
20. https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/26-1/release-notes/rn-26-1-x-9800.html
