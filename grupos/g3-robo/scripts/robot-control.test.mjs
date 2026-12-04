import test from 'node:test';
import assert from 'node:assert/strict';
import {executeProgramCommand,expectedProgram} from '../robot-control.mjs';
const ready=()=>({connected:true,timestamp:new Date().toISOString(),values:{segurancaOK:true,emergencia:false,emergenciaAtivada:false,condicaoIniciar:true,roboOcupado:false,manual:false}});
const stopped=()=>({remote:'true',safetystatus:'Safetystatus: NORMAL',robotmode:'Robotmode: RUNNING',loadedProgram:'Loaded program: '+expectedProgram,programState:'STOPPED',running:'Program running: false'});
const playing=()=>({...stopped(),programState:'PLAYING programa.urp',running:'Program running: true'});
async function run(action,options={}){const sent=[]; const result=await executeProgramCommand({action,authorized:true,readPLC:async()=>ready(),readDashboard:async()=>action==='play'?stopped():playing(),sendCommand:async a=>{sent.push(a);return {play:'Starting program',pause:'Pausing program',stop:'Stopped'}[a]},...options});return {result,sent};}
for(const action of ['play','pause','stop'])test('Dashboard simulado aceita '+action,async()=>{const {result,sent}=await run(action);assert.equal(result.ok,true);assert.deepEqual(sent,[action]);});
test('sem comissionamento nenhum comando',async()=>{const {result,sent}=await run('play',{authorized:false});assert.equal(result.status,403);assert.deepEqual(sent,[]);});
test('segurancaOK false bloqueia',async()=>{const p=ready();p.values.segurancaOK=false;const {result,sent}=await run('play',{readPLC:async()=>p});assert.equal(result.status,409);assert.deepEqual(sent,[]);});
test('condicaoIniciar false bloqueia partida',async()=>{const p=ready();p.values.condicaoIniciar=false;const {result,sent}=await run('play',{readPLC:async()=>p});assert.equal(result.status,409);assert.deepEqual(sent,[]);});
test('cache não autoriza',async()=>{const {result,sent}=await run('play',{readPLC:async()=>({...ready(),cached:true})});assert.equal(result.ok,false);assert.deepEqual(sent,[]);});
test('dados antigos não autorizam',async()=>{const {result,sent}=await run('play',{readPLC:async()=>({...ready(),timestamp:'2020-01-01T00:00:00Z'})});assert.equal(result.ok,false);assert.deepEqual(sent,[]);});
test('falha de CLP não autoriza',async()=>{const {result,sent}=await run('play',{readPLC:async()=>({connected:false})});assert.equal(result.ok,false);assert.deepEqual(sent,[]);});
test('modo local não autoriza',async()=>{const {result,sent}=await run('play',{readDashboard:async()=>({...stopped(),remote:'false'})});assert.equal(result.ok,false);assert.deepEqual(sent,[]);});
test('programa divergente não autoriza',async()=>{const {result,sent}=await run('play',{readDashboard:async()=>({...stopped(),loadedProgram:'outro'})});assert.equal(result.ok,false);assert.deepEqual(sent,[]);});
test('comandos externos à lista são rejeitados',async()=>{const {result,sent}=await run('outro');assert.equal(result.status,400);assert.deepEqual(sent,[]);});
test('resposta não confirmada não é sucesso',async()=>{const {result}=await run('play',{sendCommand:async()=> 'Sem resposta'});assert.equal(result.status,502);});
