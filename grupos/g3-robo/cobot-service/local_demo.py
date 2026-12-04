import json, os, time, urllib.request
from pathlib import Path
from vision_agent import replay
from core import event_for
BASE=os.getenv('COBOT_URL','http://127.0.0.1:8085')
def send(event):
    event=event_for(event['qrCode'],event['pontuacaoQualidade'])
    req=urllib.request.Request(BASE+'/api/cobot/inspection',data=json.dumps(event).encode(),headers={'Content-Type':'application/json','Authorization':'Bearer replay-ENGINEER'})
    with urllib.request.urlopen(req,timeout=10) as r: print(json.dumps({'event':event,'response':json.load(r)},ensure_ascii=False),flush=True)
if __name__=='__main__': replay(Path(__file__).with_name('replay.jsonl'),send)
