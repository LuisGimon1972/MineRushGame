<template>
  <q-page class="mine-rush-page column no-wrap bg-dark text-white select-none">
    <MineRushHud
      :hud="hud"
      @toggle-mute="toggleMute"
      @restart-level="restartLevel"
      @toggle-pause="togglePause"
    />

    <div
      class="stage-container col relative-position overflow-hidden"
      :class="{
        'stage-victory-glow': hud.phase === 'victory' || victoryFxTimer > 0,
      }"
    >
      <MineRushCanvas @ready="onCanvasReady" @resize="onCanvasResize" @unmount="onCanvasUnmount" />

      <transition name="fade">
        <div v-if="hud.jumpBoostActive && hud.phase === 'playing'" class="jump-boost-badge">
          ⚡ SUPER PULO: {{ hud.jumpBoostTimeLeft ?? 0 }}s
        </div>
      </transition>

      <!-- Efeitos visuais apenas na Vitória -->
      <transition name="fade">
        <div
          v-if="hud.phase === 'victory' || victoryFxTimer > 0"
          class="victory-fx-layer is-grand-victory"
          aria-hidden="true"
        >
          <div class="victory-flash" />
          <div class="victory-sunburst" />

          <span
            v-for="n in 36"
            :key="n"
            class="victory-particle"
            :style="{
              left: `${(n * 37) % 100}%`,
              animationDelay: `${(n % 12) * 0.14}s`,
              animationDuration: `${2.2 + (n % 5) * 0.45}s`,
            }"
          >
            {{ n % 4 === 0 ? '👑' : n % 3 === 0 ? '💎' : n % 2 === 0 ? '✨' : '🪙' }}
          </span>
        </div>
      </transition>

      <MineRushOverlays
        :hud="hud"
        :levels="world1Levels"
        @start-campaign="startWorld1(1)"
        @start-level="startWorld1"
        @toggle-pause="togglePause"
        @restart-level="restartLevel"
        @next-level="nextLevel"
      />
    </div>

    <footer class="touch-controls row items-center justify-between q-px-md q-py-sm">
      <div class="dpad row items-center q-gutter-sm">
        <q-btn
          push
          round
          size="lg"
          color="grey-9"
          text-color="amber-4"
          icon="arrow_back"
          @pointerdown.prevent="onControlAction(() => controls.setDirection('left', true))"
          @pointerup.prevent="controls.setDirection('left', false)"
          @pointerleave="controls.setDirection('left', false)"
          @pointercancel="controls.setDirection('left', false)"
        />
        <q-btn
          push
          round
          size="lg"
          color="grey-9"
          text-color="amber-4"
          icon="arrow_forward"
          @pointerdown.prevent="onControlAction(() => controls.setDirection('right', true))"
          @pointerup.prevent="controls.setDirection('right', false)"
          @pointerleave="controls.setDirection('right', false)"
          @pointercancel="controls.setDirection('right', false)"
        />
      </div>

      <div class="action-buttons row items-center q-gutter-md">
        <q-btn
          class="action-btn"
          push
          rounded
          size="md"
          color="amber-8"
          text-color="white"
          label="PICARETA"
          @pointerdown.prevent="onControlAction(() => controls.triggerAttack(true))"
          @pointerup.prevent="controls.triggerAttack(false)"
          @pointerleave="controls.triggerAttack(false)"
          @pointercancel="controls.triggerAttack(false)"
        />
        <q-btn
          class="action-btn"
          push
          rounded
          size="md"
          color="amber-5"
          text-color="black"
          label="PULAR"
          @pointerdown.prevent="onControlAction(() => controls.setJump(true))"
          @pointerup.prevent="controls.setJump(false)"
          @pointerleave="controls.setJump(false)"
          @pointercancel="controls.setJump(false)"
        />
      </div>
    </footer>
  </q-page>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue';
import MineRushCanvas from '../components/minerush/MineRushCanvas.vue';
import MineRushHud from '../components/minerush/MineRushHud.vue';
import MineRushOverlays from '../components/minerush/MineRushOverlays.vue';
import { useMineRushControls } from '../composables/useMineRushControls';
import { MINE_RUSH_LEVELS } from '../game/minerush/levels/levelRegistry';
import { MineRushAudio } from '../game/minerush/mineRushAudio';
import { MINE_RUSH_CONFIG } from '../game/minerush/mineRushConfig';
import { MineRushEngine } from '../game/minerush/MineRushEngine';
import type { GamePhase, MineRushHudSnapshot } from '../game/minerush/mineRushTypes';

const DEFAULT_START_LEVEL_INDEX = 1;

const audio = new MineRushAudio();
const engine = ref<MineRushEngine | null>(null);
const pendingCanvas = ref<HTMLCanvasElement | null>(null);
const victoryFxTimer = ref(0);

let victoryFxInterval: number | null = null;
let previousPhase: GamePhase = 'menu';

const world1Levels = computed(() => MINE_RUSH_LEVELS.filter((level) => level.world === 1));

const hud = reactive<MineRushHudSnapshot>({
  phase: 'menu',
  world: 1,
  levelNumber: 1,
  levelTitle: 'Entrada da Galeria',
  lives: MINE_RUSH_CONFIG.initialLives,
  coins: 0,
  score: 0,
  bestScore: 0,
  timeLeft: MINE_RUSH_CONFIG.defaultTimeLimitSeconds,
  isMuted: false,
  checkpointReached: false,
  powerUp: 'none',
  jumpBoostActive: false,
  jumpBoostTimeLeft: 0,
  activeDialogue: null,
});

const controls = useMineRushControls({
  onInputChange: (partial) => {
    audio.startMusic();
    engine.value?.setInput(partial);
  },
  onTogglePause: () => {
    togglePause();
  },
});

function triggerVictoryFx(durationSeconds: number): void {
  victoryFxTimer.value = Math.max(victoryFxTimer.value, durationSeconds);

  if (victoryFxInterval !== null) {
    window.clearInterval(victoryFxInterval);
  }

  victoryFxInterval = window.setInterval(() => {
    if (victoryFxTimer.value > 0.1) {
      victoryFxTimer.value = Math.max(0, victoryFxTimer.value - 0.1);
    } else {
      victoryFxTimer.value = 0;
      if (victoryFxInterval !== null) {
        window.clearInterval(victoryFxInterval);
        victoryFxInterval = null;
      }
    }
  }, 100);
}

function clearVictoryFx(): void {
  victoryFxTimer.value = 0;
  if (victoryFxInterval !== null) {
    window.clearInterval(victoryFxInterval);
    victoryFxInterval = null;
  }
}

function onControlAction(fn: () => void): void {
  audio.startMusic();
  fn();
}

function startWorld1(levelIndex = DEFAULT_START_LEVEL_INDEX): void {
  clearVictoryFx();
  audio.startMusic();
  const safeIndex = Math.max(0, Math.min(world1Levels.value.length - 1, levelIndex));
  engine.value?.startNewCampaign(safeIndex);
}

function restartLevel(): void {
  clearVictoryFx();
  audio.startMusic();
  engine.value?.restartCurrentLevel();
}

function nextLevel(): void {
  clearVictoryFx();
  audio.startMusic();
  engine.value?.nextLevel();
}

function togglePause(): void {
  audio.startMusic();
  engine.value?.togglePause();
}

function toggleMute(): void {
  const next = !hud.isMuted;
  audio.setMuted(next);
  engine.value?.setMuted(next);
}

function onCanvasReady(canvas: HTMLCanvasElement): void {
  pendingCanvas.value = canvas;
  if (engine.value) {
    engine.value.attachCanvas(canvas);
  }
}

function onCanvasResize(width: number, height: number): void {
  engine.value?.resize(width, height);
}

function onCanvasUnmount(): void {
  engine.value?.detachCanvas();
  engine.value = null;
}

onMounted(() => {
  const instance = new MineRushEngine(world1Levels.value, {
    onHudUpdate: (snapshot) => {
      const phaseChanged = snapshot.phase !== previousPhase;
      previousPhase = snapshot.phase;

      Object.assign(hud, snapshot, {
        activeDialogue: null,
      });

      if (phaseChanged && snapshot.phase === 'victory') {
        triggerVictoryFx(6);
        audio.play('victory');
      }

      audio.setPhase(snapshot.phase);
    },
    onPlaySfx: (sfx) => {
      audio.play(sfx);
    },
  });

  engine.value = instance;

  if (pendingCanvas.value) {
    instance.attachCanvas(pendingCanvas.value);
  }
});

onUnmounted(() => {
  clearVictoryFx();
  audio.dispose();
});
</script>

<style scoped>
.mine-rush-page {
  min-height: 100vh;
  background: #060913;
}

.stage-container {
  width: 100%;
  min-height: 360px;
  background: #050811;
  transition: box-shadow 0.4s ease;
}

.stage-victory-glow {
  box-shadow: inset 0 0 48px rgba(251, 191, 36, 0.55);
}

.jump-boost-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: rgba(16, 185, 129, 0.2);
  border: 1px solid rgba(52, 211, 153, 0.75);
  color: #a7f3d0;
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 700;
  z-index: 5;
  pointer-events: none;
}

.victory-fx-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 25;
}

.victory-flash {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at center, rgba(251, 191, 36, 0.36), transparent 72%);
  animation: victoryPulse 1.5s ease-in-out infinite alternate;
}

.victory-sunburst {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 720px;
  height: 720px;
  margin-left: -360px;
  margin-top: -360px;
  background: repeating-conic-gradient(
    from 0deg,
    rgba(251, 191, 36, 0.16) 0deg 12deg,
    transparent 12deg 24deg
  );
  border-radius: 50%;
  animation: victorySpin 16s linear infinite;
}

.victory-particle {
  position: absolute;
  top: -34px;
  font-size: 1.4rem;
  filter: drop-shadow(0 0 8px rgba(251, 191, 36, 0.9));
  animation-name: victoryFall;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

@keyframes victoryFall {
  0% {
    transform: translateY(-24px) rotate(0deg) scale(0.85);
    opacity: 0;
  }
  15% {
    opacity: 1;
  }
  100% {
    transform: translateY(560px) rotate(360deg) scale(1.15);
    opacity: 0;
  }
}

@keyframes victoryPulse {
  from {
    opacity: 0.45;
  }
  to {
    opacity: 0.98;
  }
}

@keyframes victorySpin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.action-btn {
  font-size: 11px;
  padding: 6px 10px;
  border-radius: 6px;
  font-weight: bold;
  white-space: nowrap;
}
</style>
