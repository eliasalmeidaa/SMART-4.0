import unittest,tempfile
from pathlib import Path
from fastapi.testclient import TestClient
import core
from app import app
class ApiTests(unittest.TestCase):
 def setUp(self):
  self.tmp=tempfile.TemporaryDirectory();core.DB_PATH=str(Path(self.tmp.name)/'test.db');self.c=TestClient(app)
 def tearDown(self): self.c.close();self.tmp.cleanup()
 def test_auth(self):
  self.assertEqual(self.c.get('/api/cobot/status').status_code,401)
  self.assertEqual(self.c.get('/api/cobot/status',headers={'Authorization':'Bearer replay-OPERATOR'}).status_code,200)
 def test_replay(self):
  h={'Authorization':'Bearer replay-ENGINEER'};e=core.event_for('QR',94)
  self.assertEqual(self.c.post('/api/cobot/inspection',json=e,headers={'Authorization':'Bearer replay-OPERATOR'}).status_code,403)
  self.assertTrue(self.c.post('/api/cobot/inspection',json=e,headers=h).json()['created'])
  self.assertFalse(self.c.post('/api/cobot/inspection',json=e,headers=h).json()['created'])
  self.assertEqual(len(self.c.get('/api/cobot/inspections',headers=h).json()['items']),1)
 def test_motion_blocked(self):
  self.assertEqual(self.c.post('/api/cobot/routines',headers={'Authorization':'Bearer replay-ENGINEER'}).status_code,403)
 def test_panel(self): self.assertEqual(self.c.get('/').status_code,200)
