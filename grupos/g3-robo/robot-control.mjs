// Dashboard UR: somente comandos de programa, sem reset, movimento direto ou escrita no CLP.
const commands = Object.freeze({play:'Starting program',pause:'Pausing program',stop:'Stopped'});
export const expectedProgram='/programs/Backup/Programa_atualizado_05_10_26.urp';
export function commandBlock(action, authorized, plc, dash, now=Date.now()) {
 if (!Object.hasOwn(commands, action)) return 'Comando não permitido';
 if (!authorized) return 'Controle físico não comissionado pelo responsável da bancada';
 const t=Date.parse(plc?.timestamp);
 if (!plc?.connected || plc.cached || !Number.isFinite(t) || now-t>15000 || t>now) return 'Leitura nova do CLP indisponível';
 const v=plc.values || {};
 if(v.segurancaOK!==true || v.emergencia!==false || v.emergenciaAtivada!==false) return 'Sinais de segurança não confirmados pelo CLP';
 if(dash?.remote!=='true' || dash?.safetystatus!=='Safetystatus: NORMAL' || dash?.robotmode!=='Robotmode: RUNNING') return 'Estado remoto ou segurança do UR não confirmado';
 if(dash.loadedProgram!==`Loaded program: ${expectedProgram}`) return 'Programa carregado diferente do programa autorizado';
 const state=String(dash.programState || '').split(/\s+/)[0];
 if(action==='play' && (v.condicaoIniciar!==true || v.roboOcupado!==false || v.manual!==false || dash.running!=='Program running: false' || !['STOPPED','PAUSED'].includes(state))) return 'Condição de início não atendida ou programa já em execução';
 if(action==='pause' && (state!=='PLAYING' || dash.running!=='Program running: true')) return 'Programa não está executando';
 if(action==='stop' && !['PLAYING','PAUSED'].includes(state)) return 'Programa não está executando ou pausado';
 return null;
}
export async function executeProgramCommand({action,authorized,readPLC,readDashboard,sendCommand}) {
 if(!Object.hasOwn(commands,action))return {ok:false,status:400,error:'Comando não permitido'};
 if(!authorized)return {ok:false,status:403,error:'Controle físico não comissionado pelo responsável da bancada'};
 // Nenhum comando enviado antes de uma leitura nova e da avaliação do estado.
 let plc,dash;
 try { plc=await readPLC(); dash=await readDashboard(); }
 catch {return {ok:false,status:503,error:'Falha na consulta de pré-condições; nenhum comando enviado'};}
 const blocked=commandBlock(action,authorized,plc,dash);
 if(blocked)return {ok:false,status:409,error:blocked};
 let response;
 try {response=await sendCommand(action);} catch {return {ok:false,status:502,error:'Resposta do UR desconhecida; confira o pendant, não repita automaticamente'};}
 if(response!==commands[action])return {ok:false,status:502,error:'UR não confirmou o comando; confira o pendant, não repita automaticamente',response};
 return {ok:true,status:200,response, message:'Comando aceito pelo UR; estado final deve ser confirmado no painel.'};
}
