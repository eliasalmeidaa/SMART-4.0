"""RabbitMQ: ack apenas depois de persistência; retry via requeue em falha temporária.
Para Cloud Run, usar consumidor worker sempre ativo/gerenciado; não iniciar no handler HTTP.
"""
import os,json,sys
from core import save_event
QUEUE=os.getenv('COBOT_QUEUE','cobot_events')
def connection():
    import pika
    url=os.getenv('AMQP_URL','amqp://guest:guest@localhost:5672/')
    return pika.BlockingConnection(pika.URLParameters(url))
def publish(event):
    import pika
    c=connection()
    try:
        ch=c.channel();ch.queue_declare(queue=QUEUE,durable=True)
        ch.basic_publish(exchange='',routing_key=QUEUE,body=json.dumps(event).encode(),properties=pika.BasicProperties(delivery_mode=2,content_type='application/json'))
    finally:c.close()
def consume():
    c=connection();ch=c.channel();ch.queue_declare(queue=QUEUE,durable=True);ch.basic_qos(prefetch_count=1)
    def on_message(channel,method,properties,body):
        try:
            event=json.loads(body);save_event(event)
        except (ValueError,KeyError,TypeError,json.JSONDecodeError) as exc:
            print('Mensagem inválida enviada para descarte:',exc,flush=True)
            channel.basic_nack(method.delivery_tag,requeue=False)
        except Exception as exc:
            print('Erro temporário de persistência:',exc,flush=True)
            channel.basic_nack(method.delivery_tag,requeue=True)
        else:
            channel.basic_ack(method.delivery_tag)
            print("ACK",event["correlation_id"],flush=True)
    ch.basic_consume(queue=QUEUE,on_message_callback=on_message)
    print('Consumindo',QUEUE,flush=True);ch.start_consuming()
if __name__=='__main__':consume()
