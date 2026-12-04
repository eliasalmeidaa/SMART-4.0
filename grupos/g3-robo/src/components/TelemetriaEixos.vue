<script setup lang="ts">
import type { RobotTelemetryView } from '@/types/contrato-global';

defineProps<{
  telemetry: RobotTelemetryView;
}>();

const jointNames = ['J1', 'J2', 'J3', 'J4', 'J5', 'J6'];

function anglePercent(angle: number) {
  return Math.min(100, Math.max(0, ((angle + 180) / 360) * 100));
}
</script>

<template>
  <section class="robo-ur-card telemetry" aria-label="Telemetria dos eixos">
    <header class="robo-ur-card__header">
      <div>
        <span class="robo-ur-kicker">LAYOUT 2</span>
        <h2>Telemetria dos Eixos</h2>
      </div>
      <span class="robo-ur-live"><i /> TELEMETRIA AO VIVO</span>
    </header>

    <div class="telemetry__axes">
      <article v-for="(name, index) in jointNames" :key="name" class="axis-card">
        <div class="axis-card__top">
          <strong>{{ name }}</strong>
          <span>{{ telemetry.robot.joints[index].toFixed(1) }}°</span>
        </div>
        <div class="axis-card__bar">
          <span :style="{ width: `${anglePercent(telemetry.robot.joints[index])}%` }" />
        </div>
        <div class="axis-card__metrics">
          <div><small>TORQUE</small><strong>{{ telemetry.robotMetrics[index].torqueNm === null ? '—' : `${telemetry.robotMetrics[index].torqueNm.toFixed(1)} Nm` }}</strong></div>
          <div><small>TEMP.</small><strong>{{ telemetry.robotMetrics[index].temperatureC === null ? '—' : `${telemetry.robotMetrics[index].temperatureC.toFixed(1)} °C` }}</strong></div>
          <div><small>CONSUMO</small><strong>{{ telemetry.robotMetrics[index].consumptionW === null ? '—' : `${telemetry.robotMetrics[index].consumptionW.toFixed(0)} W` }}</strong></div>
        </div>
      </article>
    </div>

    <div class="telemetry__bottom">
      <div class="tcp-panel">
        <div class="robo-ur-section-label">TCP · PONTO CENTRAL DA FERRAMENTA</div>
        <div class="tcp-grid">
          <div><small>X</small><strong>{{ telemetry.robot.tcpPosition.x.toFixed(1) }}</strong><span>mm</span></div>
          <div><small>Y</small><strong>{{ telemetry.robot.tcpPosition.y.toFixed(1) }}</strong><span>mm</span></div>
          <div><small>Z</small><strong>{{ telemetry.robot.tcpPosition.z.toFixed(1) }}</strong><span>mm</span></div>
          <div><small>Rx</small><strong>{{ telemetry.robot.tcpPosition.rx.toFixed(1) }}</strong><span>°</span></div>
          <div><small>Ry</small><strong>{{ telemetry.robot.tcpPosition.ry.toFixed(1) }}</strong><span>°</span></div>
          <div><small>Rz</small><strong>{{ telemetry.robot.tcpPosition.rz.toFixed(1) }}</strong><span>°</span></div>
        </div>
      </div>

      <div class="gripper-panel">
        <div class="robo-ur-section-label">GARRA ELÉTRICA SCHUNK EGH</div>
        <div class="gripper" :class="`gripper--${telemetry.robot.gripperState.toLowerCase()}`">
          <div class="gripper__icon">{{ telemetry.robot.gripperState === 'OPEN' ? '⌁' : telemetry.robot.gripperState === 'HOLDING' ? '▣' : '⊣⊢' }}</div>
          <strong>{{ telemetry.robot.gripperState }}</strong>
          <small>{{ telemetry.gripperPayloadKg === null ? 'PAYLOAD NÃO INFORMADO' : `PAYLOAD · ${telemetry.gripperPayloadKg.toFixed(2)} kg` }}</small>
          <small>CONEXÃO · {{ telemetry.gripperHealth.connected === null ? 'SEM SINAL' : telemetry.gripperHealth.connected ? 'OK' : 'FALHA' }}</small>
          <small>REFERÊNCIA · {{ telemetry.gripperHealth.referenced === null ? 'SEM SINAL' : telemetry.gripperHealth.referenced ? 'OK' : 'PENDENTE' }}</small>
          <small>POSIÇÃO · {{ telemetry.gripperHealth.position === null ? '—' : telemetry.gripperHealth.position.toFixed(1) }}</small>
          <small>EM POSIÇÃO · {{ telemetry.gripperHealth.inPosition === null ? 'SEM SINAL' : telemetry.gripperHealth.inPosition ? 'SIM' : 'NÃO' }}</small>
          <small>BLOQUEIO · {{ telemetry.gripperHealth.blocked === null ? 'SEM SINAL' : telemetry.gripperHealth.blocked ? 'SIM' : 'NÃO' }}</small>
          <small>STATUS EGH · {{ telemetry.gripperHealth.statusCode === null ? '—' : telemetry.gripperHealth.statusCode }}</small>
          <small v-if="telemetry.gripperHealth.errorCode !== null">CÓDIGO DE FALHA · {{ telemetry.gripperHealth.errorCode }}</small>
          <small v-if="telemetry.gripperHealth.errorMessage">FALHA · {{ telemetry.gripperHealth.errorMessage }}</small>
        </div>
      </div>
    </div>
    <div class="telemetry__speed">VELOCIDADE TCP <strong>{{ telemetry.robotSpeedMmS === null ? '—' : `${telemetry.robotSpeedMmS.toFixed(1)} mm/s` }}</strong></div>
  </section>
</template>
