<script setup lang="ts">
import { computed, ref } from 'vue';
import RobotArm from '@/components/RobotArm.vue';
import { ROBOT_PROGRAMS } from '@/protocol/robot-programs.js';
import type { RobotCommand, RobotTelemetryView } from '@/types/contrato-global';

const props = defineProps<{
  telemetry: RobotTelemetryView;
  disabled: boolean;
}>();

const emit = defineEmits<{
  command: [command: RobotCommand];
}>();

const routineOptions = ROBOT_PROGRAMS;

const selectedRoutine = defineModel<string>('routine', { default: ROBOT_PROGRAMS[0].id });
const selectedAxis = ref(1);
const cycleLabel = computed(() => `${Math.round(props.telemetry.cycleProgress)}%`);
const jogDisabled = computed(() => props.disabled || props.telemetry.machineMode !== 'MANUAL' || props.telemetry.robotOperation !== 'IDLE');
const gripperDisabled = computed(() => props.disabled || props.telemetry.robotOperation !== 'IDLE' || props.telemetry.gripperHealth.connected === false || props.telemetry.gripperHealth.referenced === false);
const routineDisabled = computed(() => props.disabled || props.telemetry.robotOperation === 'MOVING');
const startDisabled = computed(() => props.disabled || props.telemetry.robotOperation === 'MOVING' || props.telemetry.programName === 'IDLE');

function jog(axis: number, direction: 1 | -1) {
  if (jogDisabled.value) return;
  emit('command', { type: 'JOG', axis, direction, value: 2 });
}

function chooseRoutine() {
  emit('command', { type: 'ROUTINE', routine: selectedRoutine.value });
}

function toggleGripper() {
  const state = props.telemetry.robot.gripperState === 'OPEN' ? 'CLOSED' : 'OPEN';
  emit('command', { type: 'GRIPPER', state });
}
</script>

<template>
  <section class="robo-ur-card pendant" aria-label="Teach Pendant Virtual">
    <header class="robo-ur-card__header">
      <div>
        <span class="robo-ur-kicker">LAYOUT 1</span>
        <h2>Teach Pendant Virtual</h2>
      </div>
      <span class="robo-ur-badge" :class="`robo-ur-badge--${telemetry.robotOperation.toLowerCase()}`">
        {{ telemetry.robotOperation.replace('_', ' ') }}
      </span>
    </header>

    <div class="pendant__display">
      <div class="pendant__display-top">
        <span>PROGRAMA</span>
        <strong>{{ telemetry.programName }}</strong>
      </div>
      <div class="pendant__coordinates">
        <span>X {{ telemetry.robot.tcpPosition.x.toFixed(1) }}</span>
        <span>Y {{ telemetry.robot.tcpPosition.y.toFixed(1) }}</span>
        <span>Z {{ telemetry.robot.tcpPosition.z.toFixed(1) }}</span>
      </div>
      <div class="pendant__speed">VELOCIDADE TCP <strong>{{ telemetry.robotSpeedMmS === null ? '—' : `${telemetry.robotSpeedMmS.toFixed(0)} mm/s` }}</strong></div>
      <RobotArm :telemetry="telemetry" :selected-axis="selectedAxis" @select-axis="selectedAxis = $event" />
    </div>

    <div class="pendant__jog-grid">
      <div v-for="axis in 6" :key="axis" class="pendant__axis" :class="{ 'is-selected': selectedAxis === axis }" @click="selectedAxis = axis">
        <div class="pendant__axis-label">J{{ axis }}<small v-if="selectedAxis === axis">· SELECIONADO</small></div>
        <button class="robo-ur-jog" :disabled="jogDisabled" @click="jog(axis, -1)">−</button>
        <strong>{{ telemetry.robot.joints[axis - 1].toFixed(1) }}°</strong>
        <button class="robo-ur-jog" :disabled="jogDisabled" @click="jog(axis, 1)">+</button>
      </div>
    </div>
    <p v-if="telemetry.machineMode !== 'MANUAL'" class="pendant__mode-hint">JOG bloqueado: selecione o modo MANUAL no painel da IHM (Grupo 2).</p>

    <div class="pendant__routine">
      <div class="robo-ur-field-label">ROTINA PICK &amp; PLACE</div>
      <div class="pendant__routine-row">
        <select v-model="selectedRoutine" :disabled="routineDisabled">
          <option v-for="routine in routineOptions" :key="routine.id" :value="routine.id">
            {{ routine.label }}
          </option>
        </select>
        <button class="robo-ur-button robo-ur-button--blue" :disabled="routineDisabled" @click="chooseRoutine">
          CARREGAR
        </button>
      </div>
      <div class="robo-ur-progress" aria-label="Progresso do ciclo">
        <span :style="{ width: `${telemetry.cycleProgress}%` }" />
      </div>
      <div class="pendant__progress-meta">
        <span>CICLO</span><strong>{{ cycleLabel }}</strong>
      </div>
      <p v-if="telemetry.programName === 'IDLE'" class="pendant__mode-hint">Carregue uma rotina antes de iniciar o ciclo.</p>
    </div>

    <div class="pendant__actions">
      <button class="robo-ur-button robo-ur-button--green" :disabled="startDisabled" @click="emit('command', { type: 'START' })">
        ▶ INICIAR
      </button>
      <button class="robo-ur-button robo-ur-button--amber" :disabled="disabled || telemetry.robotOperation !== 'MOVING'" @click="emit('command', { type: 'PAUSE' })">
        ❚❚ PAUSAR
      </button>
      <button class="robo-ur-button robo-ur-button--red" :disabled="disabled || telemetry.robotOperation === 'IDLE'" @click="emit('command', { type: 'STOP' })">
        ■ STOP
      </button>
    </div>
    <div class="pendant__actions pendant__actions--gripper">
      <button class="robo-ur-button robo-ur-button--blue" :disabled="gripperDisabled" @click="toggleGripper">
        {{ telemetry.robot.gripperState === 'OPEN' ? 'FECHAR GARRA' : 'ABRIR GARRA' }}
      </button>
    </div>
  </section>
</template>
