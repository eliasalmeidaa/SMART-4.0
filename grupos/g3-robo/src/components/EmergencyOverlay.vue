<script setup lang="ts">
defineProps<{ message: string; resetPending: boolean; canReset: boolean }>();
const emit = defineEmits<{ reset: [] }>();
</script>

<template>
  <div class="emergency-overlay" role="alertdialog" aria-modal="true" aria-labelledby="emergency-title" aria-describedby="emergency-description">
    <section class="emergency-overlay__panel">
      <div class="emergency-overlay__symbol" aria-hidden="true">!</div>
      <span class="emergency-overlay__eyebrow">INTERTRAVAMENTO DE SEGURANÇA</span>
      <h2 id="emergency-title">PARADA DE EMERGÊNCIA ATIVADA</h2>
      <p id="emergency-description">{{ message }}</p>
      <p class="emergency-overlay__instruction">Movimentos bloqueados. Libere e confirme a condição física de emergência antes de solicitar o RESET.</p>
      <button class="robo-ur-button robo-ur-button--reset" :disabled="!canReset" @click="emit('reset')">
        {{ resetPending ? 'RESET ENVIADO · AGUARDANDO CONTROLADOR' : canReset ? 'CONDIÇÃO FÍSICA LIBERADA · SOLICITAR RESET' : 'AGUARDANDO CONEXÃO SEGURA' }}
      </button>
      <small>O controle visual não substitui o circuito físico de emergência.</small>
    </section>
  </div>
</template>
