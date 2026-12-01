import unittest
from figure_audit import report, ROOT, LEDGER
import json

class FigureAuditTests(unittest.TestCase):
    def test_ledger_current_and_unique(self):
        actual=report()
        self.assertEqual(actual,json.loads((ROOT/LEDGER).read_text(encoding="utf-8")))
        self.assertEqual(len({x["id"] for x in actual["figures"]}),actual["figure_count"])
        self.assertTrue(all(x["placement_ids"] for x in actual["figures"]))
    def test_review_scope(self):
        rows={x["id"]:x for x in report()["figures"]}
        for id in ("fig-07","fig-35","fig-38","fig-cat9k-110"):
            self.assertEqual(rows[id]["review_status"],"edited_against_repository")
            self.assertEqual(rows[id]["external_source_review"],"not_checked")
        self.assertIn("quantitative_labels_review_required",rows["fig-cat9k-110"]["mechanical_flags"])
if __name__=="__main__": unittest.main()
