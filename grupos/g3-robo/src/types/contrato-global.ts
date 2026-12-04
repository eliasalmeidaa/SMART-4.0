/**
 * SUBCONJUNTO DE TELEMETRIA CONSUMIDO PELO GRUPO 3
 *
 * Sincronizar com o contrato compartilhado mantido pelo Grupo 1 antes da integração.
 */
export type MachineMode = 'MANUAL' | 'AUTO' | 'SEMI_AUTO';
export type MachineState = 'RUNNING' | 'STOPPED' | 'EMERGENCY' | 'ALARM';
/** HOLDING is feedback from the gripper, never a motion command. */
export type GripperState = 'OPEN' | 'CLOSED' | 'HOLDING';
export type GripperCommandState = 'OPEN' | 'CLOSED';

export interface TelemetryData {
  timestamp: string;
  machineMode: MachineMode;
  machineState: MachineState;
  robot: {
    joints: [number, number, number, number, number, number];
    tcpPosition: { x: number; y: number; z: number; rx: number; ry: number; rz: number };
    gripperState: GripperState;
  };
}

/** Métricas exigidas pela tela, mantidas fora do contrato oficial até aprovação do App Shell. */
export interface JointMetrics {
  torqueNm: number | null;
  temperatureC: number | null;
  consumptionW: number | null;
}

/** Campos locais do Grupo 3 aguardando aprovação no contrato compartilhado do App Shell. */
export interface RobotRuntimeMetrics {
  robotSpeedMmS: number | null;
  gripperPayloadKg: number | null;
}

/** Optional controller feedback mapped from the Schunk EGH URCap signals. */
export interface GripperHealth {
  connected: boolean | null;
  referenced: boolean | null;
  inPosition: boolean | null;
  blocked: boolean | null;
  position: number | null;
  statusCode: number | null;
  errorCode: number | null;
  errorMessage: string | null;
}

export interface RobotTelemetryView extends TelemetryData, RobotRuntimeMetrics {
  robotMetrics: [JointMetrics, JointMetrics, JointMetrics, JointMetrics, JointMetrics, JointMetrics];
  programName: string;
  cycleProgress: number;
  robotOperation: 'IDLE' | 'MOVING' | 'PAUSED' | 'EMERGENCY_STOP';
  connection: 'CONNECTED' | 'CONNECTING' | 'DISCONNECTED' | 'SAFE_STATE';
  safetyInterlockActive: boolean;
  gripperHealth: GripperHealth;
}

export interface RobotCommand {
  type: 'START' | 'PAUSE' | 'STOP' | 'RESET' | 'JOG' | 'GRIPPER' | 'ROUTINE';
  axis?: number;
  direction?: 1 | -1;
  value?: number;
  state?: GripperCommandState;
  routine?: string;
}
