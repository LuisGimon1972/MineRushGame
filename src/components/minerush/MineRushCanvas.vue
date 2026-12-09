<template>
  <div ref="containerRef" class="canvas-wrapper relative-position overflow-hidden">
    <canvas ref="canvasEl" class="game-canvas block" />
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';

const emit = defineEmits<{
  ready: [canvas: HTMLCanvasElement];
  resize: [width: number, height: number];
  unmount: [];
}>();

const containerRef = ref<HTMLElement | null>(null);
const canvasEl = ref<HTMLCanvasElement | null>(null);

let resizeObserver: ResizeObserver | null = null;

onMounted(() => {
  if (canvasEl.value) {
    emit('ready', canvasEl.value);
  }

  if (containerRef.value && typeof ResizeObserver !== 'undefined') {
    resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      emit('resize', entry.contentRect.width, entry.contentRect.height);
    });
    resizeObserver.observe(containerRef.value);
  }
});

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
  resizeObserver = null;
  emit('unmount');
});
</script>

<style scoped>
.canvas-wrapper {
  width: 100%;
  height: 100%;
  min-height: 360px;
  background: #050811;
}

.game-canvas {
  width: 100%;
  height: 100%;
}
</style>
