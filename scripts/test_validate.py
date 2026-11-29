import unittest
from validate import check_schema,references,require

class ValidationTests(unittest.TestCase):
    def test_schema_types_and_required(self):
        schema={"type":"object","required":["flag"],"properties":{"flag":{"type":"boolean"}}}
        check_schema({"flag":True},schema)
        for invalid in ({},{"flag":"true"},{"flag":1}):
            with self.assertRaises(ValueError):
                check_schema(invalid,schema)
    def test_enum_and_pattern(self):
        with self.assertRaises(ValueError):
            check_schema("unknown",{"enum":["pending","official"]})
        with self.assertRaises(ValueError):
            check_schema("x1",{"type":"string","pattern":"^ref[0-9]+$"})
    def test_unsupported_schema(self):
        with self.assertRaises(ValueError):
            check_schema("x",{"minLength":2})
    def test_references(self):
        self.assertEqual(references('<a href="#ref12">x</a><a href="#entry-0001">y</a>'),["ref12"])
    def test_require(self):
        with self.assertRaises(ValueError):
            require(False,"invalid")

if __name__=="__main__":
    unittest.main()
