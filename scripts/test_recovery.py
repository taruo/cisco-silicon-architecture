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
  ]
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
