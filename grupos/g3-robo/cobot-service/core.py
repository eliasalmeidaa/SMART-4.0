from contextlib import closing
import sqlite3, json, os, time, uuid
from datetime import datetime, timezone
from pathlib import Path
DB_PATH = os.environ.get('COBOT_DB', str(Path(__file__).parent / 'cobot-local.sqlite3'))
def utcnow(): return datetime.now(timezone.utc).isoformat()
def db():
    conn=sqlite3.connect(DB_PATH, timeout=10)
    conn.execute('PRAGMA journal_mode=WAL')
    conn.execute("CREATE TABLE IF NOT EXISTS inspections (correlation_id TEXT PRIMARY KEY, qrCode TEXT NOT NULL, resultado TEXT NOT NULL, pontuacaoQualidade REAL NOT NULL, timestamp TEXT NOT NULL, station TEXT NOT NULL, order_id TEXT)")
    conn.commit(); return conn
def validate(event):
    if not isinstance(event,dict): raise ValueError('evento deve ser objeto')
    for key in ('correlation_id','qrCode','resultado','pontuacaoQualidade','timestamp'):
        if key not in event: raise ValueError('campo ausente: '+key)
    if not str(event['correlation_id']).strip() or not str(event['qrCode']).strip(): raise ValueError('identificadores vazios')
    if event['resultado'] not in ('INSPECTED_OK','INSPECTED_NOK'): raise ValueError('resultado inválido')
    score=float(event['pontuacaoQualidade'])
    if not 0 <= score <= 100: raise ValueError('pontuação fora de 0..100')
    if (score >= 80) != (event['resultado']=='INSPECTED_OK'): raise ValueError('classificação incompatível com pontuação')
    return event
def save_event(event):
    validate(event)
    with closing(db()) as conn, conn:
        cur=conn.execute('INSERT OR IGNORE INTO inspections VALUES (?,?,?,?,?,?,?)', (str(event['correlation_id']),str(event['qrCode']),event['resultado'],float(event['pontuacaoQualidade']),str(event['timestamp']),str(event.get('station','MONTAGEM')),event.get('order_id')))
        return cur.rowcount==1
def history(limit=100):
    with closing(db()) as conn, conn:
        rows=conn.execute('SELECT correlation_id,qrCode,resultado,pontuacaoQualidade,timestamp,station,order_id FROM inspections ORDER BY timestamp DESC LIMIT ?', (max(1,min(int(limit),500)),)).fetchall()
    return [dict(zip(('correlation_id','qrCode','resultado','pontuacaoQualidade','timestamp','station','order_id'),r)) for r in rows]
class Deduplicator:
    def __init__(self,window=2): self.window=window;self.last={}
    def accept(self,qr,result,now=None):
        now=time.monotonic() if now is None else now
        key=(qr,result);last=self.last.get(key)
        if last is not None and now-last<self.window:return False
        self.last[key]=now
        self.last={k:v for k,v in self.last.items() if now-v<max(60,self.window)}
        return True
def event_for(qr,score,correlation_id=None,order_id=None):
    score=float(score)
    return {'correlation_id':correlation_id or str(uuid.uuid4()),'qrCode':qr,'resultado':'INSPECTED_OK' if score>=80 else 'INSPECTED_NOK','pontuacaoQualidade':score,'timestamp':utcnow(),'station':'MONTAGEM','order_id':order_id}
