import unittest,tempfile,os,sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
import core
class CoreTests(unittest.TestCase):
 def setUp(self):
  self.tmp=tempfile.TemporaryDirectory();core.DB_PATH=str(Path(self.tmp.name)/'test.sqlite3')
 def tearDown(self):self.tmp.cleanup()
 def test_score_ok(self):self.assertEqual(core.event_for('QR',80)['resultado'],'INSPECTED_OK')
 def test_score_nok(self):self.assertEqual(core.event_for('QR',79)['resultado'],'INSPECTED_NOK')
 def test_dedup_window(self):
  d=core.Deduplicator();self.assertTrue(d.accept('QR','INSPECTED_OK',0));self.assertFalse(d.accept('QR','INSPECTED_OK',1));self.assertTrue(d.accept('QR','INSPECTED_OK',2))
 def test_persist_idempotent(self):
  e=core.event_for('QR',90,'id-1');self.assertTrue(core.save_event(e));self.assertFalse(core.save_event(e));self.assertEqual(len(core.history()),1)
 def test_reject_mismatch(self):
  e=core.event_for('QR',90);e['resultado']='INSPECTED_NOK'
  with self.assertRaises(ValueError):core.save_event(e)
if __name__=='__main__':unittest.main()
