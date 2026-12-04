import type { RobotCommand } from '@/types/contrato-global';

export function serializeRobotCommand(command: RobotCommand, timestamp?: string): RobotCommand & {
  acao: string;
  origem: string;
  timestamp: string;
  registradorPrograma?: number;
};
