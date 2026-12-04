import os
from fastapi import FastAPI, HTTPException, Header, Depends
from fastapi.responses import HTMLResponse
from pathlib import Path
from pydantic import BaseModel, Field
from typing import Literal
from core import db, history, save_event
app=FastAPI(title='SMART 4.0 Cobot Service — Grupo 2',version='1.0.0',description='API de eventos e inspeção; SEM comandos físicos de movimento.')
class Inspection(BaseModel):
    correlation_id:str=Field(min_length=1)
    qrCode:str=Field(min_length=1)
    resultado:Literal['INSPECTED_OK','INSPECTED_NOK']
    pontuacaoQualidade:float=Field(ge=0,le=100)
    timestamp:str
    station:str='MONTAGEM'
    order_id:str|None=None

def role(authorization:str|None=Header(default=None)):
    # Modo local de teste; não é autenticação de produção.
    # Em produção, JWT deve ser validado por IdP/G5 com assinatura, exp, aud e RBAC.
    if os.getenv('COBOT_MODE','replay')!='replay':
        raise HTTPException(503,'Autenticação de produção ainda não configurada')
    if not authorization or not authorization.startswith('Bearer replay-'):
        raise HTTPException(401,'Token de teste ausente')
    value=authorization.removeprefix('Bearer replay-')
    if value not in ('OPERATOR','ENGINEER','MANAGER','ADMIN'):
        raise HTTPException(401,'Token de teste inválido')
    return value
@app.on_event('startup')
def startup(): db().close()
@app.get('/health')
def health(): return {'status':'ok','mode':os.getenv('COBOT_MODE','replay'),'physical_motion_enabled':False}
@app.get('/api/v1/cobot/status')
@app.get('/api/cobot/status')
def status(user=Depends(role)):
    return {'mode':'replay','robot_connected':False,'robot_motion_enabled':False,'gripper_motion_enabled':False,'inspections':len(history(500))}
@app.get('/api/v1/cobot/inspections')
@app.get('/api/cobot/inspections')
def inspections(limit:int=100,user=Depends(role)): return {'items':history(limit)}
@app.post('/api/v1/cobot/inspection',status_code=201)
@app.post('/api/cobot/inspection',status_code=201)
def inspection(event:Inspection,user=Depends(role)):
    if user not in ('ENGINEER','MANAGER','ADMIN'):raise HTTPException(403,'Papel sem permissão de publicar inspeções')
    try: inserted=save_event(event.model_dump())
    except ValueError as exc:raise HTTPException(422,str(exc))
    return {'persisted':True,'created':inserted,'deduplicated':not inserted,'correlation_id':event.correlation_id}
@app.post('/api/v1/cobot/routines',status_code=403)
@app.post('/api/cobot/routines',status_code=403)
def routines(user=Depends(role)):
    raise HTTPException(403,'Movimento físico desabilitado: autorização formal e validação de intertravamentos obrigatórias')

@app.get("/", response_class=HTMLResponse, include_in_schema=False)
def panel(): return Path(__file__).with_name("painel.html").read_text(encoding="utf-8")
