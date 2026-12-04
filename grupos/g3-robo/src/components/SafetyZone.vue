<script setup lang="ts">
import type { RobotTelemetryView } from '@/types/contrato-global';

defineProps<{
  telemetry: RobotTelemetryView;
  commandLocked: boolean;
  simulationMode?: boolean;
}>();

defineEmits<{
  reset: [];
  simulateEmergency: [];
}>();
</script>

<template>
  <section class="robo-ur-card safety" :class="{ 'safety--emergency': telemetry.robotOperation === 'EMERGENCY_STOP' }" aria-label="Safety Zone">
    <header class="robo-ur-card__header">
      <div>
        <span class="robo-ur-kicker">LAYOUT 3</span>
        <h2>Safety Zone</h2>
      </div>
      <span class="safety__lock">{{ commandLocked ? 'COMANDOS BLOQUEADOS' : 'CONTROLE LIBERADO' }}</span>
    </header>

    <div class="safety__state">
      <div class="safety__lamp" :class="`safety__lamp--${telemetry.robotOperation.toLowerCase()}`" />
      <div>
        <span>ESTADO OPERACIONAL</span>
        <strong>{{ telemetry.robotOperation.replace('_', ' ') }}</strong>
      </div>
    </div>

    <div v-if="telemetry.robotOperation === 'EMERGENCY_STOP' || telemetry.machineState === 'ALARM'" class="safety__alert" role="alert">
      <strong>{{ telemetry.robotOperation === 'EMERGENCY_STOP' ? '⛔ PARADA DE EMERGÊNCIA ATIVADA' : '⚠️ ALARME DO CONTROLADOR' }}</strong>
      <p>Os comandos de movimento estão bloqueados. Corrija a condição no controlador e solicite RESET para validar o estado seguro.</p>
      <button class="robo-ur-button robo-ur-button--reset" @click="$emit('reset')">↻ RESET SEGURO</button>
    </div>

    <div v-else class="safety__grid">
      <div><span>MODE</span><strong>{{ telemetry.machineMode }}</strong></div>
      <div><span>CONEXÃO</span><strong>{{ telemetry.connection }}</strong></div>
      <div><span>ATUALIZAÇÃO</span><strong>{{ new Date(telemetry.timestamp).toLocaleTimeString('pt-BR') }}</strong></div>
      <div><span>SAFE STATE</span><strong>{{ commandLocked ? 'ATIVO' : 'NORMAL' }}</strong></div>
      <div><span>INTERTRAVAMENTO DA CÉLULA</span><strong>{{ telemetry.safetyInterlockActive ? 'ATIVO · MOVIMENTO BLOQUEADO' : 'SEM BLOQUEIO REPORTADO' }}</strong></div>
    </div>

    <div class="safety__footer">
      <span>Intertravamento front-end</span>
      <span class="safety__indicator"><i /> E-STOP MONITORADO</span>
    </div>
    <button v-if="simulationMode" class="safety__simulate" @click="$emit('simulateEmergency')">SIMULAR EVENTO GLOBAL DE EMERGÊNCIA</button>
  </section>
</template>
