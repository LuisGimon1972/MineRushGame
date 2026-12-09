<template>
  <div v-if="hud.phase !== 'playing'" class="overlay-backdrop flex flex-center q-pa-md">
    <q-card class="overlay-card q-pa-lg text-center">
      <template v-if="hud.phase === 'menu'">
        <div class="text-h4 text-weight-bold text-amber-4 q-mb-xs">MINE RUSH GAME</div>
        <div class="text-subtitle2 text-grey-4 q-mb-md">
          Mundo {{ hud.world }} • Fase {{ hud.levelNumber }} — {{ hud.levelTitle }}
        </div>

        <div class="text-caption text-grey-3 q-mb-md">
          Setas / WASD para mover • Espaço / W para pular • J / Z / Enter para picareta • Shift para
          correr
        </div>

        <div v-if="levels.length > 1" class="level-selector q-mb-lg">
          <div class="text-caption text-grey-4 q-mb-xs">Selecionar fase:</div>
          <div class="row q-gutter-xs justify-center">
            <q-btn
              class="action-btn"
              v-for="(lvl, idx) in levels"
              :key="lvl.id"
              outline
              dense
              size="sm"
              color="amber-4"
              :label="`${lvl.world}-${lvl.levelNumber}`"
              @click="$emit('start-level', idx)"
            />
          </div>
        </div>

        <q-btn
          class="action-btn"
          unelevated
          color="amber-6"
          text-color="black"
          size="md"
          label="Iniciar Aventura"
          @click="$emit('start-campaign', 0)"
        />
        <q-btn
          style="margin-left: 5px"
          color="deep-orange-9"
          text-color="white"
          size="md"
          label="Sair"
          dense
          unelevated
          class="action-btn q-px-sm"
          @click="exitGame"
        />
      </template>

      <template v-else-if="hud.phase === 'paused'">
        <div class="text-h5 text-weight-bold text-amber-4 q-mb-md">JOGO PAUSADO</div>
        <div class="row q-gutter-sm justify-center">
          <q-btn
            class="action-btn"
            unelevated
            color="amber-6"
            text-color="black"
            label="Continuar"
            @click="$emit('toggle-pause')"
          />
          <q-btn
            class="action-btn"
            outline
            color="amber-4"
            label="Reiniciar Fase"
            @click="$emit('restart-level')"
          />
        </div>
      </template>

      <template v-else-if="hud.phase === 'level_complete'">
        <div class="text-h5 text-weight-bold text-positive q-mb-xs">FASE CONCLUÍDA!</div>
        <div class="text-subtitle1 q-mb-md">
          Pontuação atual: <strong class="text-amber-3">{{ hud.score }}</strong>
        </div>
        <q-btn
          class="action-btn"
          unelevated
          color="amber-6"
          text-color="black"
          label="Próxima Fase"
          @click="$emit('next-level')"
        />
      </template>

      <template v-else-if="hud.phase === 'game_over'">
        <div class="text-h5 text-weight-bold text-negative q-mb-xs">FIM DE JOGO</div>
        <div class="text-subtitle1 q-mb-md">
          Pontuação: <strong class="text-amber-3">{{ hud.score }}</strong> • Recorde:
          <strong class="text-amber-3">{{ hud.bestScore }}</strong>
        </div>
        <q-btn
          class="action-btn"
          unelevated
          color="amber-6"
          text-color="black"
          label="Tentar Novamente"
          @click="$emit('start-campaign', 0)"
        />
      </template>

      <template v-else-if="hud.phase === 'victory'">
        <div class="text-h4 text-weight-bold text-amber-4 q-mb-xs">VITÓRIA NA MINA!</div>
        <div class="text-subtitle1 q-mb-md">
          Pontuação final: <strong class="text-amber-3">{{ hud.score }}</strong> • Recorde:
          <strong class="text-amber-3">{{ hud.bestScore }}</strong>
        </div>
        <q-btn
          class="action-btn"
          unelevated
          color="amber-6"
          text-color="black"
          label="Jogar Novamente"
          @click="$emit('start-campaign', 0)"
        />
      </template>
    </q-card>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';
import type { LevelData, MineRushHudSnapshot } from '../../game/minerush/mineRushTypes';

defineProps<{
  hud: MineRushHudSnapshot;
  levels: LevelData[];
}>();

const emit = defineEmits<{
  'start-campaign': [levelIndex: number];
  'start-level': [levelIndex: number];
  'toggle-pause': [];
  'restart-level': [];
  'next-level': [];
  'exit-game': [];
}>();

const router = useRouter();

function exitGame(): void {
  emit('exit-game');

  try {
    window.opener = null;
    window.open('', '_self');
    window.close();
  } catch {}

  window.setTimeout(() => {
    if (!window.closed) {
      if (window.history.length > 1) {
        router.back();
      } else {
        void router.replace('/');
      }
    }
  }, 50);
}
</script>

<style scoped>
.overlay-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(2, 6, 23, 0.78);
  z-index: 10;
}

.overlay-card {
  width: 100%;
  max-width: 480px;
  background: #0f172a;
  border: 1px solid rgba(251, 191, 36, 0.35);
  color: #f8fafc;
}

.action-btn {
  font-size: 11px;
  padding: 6px 10px;
  border-radius: 6px;
  font-weight: bold;
  white-space: nowrap;
}
</style>
