import { ROBOT_PROGRAMS } from './robot-programs.js';

const SIMPLE_COMMANDS = new Set(['START', 'PAUSE', 'STOP', 'RESET']);

export function serializeRobotCommand(command, timestamp = new Date().toISOString()) {
  if (!command || typeof command !== 'object') throw new TypeError('Comando inválido.');

  const payload = {
    ...command,
    acao: command.type,
    origem: '@smart40/robo-ur',
    timestamp
  };

  if (SIMPLE_COMMANDS.has(command.type)) return payload;

  if (command.type === 'JOG') {
    if (!Number.isInteger(command.axis) || command.axis < 1 || command.axis > 6) throw new RangeError('Eixo JOG inválido.');
    if (command.direction !== 1 && command.direction !== -1) throw new RangeError('Direção JOG inválida.');
    if (typeof command.value !== 'number' || !Number.isFinite(command.value) || command.value <= 0 || command.value > 10) throw new RangeError('Passo JOG deve ser maior que 0 e no máximo 10 graus.');
    return payload;
  }

  if (command.type === 'ROUTINE') {
    const program = ROBOT_PROGRAMS.find(({ id }) => id === command.routine);
    if (!program) throw new RangeError('Rotina não existe no programa do controlador.');
    return { ...payload, registradorPrograma: program.register };
  }

  if (command.type === 'GRIPPER') {
    if (command.state !== 'OPEN' && command.state !== 'CLOSED') throw new RangeError('Comando da garra deve ser OPEN ou CLOSED; HOLDING é somente telemetria.');
    return payload;
  }

  throw new RangeError(`Comando de robô não suportado: ${String(command.type)}`);
}
