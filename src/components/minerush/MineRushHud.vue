<template>
  <header class="hud-bar row items-center justify-between q-px-md q-py-xs">
    <div class="row items-center q-gutter-sm q-gutter-md-md">
      <div class="hud-pill">
        <span class="hud-label">MUNDO</span>
        <span class="hud-value">{{ hud.world }}-{{ hud.levelNumber }}</span>
      </div>

      <div class="hud-pill gt-xs">
        <span class="hud-label">FASE</span>
        <span class="hud-value">{{ hud.levelTitle }}</span>
      </div>

      <div class="hud-pill">
        <span class="hud-label">VIDAS</span>
        <span class="hud-value text-amber-4">♥ {{ hud.lives }}</span>
      </div>

      <div class="hud-pill">
        <span class="hud-label">CRISTAIS</span>
        <span class="hud-value text-cyan-3">◆ {{ hud.coins }}</span>
      </div>

      <div class="hud-pill">
        <span class="hud-label">PONTOS</span>
        <span class="hud-value text-amber-3">{{ hud.score }}</span>
      </div>

      <div class="hud-pill gt-sm">
        <span class="hud-label">RECORDE</span>
        <span class="hud-value">{{ hud.bestScore }}</span>
      </div>

      <div class="hud-pill">
        <span class="hud-label">TEMPO</span>
        <span class="hud-value" :class="{ 'text-red-4': hud.timeLeft <= 20 }">
          {{ hud.timeLeft }}s
        </span>
      </div>

      <q-badge
        v-if="hud.powerUp === 'shield'"
        color="amber-6"
        text-color="black"
        label="ESCUDO ATIVO"
      />

      <q-badge v-if="hud.checkpointReached" color="teal-6" text-color="white" label="CHECKPOINT" />
    </div>

    <div class="row items-center q-gutter-xs">
      <q-btn
        flat
        round
        dense
        color="amber-4"
        :icon="hud.isMuted ? 'volume_off' : 'volume_up'"
        @click="$emit('toggle-mute')"
      >
        <q-tooltip>{{ hud.isMuted ? 'Ativar som' : 'Silenciar' }}</q-tooltip>
      </q-btn>

      <q-btn flat round dense color="amber-4" icon="replay" @click="$emit('restart-level')">
        <q-tooltip>Reiniciar fase</q-tooltip>
      </q-btn>

      <q-btn
        flat
        round
        dense
        color="amber-4"
        :icon="hud.phase === 'paused' ? 'play_arrow' : 'pause'"
        @click="$emit('toggle-pause')"
      >
        <q-tooltip>{{ hud.phase === 'paused' ? 'Continuar' : 'Pausar' }}</q-tooltip>
      </q-btn>
    </div>
  </header>
</template>

<script setup lang="ts">
import type { MineRushHudSnapshot } from '../../game/minerush/mineRushTypes';

defineProps<{
  hud: MineRushHudSnapshot;
}>();

defineEmits<{
  'toggle-mute': [];
  'restart-level': [];
  'toggle-pause': [];
}>();
</script>

<style scoped>
.hud-bar {
  background: rgba(15, 23, 42, 0.95);
  border-bottom: 1px solid rgba(251, 191, 36, 0.25);
}

.hud-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: rgba(30, 41, 59, 0.85);
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 0.8rem;
}

.hud-label {
  color: #94a3b8;
  font-weight: 600;
}

.hud-value {
  font-weight: 700;
}
</style>
