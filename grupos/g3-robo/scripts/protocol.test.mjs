import assert from 'node:assert/strict';
import test from 'node:test';
import { serializeRobotCommand } from '../src/protocol/commands.js';
import { ROBOT_PROGRAMS } from '../src/protocol/robot-programs.js';

test('expõe as 23 rotinas documentadas do programa Smart40', () => {
  assert.equal(ROBOT_PROGRAMS.length, 23);
  assert.deepEqual(ROBOT_PROGRAMS.map(({ register }) => register), Array.from({ length: 23 }, (_, i) => i + 1));
});

test('serializa a rotina no registrador inteiro que o controlador lê', () => {
  assert.equal(serializeRobotCommand({ type: 'ROUTINE', routine: 'FOTO_LAMINA' }, 'agora').registradorPrograma, 7);
});

test('mantém comandos reconhecidos pelo mock compartilhado no campo acao', () => {
  assert.equal(serializeRobotCommand({ type: 'START' }, 'agora').acao, 'START');
  assert.equal(serializeRobotCommand({ type: 'RESET' }, 'agora').acao, 'RESET');
});

test('valida limites e payload de JOG', () => {
  assert.equal(serializeRobotCommand({ type: 'JOG', axis: 6, direction: -1, value: 2 }, 'agora').acao, 'JOG');
  assert.throws(() => serializeRobotCommand({ type: 'JOG', axis: 7, direction: 1, value: 2 }), /Eixo JOG/);
});

test('não permite enviar HOLDING como comando da garra', () => {
  assert.throws(() => serializeRobotCommand({ type: 'GRIPPER', state: 'HOLDING' }), /somente telemetria/);
  assert.equal(serializeRobotCommand({ type: 'GRIPPER', state: 'CLOSED' }, 'agora').acao, 'GRIPPER');
});
