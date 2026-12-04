<script setup lang="ts">
import { computed, ref, onBeforeUnmount, onMounted } from 'vue';
type Page = 'executar'|'programa'|'instalacao'|'mover';
const diagnostics = ref<any>(null);
const diagnosticsBusy = ref(false);
const plcBusy = ref(false);
const montagemMap=ref<any>(null);
const showAllVariables=ref(false);
const montagemMapError=ref('');
async function refreshMontagemMap(){try{const r=await fetch('/api/montagem/mapa');if(!r.ok)throw Error('HTTP '+r.status);montagemMap.value=await r.json();montagemMapError.value='';}catch(e){montagemMapError.value=String(e)}}
const plcLive=ref<any>(null);
const plcLiveError=ref('');
let plcTimer:ReturnType<typeof setInterval>|undefined;
async function refreshPlc(group='principal'){
 if(plcBusy.value)return;
 plcBusy.value=true;
 try{const r=await fetch('/api/montagem/valores?grupo='+group,{signal:AbortSignal.timeout(17000)});
  if(!r.ok)throw Error('HTTP '+r.status);
  plcLive.value=await r.json();plcLiveError.value=plcLive.value.connected?'':plcLive.value.error||'CLP não conectado';
 }catch(e){plcLive.value=null;plcLiveError.value=String(e)}finally{plcBusy.value=false;}
}
const diagnosticsError = ref('Backend de diagnóstico não conectado. Execute npm.cmd run diagnostico em outro terminal.');
let diagnosticsTimer:ReturnType<typeof setInterval>|undefined;
async function refreshDiagnostics(){
 if(diagnosticsBusy.value)return;
 diagnosticsBusy.value=true;
 try {
  const response=await fetch('/api/status',{signal:AbortSignal.timeout(22000)});
  if(!response.ok)throw new Error('HTTP '+response.status);
  diagnostics.value=await response.json();diagnosticsError.value=diagnostics.value.version==='smart40-v5-controle-supervisionado'?'':'Atenção: backend de outra versão. Pare o servidor antigo e inicie o desta pasta.';
 }catch(e){diagnosticsError.value='Backend indisponível: '+String(e);diagnostics.value=null;}finally{diagnosticsBusy.value=false;}
}
onMounted(()=>{refreshMontagemMap();refreshDiagnostics();diagnosticsTimer=setInterval(refreshDiagnostics,15000);});

const page=ref<Page>('executar');
const dashboard=computed(()=>diagnostics.value?.dashboard);
type ProgramAction = 'play'|'pause'|'stop';
const actionLabels: Record<ProgramAction,string> = {play:'Iniciar',pause:'Pausar',stop:'Parar'};
const commandBusy=ref(false);
const commandMessage=ref('');
const commissioned=computed(()=>diagnostics.value?.controlCommissioned===true && !diagnosticsError.value);
async function requestProgram(action:ProgramAction){
 if(commandBusy.value || !commissioned.value)return;
 if(!window.confirm(actionLabels[action]+' o programa físico? Confirme somente em operação supervisionada, conforme o procedimento da estação.'))return;
 commandBusy.value=true;commandMessage.value='Verificando pré-condições no CLP e no UR...';
 try{
  const r=await fetch('/api/robo/comando?acao='+action,{method:'POST',headers:{'X-Smart40-Confirmacao':'operador-supervisionado'},signal:AbortSignal.timeout(30000)});
  const result=await r.json();
  commandMessage.value=r.ok && result.ok ? result.message+' '+result.response : 'Não autorizado ou não confirmado: '+(result.error||'HTTP '+r.status);
 }catch(e){commandMessage.value='Resposta não confirmada. Confira o pendant antes de repetir. '+String(e);}
 finally{commandBusy.value=false;await refreshDiagnostics();}
}
// Demonstração local não faz requisições HTTP, TCP ou S7.
const demoState=ref<'STOPPED'|'PLAYING'|'PAUSED'>('STOPPED');
const demoAction=(action:ProgramAction)=>{if(action==='play')demoState.value='PLAYING';else if(action==='pause'&&demoState.value==='PLAYING')demoState.value='PAUSED';else if(action==='stop')demoState.value='STOPPED';};

const realRows=computed(()=>[
 {name:'Modelo informado',value:dashboard.value?.robotmodel},
 {name:'Versão PolyScope',value:dashboard.value?.polyscope},
 {name:'Controle remoto (consulta)',value:dashboard.value?.remote},
 {name:'Modo do robô',value:dashboard.value?.robotmode},
 {name:'Programa em execução',value:dashboard.value?.running},
 {name:'Estado de segurança',value:dashboard.value?.safetystatus},
 {name:'Estado do programa',value:dashboard.value?.programState},
 {name:'Programa carregado',value:dashboard.value?.loadedProgram},
]);
onBeforeUnmount(()=>{if(diagnosticsTimer)clearInterval(diagnosticsTimer);if(plcTimer)clearInterval(plcTimer);});
</script>
<template>
<div class="ur-shell">
  <div style="padding:10px;background:#e6eef8;color:#172b45"><b>Robô físico · monitoramento real:</b> {{dashboard?.robotmode || 'Estado não confirmado'}} · {{dashboard?.safetystatus || 'Segurança não confirmada'}} </div>
  <div class="ur-top"><div class="ur-nav">
    <button :class="{selected:page==='executar'}" @click="page='executar'"><b class="ur-logo">UR</b><small>Executar</small></button>
    <button :class="{selected:page==='programa'}" @click="page='programa'"><span>▤</span><small>Programa</small></button>
    <button :class="{selected:page==='instalacao'}" @click="page='instalacao'"><span>⚒</span><small>Instalação</small></button>
    <button :class="{selected:page==='mover'}" @click="page='mover'"><span>✥</span><small>Mover</small></button>
  </div><div class="ur-file">SMART 4.0 · Estação de montagem<small>Controlador real · rede da bancada</small></div></div>
  <div v-if="page==='executar'||page==='programa'" class="ur-execute">
    <div class="ur-left"><div class="ur-heading">Programa real</div><div class="ur-empty" style="overflow-wrap:anywhere;padding:12px">{{dashboard?.loadedProgram || 'Não confirmado'}}</div><p class="ur-muted">Estado informado pelo controlador</p><strong>{{dashboard?.programState || 'Não confirmado'}}</strong><div class="ur-heading control">Controle de programa · supervisionado</div><div class="ur-big-controls"><button :disabled="!commissioned||commandBusy" class="round-play" title="Iniciar programa" @click="requestProgram('play')">▶</button><button :disabled="!commissioned||commandBusy" title="Pausar programa" @click="requestProgram('pause')">Ⅱ</button><button :disabled="!commissioned||commandBusy" class="round-stop" title="Parar programa" @click="requestProgram('stop')">■</button></div><p class="ur-muted">{{commissioned ? 'Pré-condições verificadas antes de cada comando.' : 'Controle físico não comissionado.'}}</p><p v-if="commandMessage" role="status" style="padding:8px;overflow-wrap:anywhere">{{commandMessage}}</p></div>
    <div class="ur-variables"><div class="ur-heading">Dados reais do controlador</div><div v-for="item in realRows" :key="item.name" class="ur-row"><b>{{item.name}}</b><p>{{item.value || 'Não confirmado'}}</p></div><div class="ur-row"><b>Última consulta</b><p>{{diagnostics?.timestamp ? new Date(diagnostics.timestamp).toLocaleString() : 'Sem leitura'}}</p></div></div>
  </div>
  <div v-else-if="page==='instalacao'" class="ur-install"><div class="ur-side"><div class="ur-sideitem on">SCHUNK EGH</div></div><div class="ur-installmain"><div class="ur-heading">Garra física</div><div class="ur-placeholder"><p>IP: configurado na rede da bancada</p><p>Posição, curso e estado da garra: não medidos pela aplicação.</p><p>Utilize o URCap original no pendant físico sob supervisão.</p><button disabled>Abrir</button> <button disabled>Fechar</button></div></div></div>
  <div v-else class="ur-move"><h2>Movimentação física</h2><p>Posição e velocidade reais não disponíveis nesta interface.</p><p>Movimente somente pelo Teach Pendant original, sob supervisão.</p><button disabled>Mover robô</button></div>
  <div class="ur-footer"><span>{{dashboard?.robotmode || 'Estado não confirmado'}}</span><span>Monitoramento real · controle supervisionado</span><span>Velocidade: não medida</span></div>
</div>
<section class="ur-diagnostics"><h3>Diagnóstico da rede da bancada · SOMENTE LEITURA</h3><p>Esta seção mostra somente dados consultados. O controle de programa é separado e depende de comissionamento presencial.</p><button :disabled="diagnosticsBusy" @click="refreshDiagnostics">{{diagnosticsBusy?'Consultando equipamentos...':'Atualizar conexões'}}</button><p v-if="diagnostics"><small>Última consulta: {{new Date(diagnostics.timestamp).toLocaleString()}}</small></p><p v-if="diagnosticsError">{{diagnosticsError}}</p><template v-if="diagnostics"><div class="ur-devices"><div v-for="device in diagnostics.devices" :key="device.name"><b>{{device.name}}</b><code>{{device.ip}}</code><span :class="device.status==='acessível'?'ok':'warn'">{{device.status}}</span><small>{{device.detail}}</small></div></div><p v-if="diagnostics.dashboard"><b>Estado real informado pelo controlador:</b> {{diagnostics.dashboard.robotmode}} · {{diagnostics.dashboard.running}} · {{diagnostics.dashboard.safetystatus}} · {{diagnostics.dashboard.programState}} · {{diagnostics.dashboard.loadedProgram}}</p><small>"Não testado" não significa desconectado: não há porta de diagnóstico confirmada. Uma porta TCP acessível não confirma operação segura.</small></template></section>
<section class="ur-diagnostics" style="margin-top:12px"><h3>Integração MONTAGEM · Mapa real do Node-RED</h3><p><b>Origem:</b> flows (1).json — CLP S7 da estação (rede da bancada), rack 0, slot 1.</p><p>Os endereços abaixo foram extraídos do fluxo real. Os valores são consultados diretamente no CLP quando a conexão S7 estiver disponível. <b>Não são realizadas escritas no CLP.</b></p><button :disabled="plcBusy" @click="refreshMontagemMap();refreshPlc('principal')">{{plcBusy?'Consultando CLP...':'Atualizar mapa e valores reais'}}</button> <button :disabled="plcBusy" @click="refreshPlc('ihm')">Consultar sinais da IHM</button><p><small>Use um grupo por vez, com 30 segundos entre consultas. Dados de monitoramento não são autorização de movimento.</small></p><p><b>Leitura S7:</b> {{plcLive?.connected?'Conectado · leitura real':'Sem conexão'}} <span v-if="plcLive?.connected"> · {{plcLive.group}} · {{plcLive.readCount}} variáveis · {{plcLive.timestamp}} · {{plcLive.cached?'cache':'nova consulta'}}</span></p><p v-if="plcLive?.connected && plcLive.values?.segurancaOK === false" class="warn"><b>segurancaOK = false:</b> sinal deve ser conferido com o responsável pela estação; não inverter nem forçar.</p><p v-if="plcLive?.connected && plcLive.values?.condicaoIniciar === false" class="warn"><b>condicaoIniciar = false:</b> condição de início não sinalizada.</p><p v-if="plcLiveError" class="warn">{{plcLiveError}}</p><p v-if="montagemMapError">{{montagemMapError}}</p><template v-if="montagemMap"><p><b>Variáveis mapeadas:</b> {{montagemMap.allVariables.length}} · <b>Valores ao vivo:</b> {{plcLive?.connected?'última leitura manual (cache de 30 segundos)':'aguardando consulta manual'}}.</p><div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;text-align:left"><thead><tr><th>Variável do CLP</th><th>Endereço S7</th><th>Valor real</th></tr></thead><tbody><tr v-for="item in (showAllVariables?montagemMap.allVariables:montagemMap.variables)" :key="item.name"><td style="padding:6px;border-bottom:1px solid #bbb">{{item.name}}</td><td style="padding:6px;border-bottom:1px solid #bbb"><code>{{item.addr}}</code></td><td style="padding:6px;border-bottom:1px solid #bbb">{{plcLive?.connected && Object.prototype.hasOwnProperty.call(plcLive.values,item.name)?String(plcLive.values[item.name]):'Sem leitura'}}</td></tr></tbody></table></div><button @click="showAllVariables=!showAllVariables">{{showAllVariables?'Mostrar principais':'Mostrar todas as variáveis'}}</button></template></section>
<section class="ur-diagnostics" style="margin-top:12px"><h3>Controle físico · Robô UR / Garra SCHUNK</h3><p><b>Preparado para integração, mas bloqueado.</b> O mapa S7 não contém a especificação dos comandos seguros de movimento do UR nem do protocolo de acionamento da EGH. Não há comandos físicos implementados.</p><div style="display:flex;gap:10px;flex-wrap:wrap"><button disabled title="Aguardando programa e intertravamentos validados">Mover robô real — bloqueado</button><button disabled title="Aguardando interface e intertravamentos validados">Abrir garra real — bloqueado</button><button disabled title="Aguardando interface e intertravamentos validados">Fechar garra real — bloqueado</button></div><p><small>Movimento direto e garra continuam indisponíveis. O controle de programa não substitui o pendant físico, o circuito de segurança nem a parada de emergência.</small></p></section>
<section class="ur-diagnostics" style="margin-top:12px"><h3>Demonstração local · SEM COMUNICAÇÃO COM A MÁQUINA</h3><p>Teste visual separado do robô real. Estado simulado: <b>{{demoState}}</b></p><button :disabled="demoState==='PLAYING'" @click="demoAction('play')">Play (simulação)</button> <button :disabled="demoState!=='PLAYING'" @click="demoAction('pause')">Pause (simulação)</button> <button :disabled="demoState==='STOPPED'" @click="demoAction('stop')">Stop (simulação)</button></section><div class="ur-outside">ESTAÇÃO DE MONTAGEM · MONITORAMENTO REAL · CONTROLE SUPERVISIONADO</div>
</template>
