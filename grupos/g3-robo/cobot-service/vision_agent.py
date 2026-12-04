"""Agente de inspeção: replay seguro ou captura QR opcional de arquivo de imagem.
Não aciona câmera, PLC, garra ou robô reais. Não assume score visual real.
"""
import argparse,json,sys
from core import Deduplicator,event_for

def replay(path,callback):
    dedup=Deduplicator(2)
    for line in open(path,encoding='utf-8'):
        if not line.strip():continue
        item=json.loads(line)
        qr=item['qrCode']; score=float(item['pontuacaoQualidade']); t=float(item.get('elapsed',0))
        result='INSPECTED_OK' if score>=80 else 'INSPECTED_NOK'
        if dedup.accept(qr,result,t):callback(event_for(qr,score,item.get('correlation_id'),item.get('order_id')))

def qr_from_image(path):
    try:import cv2
    except ImportError as e:raise RuntimeError('Instale opencv-python-headless') from e
    frame=cv2.imread(path)
    if frame is None:raise ValueError('Imagem não encontrada')
    qr,_,_=cv2.QRCodeDetector().detectAndDecode(frame)
    return qr or None

def main():
    p=argparse.ArgumentParser();p.add_argument('--replay');p.add_argument('--image');p.add_argument('--score',type=float);p.add_argument('--publish',action='store_true');a=p.parse_args()
    def emit(event):
        if a.publish:
            from queue_consumer import publish
            publish(event)
        else:print(json.dumps(event,ensure_ascii=False))
    if a.replay:replay(a.replay,emit)
    elif a.image:
        if a.score is None:p.error('--score é obrigatório: a leitura QR não mede qualidade')
        qr=qr_from_image(a.image)
        if not qr:raise SystemExit('QR não detectado')
        emit(event_for(qr,a.score))
    else:p.error('informe --replay ou --image')
if __name__=='__main__':main()
