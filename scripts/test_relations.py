import unittest
from build import build
from validate import validate_data, validate
from relations import validate_graph
class RelationTest(unittest.TestCase):
    def test_graph_and_reverse_index(self):
        data,sources,figures=validate_data()
        graph=validate_graph(data,sources)
        self.assertGreaterEqual(len(graph["relations"]),50)
        self.assertEqual(len({r["id"] for r in graph["relations"]}),len(graph["relations"]))
        self.assertTrue(any(r["certainty"]=="candidate" for r in graph["relations"]))
        self.assertTrue(any(r["quantity"] is None for r in graph["relations"]))
        validate(build(),data,sources,figures)
