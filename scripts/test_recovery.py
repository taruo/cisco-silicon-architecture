"""Prevent previously recovered catalog records from silently disappearing."""
import json
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]
EXPECTED = [
  [
    "entry-2122",
    "6500",
    "COIL"
  ],
  [
    "entry-2123",
    "6500",
    "COIL3"
  ],
  [
    "entry-2124",
    "6500",
    "LEMANS"
  ],
  [
    "entry-2125",
    "6500",
    "REVATI"
  ],
  [
    "entry-2126",
    "6500",
    "VISHAKHA"
  ],
  [
    "entry-2127",
    "6500",
    "DHANUSH"
  ],
  [
    "entry-2128",
    "6500",
    "SANTA ANA"
  ],
  [
    "entry-2129",
    "6500",
    "METROPOLIS"
  ],
  [
    "entry-2130",
    "wlc",
    "CN5230C-SCP"
  ],
  [
    "entry-2131",
    "wlc",
    "CN5645-NSP"
  ],
  [
    "entry-2132",
    "wlc",
    "NIC_XLE_10G"
  ],
  [
    "entry-2133",
    "asr",
    "JASPER FOREST"
  ],
  [
    "entry-2134",
    "uea",
    "RUDY"
  ],
  [
    "entry-2135",
    "uea",
    "PEGASUS"
  ],
  [
    "entry-2136",
    "uea",
    "CRETE"
  ],
  [
    "entry-2137",
    "uea",
    "STRIKER"
  ],
  [
    "entry-2138",
    "4500",
    "MOBAT"
  ],
  [
    "entry-2139",
    "4500",
    "PREDATOR"
  ],
  [
    "entry-2140",
    "6500",
    "EARL1"
  ],
  [
    "entry-2141",
    "6500",
    "EARL2"
  ],
  [
    "entry-2142",
    "6500",
    "EARL3"
  ],
  [
    "entry-2143",
    "6500",
    "EARL4"
  ],
  [
    "entry-2144",
    "wlc",
    "YODA / QFP complex"
  ],
  [
    "entry-2145",
    "wlc",
    "UCS C220 M4 / C240 M4"
  ],
  [
    "entry-2146",
    "wlc",
    "AIR-CT6870-NIC-K9"
  ],
  [
    "entry-2147",
    "fwsm",
    "Pentium-class processors"
  ],
  [
    "entry-2148",
    "fwsm",
    "Daughter Card processors"
  ],
  ["entry-2149","4500","JAX"],
  ["entry-2150","4500","TABOM"],
  ["entry-2151","wlc","AIR-CPU-E52609D / Xeon E5-2609 v3"],
  ["entry-2152","wlc","AIR-CPU-E52680D / Xeon E5-2680 v3"],
  ["entry-2153","wlc","Ice Lake-D (12C)"],
  ["entry-2154","wlc","Ice Lake-D (20C)"],
  ["entry-2155","wlc","Programmable multicore network processor"],
  ["entry-2156","wlc","Ice Lake-D LCC (8C)"],
  ["entry-2157","wlc","CW9800L / Campus Gateway"],
  ["entry-2158","wlc","Software CPP"],
  ["entry-2159","wlc","DPDK 24.11.2"],
  ["entry-2160","wlc","WNCd"],
  ["entry-2161","wlc","CW9800H / CW9800M / CW9800L"]
]

class RecoveryTest(unittest.TestCase):
    def test_recovered_identifiers_remain(self):
        for entry_id, section, name in EXPECTED:
            with self.subTest(entry=entry_id, section=section):
                data = json.loads((ROOT / "data/catalog" / (section + ".json")).read_text(encoding="utf-8"))
                records = {r["id"]: r for r in data["records"]}
                self.assertIn(entry_id, records)
                self.assertEqual(records[entry_id]["name"], name)
                self.assertIn('href="#ref', records[entry_id]["citations"])
