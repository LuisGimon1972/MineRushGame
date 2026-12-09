import type { AtlasCell } from './mineRushRenderer';

export type GamePhase = 'menu' | 'playing' | 'paused' | 'level_complete' | 'game_over' | 'victory';

export type FacingDirection = 'left' | 'right';

export type TileId = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export type PowerUpType = 'none' | 'lantern_boost' | 'shield' | 'crystal_boost' | 'jump_boost';

export type EnemyKind = 'bat' | 'spider' | 'golem' | 'skeleton' | 'miner_skeleton' | 'mining_bot';

export type PickupKind =
  | 'crystal'
  | 'crystal_vitamin'
  | 'gold_coins'
  | 'gold_bar'
  | 'chest'
  | 'ruby'
  | 'emerald'
  | 'diamond'
  | 'sapphire'
  | 'nugget'
  | 'amethyst'
  | 'crown'
  | 'extra_life'
  | 'shield_item';

export type NpcKind = 'engineer' | 'vendor' | 'dog' | 'elder' | 'crystal_queen';

export interface PlayerInputState {
  moveX: number;
  moveY: number;
  jumpHeld: boolean;
  jumpJustPressed: boolean;
  sprint: boolean;
  attackJustPressed: boolean;
}

export interface PlayerState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  facing: FacingDirection;
  onGround: boolean;
  coyoteTimer: number;
  jumpBufferTimer: number;
  attackTimer: number;
  attackCooldown: number;
  invulnerableTimer: number;
  powerUp: PowerUpType;
  jumpBoostTimer: number;
  jumpBoostMultiplier: number;
  animTimer: number;
  animFrame: number;
  cell: AtlasCell;
}

export interface EnemyState {
  id: string;
  kind: EnemyKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  facing: FacingDirection;
  onGround: boolean;
  alive: boolean;
  hp: number;
  patrolMinX: number;
  patrolMaxX: number;
  baseY: number;
  animTimer: number;
  animFrame: number;
  cell: AtlasCell;
}

export interface PickupState {
  id: string;
  kind: PickupKind;
  x: number;
  y: number;
  vy: number;
  width: number;
  height: number;
  value: number;
  collected: boolean;
  bobPhase: number;
  cell: AtlasCell;
}

export interface NpcState {
  id: string;
  kind: NpcKind;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  facing: FacingDirection;
  message?: string;
  cell: AtlasCell;
}

export interface BlockDropConfig {
  kind: PickupKind;
  value: number;
  cell: AtlasCell;
}

export interface BlockRewardMap {
  [key: string]: BlockDropConfig;
}

export interface StartVitaminConfig {
  enabled?: boolean;
  colOffset?: number;
  rowOffset?: number;
  durationSeconds?: number;
  jumpMultiplier?: number;
  cell?: AtlasCell;
}

export interface LevelSpawnData {
  playerSpawn: { col: number; row: number };
  goal: { col: number; row: number };
  checkpoint?: { col: number; row: number };
  startVitamin?: StartVitaminConfig;
  enemies: Array<{
    id: string;
    kind: EnemyKind;
    col: number;
    row: number;
    patrolCols?: number;
  }>;
  pickups: Array<{
    id: string;
    kind: PickupKind;
    col: number;
    row: number;
    value?: number;
    cell: AtlasCell;
  }>;
  npcs?: Array<{
    id: string;
    kind: NpcKind;
    name: string;
    col: number;
    row: number;
    facing?: FacingDirection;
    message?: string;
    cell: AtlasCell;
  }>;
  blockRewards?: Record<string, BlockDropConfig>;
}

export interface LevelData {
  id: string;
  world: number;
  levelNumber: number;
  title: string;
  timeLimitSeconds: number;
  lanternLight: boolean;
  tiles: TileId[][];
  spawns: LevelSpawnData;
}

export interface MineRushHudSnapshot {
  phase: GamePhase;
  world: number;
  levelNumber: number;
  levelTitle: string;
  lives: number;
  coins: number;
  score: number;
  bestScore: number;
  timeLeft: number;
  isMuted: boolean;
  checkpointReached: boolean;
  powerUp: PowerUpType;
  jumpBoostActive: boolean;
  jumpBoostTimeLeft: number;
  activeDialogue: string | null;
}
