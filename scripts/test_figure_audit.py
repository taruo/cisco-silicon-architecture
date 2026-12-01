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
    def test_quantitative_review_counts(self):
        actual=report()
        rows={x["id"]:x for x in actual["figures"]}
        self.assertEqual(sum(actual["quantitative_review_status"].values()),actual["flags"]["quantitative_labels_review_required"])
        for id in ("fig-42","fig-43","fig-22","fig-55","fig-56"):
            self.assertEqual(rows[id]["quantitative_review"],"verified_primary_source")
            self.assertTrue(rows[id]["quantitative_note"])
        self.assertTrue(set(("ref712","ref713","ref714")) <= set(rows["fig-42"]["refs"]))
if __name__=="__main__": unittest.main()
