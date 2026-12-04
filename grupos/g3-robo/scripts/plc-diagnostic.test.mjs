import test from 'node:test';
import assert from 'node:assert/strict';
import {primaryNames,ihmNames,validateRead} from '../plc-diagnostic.mjs';
import {readFileSync} from 'node:fs';
const map=JSON.parse(readFileSync(new URL('../montagem-mapa.json',import.meta.url)));
test('grupos existem no mapa original',()=>{for(const n of [...primaryNames,...ihmNames])assert.ok(map.allVariables.some(x=>x.name===n&&x.addr));});
test('preserva booleanos false reais',()=>{assert.deepEqual(validateRead(['segurancaOK'],{segurancaOK:false},false),{segurancaOK:false});});
test('não transforma erro ou dado ausente em false',()=>{assert.throws(()=>validateRead(['segurancaOK'],{},false));assert.throws(()=>validateRead(['segurancaOK'],{segurancaOK:true},true));});
