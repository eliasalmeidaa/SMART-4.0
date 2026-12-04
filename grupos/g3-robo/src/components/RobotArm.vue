<script setup lang="ts">
import { computed } from 'vue';
import type { RobotTelemetryView } from '@/types/contrato-global';

const props = defineProps<{
  telemetry: RobotTelemetryView;
  selectedAxis: number;
}>();

const emit = defineEmits<{
  selectAxis: [axis: number];
}>();

type Point = { x: number; y: number };

function pointFrom(origin: Point, length: number, angle: number): Point {
  const radians = angle * Math.PI / 180;
  return {
    x: origin.x + Math.cos(radians) * length,
    y: origin.y + Math.sin(radians) * length
  };
}

const joints = computed(() => props.telemetry.robot.joints);
const arm = computed(() => {
  const [base, shoulder, elbow, wrist1, wrist2, wrist3] = joints.value;
  const shoulderPoint = { x: 210 + Math.sin(base * Math.PI / 180) * 34, y: 192 };
  const upperAngle = -40 + (shoulder + 90) * 0.5;
  const elbowPoint = pointFrom(shoulderPoint, 82, upperAngle);
  const forearmAngle = upperAngle - 15 + (elbow - 90) * 0.55;
  const wristPoint = pointFrom(elbowPoint, 76, forearmAngle);
  const toolAngle = forearmAngle + (wrist1 + 90) * 0.34 + (wrist2 + 90) * 0.18;
  const toolPoint = pointFrom(wristPoint, 35, toolAngle);
  const gripperPoint = pointFrom(toolPoint, 19, toolAngle);
  const fingerAngle = toolAngle + wrist3 * 0.35;
  return { shoulderPoint, elbowPoint, wristPoint, toolPoint, gripperPoint, toolAngle, fingerAngle };
});

const operationLabel = computed(() => props.telemetry.robotOperation.replaceAll('_', ' '));
const emergency = computed(() => props.telemetry.robotOperation === 'EMERGENCY_STOP');
const fingerGap = computed(() => props.telemetry.robot.gripperState === 'OPEN' ? 7 : 2);
</script>

<template>
  <section class="robot-visual" :class="{ 'robot-visual--emergency': emergency }" aria-label="Visualização interativa do braço robótico">
    <div class="robot-visual__topline">
      <div>
        <span class="robot-visual__eyebrow">VISTA CINEMÁTICA · 6 EIXOS</span>
        <strong>BRAÇO UNIVERSAL ROBOTS</strong>
      </div>
      <span class="robot-visual__state"><i />{{ operationLabel }}</span>
    </div>

    <svg class="robot-visual__svg" viewBox="0 0 520 310" role="group" aria-label="Braço do robô. Selecione uma junta para destacar seus controles.">
      <defs>
        <linearGradient id="armLink" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stop-color="#dffaff" />
          <stop offset=".48" stop-color="#56c9e8" />
          <stop offset="1" stop-color="#1687b7" />
        </linearGradient>
        <linearGradient id="armBase" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stop-color="#415967" />
          <stop offset="1" stop-color="#172731" />
        </linearGradient>
        <filter id="armGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      <g class="robot-visual__grid" aria-hidden="true">
        <path d="M35 245H485 M65 265H455 M100 285H420 M80 230L150 285 M160 230L205 285 M240 230L260 285 M320 230L315 285 M400 230L370 285" />
        <path class="robot-visual__axis" d="M52 244H112 M52 244V194" />
        <text x="117" y="248">X</text><text x="48" y="188">Z</text>
      </g>

      <ellipse class="robot-visual__shadow" cx="210" cy="249" rx="68" ry="12" />
      <path class="robot-visual__base" d="M169 238h82l-9 17h-64z" />
      <path class="robot-visual__pedestal" d="M184 234v-27q0-10 10-14h32q10 4 10 14v27z" />
      <ellipse class="robot-visual__base-ring" cx="210" cy="207" rx="27" ry="8" />

      <g class="robot-visual__links">
        <path class="robot-visual__link-outline" :d="`M${arm.shoulderPoint.x} ${arm.shoulderPoint.y} L${arm.elbowPoint.x} ${arm.elbowPoint.y}`" />
        <path class="robot-visual__link" :d="`M${arm.shoulderPoint.x} ${arm.shoulderPoint.y} L${arm.elbowPoint.x} ${arm.elbowPoint.y}`" />
        <path class="robot-visual__link-highlight" :d="`M${arm.shoulderPoint.x} ${arm.shoulderPoint.y} L${arm.elbowPoint.x} ${arm.elbowPoint.y}`" />
        <path class="robot-visual__link-outline" :d="`M${arm.elbowPoint.x} ${arm.elbowPoint.y} L${arm.wristPoint.x} ${arm.wristPoint.y}`" />
        <path class="robot-visual__link" :d="`M${arm.elbowPoint.x} ${arm.elbowPoint.y} L${arm.wristPoint.x} ${arm.wristPoint.y}`" />
        <path class="robot-visual__link-highlight" :d="`M${arm.elbowPoint.x} ${arm.elbowPoint.y} L${arm.wristPoint.x} ${arm.wristPoint.y}`" />
        <path class="robot-visual__wrist-link" :d="`M${arm.wristPoint.x} ${arm.wristPoint.y} L${arm.toolPoint.x} ${arm.toolPoint.y}`" />
        <path class="robot-visual__wrist-link" :d="`M${arm.toolPoint.x} ${arm.toolPoint.y} L${arm.gripperPoint.x} ${arm.gripperPoint.y}`" />
      </g>

      <g class="robot-visual__joint" :class="{ 'is-selected': selectedAxis === 1 }" role="button" tabindex="0" aria-label="Selecionar eixo J1" @click="emit('selectAxis', 1)" @keydown.enter="emit('selectAxis', 1)">
        <circle class="robot-visual__joint-hit" cx="210" cy="207" r="25" />
        <circle class="robot-visual__joint-ring" cx="210" cy="207" r="12" />
        <circle class="robot-visual__joint-core" cx="210" cy="207" r="5" />
        <text x="177" y="224">J1</text>
      </g>
      <g class="robot-visual__joint" :class="{ 'is-selected': selectedAxis === 2 }" role="button" tabindex="0" aria-label="Selecionar eixo J2" :transform="`translate(${arm.shoulderPoint.x} ${arm.shoulderPoint.y})`" @click="emit('selectAxis', 2)" @keydown.enter="emit('selectAxis', 2)">
        <circle class="robot-visual__joint-hit" r="25" /><circle class="robot-visual__joint-ring" r="15" /><circle class="robot-visual__joint-core" r="6" /><text x="-7" y="-23">J2</text>
      </g>
      <g class="robot-visual__joint" :class="{ 'is-selected': selectedAxis === 3 }" role="button" tabindex="0" aria-label="Selecionar eixo J3" :transform="`translate(${arm.elbowPoint.x} ${arm.elbowPoint.y})`" @click="emit('selectAxis', 3)" @keydown.enter="emit('selectAxis', 3)">
        <circle class="robot-visual__joint-hit" r="24" /><circle class="robot-visual__joint-ring" r="14" /><circle class="robot-visual__joint-core" r="5" /><text x="-7" y="-22">J3</text>
      </g>
      <g class="robot-visual__joint" :class="{ 'is-selected': selectedAxis === 4 }" role="button" tabindex="0" aria-label="Selecionar eixo J4" :transform="`translate(${arm.wristPoint.x} ${arm.wristPoint.y})`" @click="emit('selectAxis', 4)" @keydown.enter="emit('selectAxis', 4)">
        <circle class="robot-visual__joint-hit" r="21" /><circle class="robot-visual__joint-ring" r="12" /><circle class="robot-visual__joint-core" r="4.5" /><text x="-7" y="-20">J4</text>
      </g>
      <g class="robot-visual__joint" :class="{ 'is-selected': selectedAxis === 5 }" role="button" tabindex="0" aria-label="Selecionar eixo J5" :transform="`translate(${arm.toolPoint.x} ${arm.toolPoint.y})`" @click="emit('selectAxis', 5)" @keydown.enter="emit('selectAxis', 5)">
        <circle class="robot-visual__joint-hit" r="19" /><circle class="robot-visual__joint-ring" r="10" /><circle class="robot-visual__joint-core" r="4" /><text x="-6" y="-18">J5</text>
      </g>
      <g class="robot-visual__joint" :class="{ 'is-selected': selectedAxis === 6 }" role="button" tabindex="0" aria-label="Selecionar eixo J6" :transform="`translate(${arm.gripperPoint.x} ${arm.gripperPoint.y})`" @click="emit('selectAxis', 6)" @keydown.enter="emit('selectAxis', 6)">
        <circle class="robot-visual__joint-hit" r="18" /><circle class="robot-visual__joint-ring" r="8" /><circle class="robot-visual__joint-core" r="3.5" /><text x="-6" y="-16">J6</text>
      </g>

      <g class="robot-visual__tool" :transform="`translate(${arm.gripperPoint.x} ${arm.gripperPoint.y}) rotate(${arm.fingerAngle})`">
        <path d="M-3 0h19v-5h20v10H16v-5" />
        <path class="robot-visual__finger" :class="{ 'is-closed': telemetry.robot.gripperState !== 'OPEN' }" :d="`M35 ${-fingerGap}h17 M35 ${fingerGap}h17`" />
        <rect v-if="telemetry.robot.gripperState === 'HOLDING'" class="robot-visual__piece" x="47" y="-4" width="6" height="8" rx="2" />
        <circle class="robot-visual__tool-light" cx="8" cy="0" r="3" />
      </g>
    </svg>

    <div class="robot-visual__hint"><span>CLIQUE EM UMA JUNTA</span><span>J{{ selectedAxis }} SELECIONADO · {{ joints[selectedAxis - 1].toFixed(1) }}°</span></div>
  </section>
</template>
