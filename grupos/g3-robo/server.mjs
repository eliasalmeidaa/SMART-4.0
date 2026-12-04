import http from 'node:http';
import net from 'node:net';
import { readFileSync } from 'node:fs';
import { primaryNames, ihmNames, validateRead } from './plc-diagnostic.mjs';
import { executeProgramCommand } from './robot-control.mjs';
const montagemMap = JSON.parse(readFileSync(new URL('./montagem-mapa.json', import.meta.url), 'utf8'));
const devices = [
 ['Roteador','192.168.150.1',null], ['CLP Montagem','192.168.150.30',102],
 ['IHM Montagem','192.168.150.31',null], ['Câmera','192.168.150.32',null],
 ['Robô UR','192.168.150.33',29999], ['Garra SCHUNK','192.168.150.34',null],
 ['Node-RED','192.168.150.200',1880], ['Notebook',process.env.NOTEBOOK_IP||'192.168.150.203',null]
];
function probe(host,port,timeout=2500){return new Promise(resolve=>{
 if(!port)return resolve({status:'não testado',detail:'Sem porta de diagnóstico definida'});
 const socket=net.createConnection({host,port});let settled=false;
 const finish=(status,detail)=>{if(settled)return;settled=true;socket.destroy();resolve({status,detail});};
 socket.setTimeout(timeout);socket.once('connect',()=>finish('acessível',`TCP ${port} respondeu`));
 socket.once('timeout',()=>finish('indisponível','Tempo esgotado'));
 socket.once('error',e=>finish('indisponível',e.code||'Erro de conexão'));
});}
function dashboardQuery(host,command){return new Promise(resolve=>{
 const socket=net.createConnection({host,port:29999});let data='';let settled=false;
 const finish=result=>{if(settled)return;settled=true;socket.destroy();resolve(result);};
 socket.setTimeout(1800);
 socket.on('data',chunk=>{data+=chunk.toString();const lines=data.split(/\r?\n/).filter(Boolean);if(lines.length>=2&&data.endsWith('\n'))finish(lines.slice(1).join(' ').slice(0,220));});
 socket.on('connect',()=>socket.write(command+'\n'));
 socket.on('timeout',()=>finish('Sem resposta'));
 socket.on('error',e=>finish(`Indisponível (${e.code})`));
 socket.on('close',()=>finish('Sem resposta'));
});}
const PLC_HOST=process.env.PLC_HOST||'192.168.150.30';
const PLC_PORT=Number(process.env.PLC_PORT||102);
const PLC_RACK=Number(process.env.PLC_RACK||0);
const PLC_SLOT=Number(process.env.PLC_SLOT||1);
const interval=30000;
const VERSION='smart40-v5-controle-supervisionado';
// Somente o integrador responsável pode comissionar a interface após validação presencial.
const authorized = process.env.SMART40_COMMISSIONED === 'true';
let commandBusy=false;
let pending=null, last=null, lastAt=0;
const failure=(error,group)=>({connected:false,error,group,values:{},readCount:0,timestamp:new Date().toISOString()});
async function readOnce(group){
 const names=group==='ihm'?ihmNames:primaryNames;
 const addresses=Object.fromEntries(montagemMap.allVariables.map(x=>[x.name,x.addr]));
 if(names.some(n=>!addresses[n]))return failure('Variável ausente no mapa',group);
 let S7;
 try{const mod=await import('nodes7');S7=mod.default||mod;}catch(e){return failure(String(e),group);}
 return new Promise(resolve=>{
 let conn,finished=false;
 const end=obj=>{if(finished)return;finished=true;clearTimeout(timer);try{conn?.dropConnection()}catch{}resolve(obj);};
 const fail=e=>end(failure(String(e),group));
 const timer=setTimeout(()=>fail('Tempo limite de leitura S7 (12 s)'),12000);
 try{
 conn=new S7({doNotOptimize:true});
 conn.initiateConnection({host:PLC_HOST,port:PLC_PORT,rack:PLC_RACK,slot:PLC_SLOT,timeout:5000},err=>{
 if(finished)return;
 if(err)return fail(err);
 try{
 conn.setTranslationCB(name=>addresses[name]);
 conn.addItems(names);
 conn.readAllItems((readErr,values)=>{
 if(finished)return;
 try{
 const valid=validateRead(names,values,readErr);
 end({connected:true,group,timestamp:new Date().toISOString(),values:valid,readCount:names.length});
 }catch(e){fail(e.message);}
 });
 }catch(e){fail(e);}
 });
 }catch(e){fail(e);}
 });
}
function readPlc(group){
 if(commandBusy)return Promise.resolve(failure('Controle em verificação; aguarde a conclusão.',group));
 if(pending)return Promise.resolve(failure('Consulta S7 em andamento; tente novamente após concluir.',group));
 if(last && Date.now()-lastAt<interval){
  if(last.group===group)return Promise.resolve({...last,cached:true});
  return Promise.resolve(failure('Aguarde 30 segundos entre grupos para evitar consultas concorrentes.',group));
 }
 pending=readOnce(group).catch(e=>failure(String(e),group)).then(result=>{last=result;lastAt=Date.now();console.log('[S7]',group,result.connected?'OK '+result.readCount+' variáveis':result.error,result.timestamp);return result;}).finally(()=>{pending=null;});
 return pending;
}
async function freshCommandRead(){
 if(pending || (last && Date.now()-lastAt<interval))return failure('Intervalo mínimo entre consultas S7; aguarde 30 segundos.','principal');
 const result=await readOnce('principal');last=result;lastAt=Date.now();return result;
}
async function controlDashboard(){
 const queries={remote:'is in remote control',robotmode:'robotmode',safetystatus:'safetystatus',running:'running',programState:'programState',loadedProgram:'get loaded program'};
 const out={};for(const [key,cmd] of Object.entries(queries))out[key]=await dashboardQuery('192.168.150.33',cmd);return out;
}
function send(res,status,obj){res.writeHead(status);res.end(JSON.stringify(obj));}
const server=http.createServer(async(req,res)=>{
 const route=new URL(req.url || '/', 'http://127.0.0.1').pathname.replace(/\/+$/, '') || '/';
 res.setHeader('Access-Control-Allow-Origin','http://localhost:8082');
 res.setHeader('Content-Type','application/json; charset=utf-8');
 res.setHeader('Cache-Control','no-store');
 if(req.method==='OPTIONS'){res.writeHead(204,{'Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type, X-Smart40-Confirmacao'});res.end();return;}
 if(req.method==='GET'&&route==='/'){send(res,200,{version:VERSION,mode:'monitoramento-e-controle-supervisionado',controlCommissioned:authorized,routes:['/api/status','/api/montagem/mapa','/api/montagem/valores','POST /api/robo/comando']});return;}
 if(req.method==='GET'&&route==='/api/montagem/mapa'){send(res,200,montagemMap);return;}
 if(req.method==='GET'&&route==='/api/montagem/valores'){const group=new URL(req.url,'http://127.0.0.1').searchParams.get('grupo')==='ihm'?'ihm':'principal';send(res,200,await readPlc(group));return;}
 if(route==='/api/robo/comando' && req.method==='POST'){
  if(req.headers.origin!=='http://localhost:8082' && req.headers.origin!=='http://127.0.0.1:8082'){send(res,403,{error:'Origem local não autorizada'});return;}
  if(req.headers['x-smart40-confirmacao']!=='operador-supervisionado'){send(res,403,{error:'Confirmação explícita necessária'});return;}
  if(commandBusy){send(res,409,{error:'Já existe comando em andamento'});return;}
  commandBusy=true;
  try {
   const action=new URL(req.url,'http://127.0.0.1').searchParams.get('acao');
   const result=await executeProgramCommand({action,authorized,readPLC:freshCommandRead,readDashboard:controlDashboard,sendCommand:cmd=>dashboardQuery('192.168.150.33',cmd)});
   console.log('[CONTROLE]',new Date().toISOString(),action,result.ok?'ACEITO':result.error);
   send(res,result.status,result);
  }finally{commandBusy=false;}
  return;
 }
 if(route.startsWith('/api/robo/comando')||route.startsWith('/api/garra/comando')){send(res,403,{error:'Comando não permitido nesta interface.'});return;}
 if(req.method!=='GET'||route!=='/api/status'){send(res,404,{error:'Rota não encontrada'});return;}
 const results=await Promise.all(devices.map(async([name,ip,port])=>({name,ip,port,...(name==='CLP Montagem'?{status:last?.connected && Date.now()-lastAt<interval?'acessível':'não testado',detail:'Consultar /api/montagem/valores; sem sondagem TCP adicional'}:await probe(ip,port))})));
 const robot=results.find(d=>d.name==='Robô UR');
 const dashboard=robot.status==='acessível'?{
 robotmodel:await dashboardQuery('192.168.150.33','get robot model'),
 polyscope:await dashboardQuery('192.168.150.33','PolyscopeVersion'),
 remote:await dashboardQuery('192.168.150.33','is in remote control'),
 robotmode:await dashboardQuery('192.168.150.33','robotmode'),
 running:await dashboardQuery('192.168.150.33','running'),
 safetystatus:await dashboardQuery('192.168.150.33','safetystatus'),
 programState:await dashboardQuery('192.168.150.33','programState'),
 loadedProgram:await dashboardQuery('192.168.150.33','get loaded program')}:null;
 send(res,200,{version:VERSION,mode:'monitoramento-e-controle-supervisionado',controlCommissioned:authorized,timestamp:new Date().toISOString(),devices:results,dashboard});
});
server.listen(3001,'127.0.0.1',()=>{console.log('Servidor '+VERSION+' iniciado! Controle comissionado: '+authorized);console.log('CLP: '+PLC_HOST+' | Grupos: principal e ihm (somente leitura)');console.log('http://127.0.0.1:3001/api/status');console.log('http://127.0.0.1:3001/api/montagem/valores');});
