import { onBeforeUnmount, onMounted, ref } from 'vue';
import type { PlayerInputState } from '../game/minerush/mineRushTypes';

export interface UseMineRushControlsOptions {
  onInputChange: (partial: Partial<PlayerInputState>) => void;
  onTogglePause?: () => void;
}

export function useMineRushControls(options: UseMineRushControlsOptions) {
  const { onInputChange, onTogglePause } = options;

  const leftPressed = ref(false);
  const rightPressed = ref(false);
  const upPressed = ref(false);
  const downPressed = ref(false);
  const jumpPressed = ref(false);
  const sprintPressed = ref(false);
  const attackPressed = ref(false);

  function recomputeHorizontal(): void {
    const moveX = (rightPressed.value ? 1 : 0) - (leftPressed.value ? 1 : 0);
    const moveY = (downPressed.value ? 1 : 0) - (upPressed.value ? 1 : 0);
    onInputChange({
      moveX,
      moveY,
      sprint: sprintPressed.value,
      jumpHeld: jumpPressed.value,
    });
  }

  function setDirection(dir: 'left' | 'right' | 'up' | 'down', active: boolean): void {
    if (dir === 'left') leftPressed.value = active;
    if (dir === 'right') rightPressed.value = active;
    if (dir === 'up') upPressed.value = active;
    if (dir === 'down') downPressed.value = active;
    recomputeHorizontal();
  }

  function setJump(active: boolean): void {
    const risingEdge = active && !jumpPressed.value;
    jumpPressed.value = active;
    onInputChange({
      jumpHeld: active,
      jumpJustPressed: risingEdge,
    });
  }

  function setSprint(active: boolean): void {
    sprintPressed.value = active;
    onInputChange({ sprint: active });
  }

  function triggerAttack(active: boolean): void {
    const risingEdge = active && !attackPressed.value;
    attackPressed.value = active;
    if (risingEdge) {
      onInputChange({ attackJustPressed: true });
    }
  }

  function handleKeyDown(event: KeyboardEvent): void {
    const code = event.code;

    if (
      code === 'ArrowLeft' ||
      code === 'ArrowRight' ||
      code === 'ArrowUp' ||
      code === 'ArrowDown' ||
      code === 'Space'
    ) {
      event.preventDefault();
    }

    if (event.repeat) return;

    if (code === 'ArrowLeft' || code === 'KeyA') {
      setDirection('left', true);
    } else if (code === 'ArrowRight' || code === 'KeyD') {
      setDirection('right', true);
    } else if (code === 'ArrowUp' || code === 'KeyW') {
      setDirection('up', true);
      setJump(true);
    } else if (code === 'ArrowDown' || code === 'KeyS') {
      setDirection('down', true);
    } else if (code === 'Space') {
      setJump(true);
    } else if (code === 'ShiftLeft' || code === 'ShiftRight') {
      setSprint(true);
    } else if (code === 'KeyJ' || code === 'KeyZ' || code === 'Enter') {
      triggerAttack(true);
    } else if (code === 'Escape' || code === 'KeyP') {
      onTogglePause?.();
    }
  }

  function handleKeyUp(event: KeyboardEvent): void {
    const code = event.code;

    if (code === 'ArrowLeft' || code === 'KeyA') {
      setDirection('left', false);
    } else if (code === 'ArrowRight' || code === 'KeyD') {
      setDirection('right', false);
    } else if (code === 'ArrowUp' || code === 'KeyW') {
      setDirection('up', false);
      setJump(false);
    } else if (code === 'ArrowDown' || code === 'KeyS') {
      setDirection('down', false);
    } else if (code === 'Space') {
      setJump(false);
    } else if (code === 'ShiftLeft' || code === 'ShiftRight') {
      setSprint(false);
    } else if (code === 'KeyJ' || code === 'KeyZ' || code === 'Enter') {
      triggerAttack(false);
    }
  }

  function resetAllInputs(): void {
    leftPressed.value = false;
    rightPressed.value = false;
    upPressed.value = false;
    downPressed.value = false;
    jumpPressed.value = false;
    sprintPressed.value = false;
    attackPressed.value = false;
    onInputChange({
      moveX: 0,
      moveY: 0,
      jumpHeld: false,
      jumpJustPressed: false,
      sprint: false,
      attackJustPressed: false,
    });
  }

  onMounted(() => {
    window.addEventListener('keydown', handleKeyDown, { passive: false });
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', resetAllInputs);
  });

  onBeforeUnmount(() => {
    window.removeEventListener('keydown', handleKeyDown);
    window.removeEventListener('keyup', handleKeyUp);
    window.removeEventListener('blur', resetAllInputs);
    resetAllInputs();
  });

  return {
    leftPressed,
    rightPressed,
    upPressed,
    downPressed,
    jumpPressed,
    sprintPressed,
    attackPressed,
    setDirection,
    setJump,
    setSprint,
    triggerAttack,
    resetAllInputs,
  };
}
