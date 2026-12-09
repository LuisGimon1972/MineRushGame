import { MINE_RUSH_CONFIG } from './mineRushConfig';
import { ATLAS_MAP, type AtlasCell } from './mineRushRenderer';
import type { EnemyKind, EnemyState, PlayerState, TileId } from './mineRushTypes';

export interface AiStepContext {
  dt: number;
  tiles: TileId[][];
  tileSize: number;
  player: PlayerState;
  enemies: EnemyState[];
}

function isSolidTile(tile: TileId | undefined): boolean {
  return tile === 1 || tile === 2 || tile === 3;
}

function getEnemySpeed(kind: EnemyKind): number {
  switch (kind) {
    case 'bat':
      return 115;
    case 'spider':
      return 130;
    case 'golem':
      return 68;
    case 'skeleton':
      return 95;
    case 'miner_skeleton':
      return 110;
    case 'mining_bot':
      return 145;
  }
}

export function getEnemyInitialHp(kind: EnemyKind): number {
  switch (kind) {
    case 'golem':
    case 'mining_bot':
      return 2;
    default:
      return 1;
  }
}

export function getEnemyInitialCell(kind: EnemyKind): AtlasCell {
  switch (kind) {
    case 'bat':
      return ATLAS_MAP.bats.purpleOpen;
    case 'spider':
      return ATLAS_MAP.spiders.red;
    case 'golem':
      return ATLAS_MAP.enemies.golem1;
    case 'skeleton':
      return ATLAS_MAP.enemies.skeleton1;
    case 'miner_skeleton':
      return ATLAS_MAP.enemies.minerSkeleton1;
    case 'mining_bot':
      return ATLAS_MAP.enemies.miningBot1;
  }
}

export function stepMineRushAi(ctx: AiStepContext): void {
  const { dt, tiles, tileSize, player, enemies } = ctx;

  for (const enemy of enemies) {
    if (!enemy.alive) continue;

    enemy.animTimer += dt;

    if (enemy.kind === 'bat') {
      stepBatAi(enemy, dt, player);
    } else {
      stepGroundEnemyAi(enemy, dt, tiles, tileSize, player);
    }

    updateEnemyAnimation(enemy);
  }
}

function stepBatAi(enemy: EnemyState, dt: number, player: PlayerState): void {
  const speed = getEnemySpeed('bat');
  const dir = enemy.facing === 'right' ? 1 : -1;
  enemy.x += dir * speed * dt;

  if (enemy.x <= enemy.patrolMinX) {
    enemy.x = enemy.patrolMinX;
    enemy.facing = 'right';
  } else if (enemy.x >= enemy.patrolMaxX) {
    enemy.x = enemy.patrolMaxX;
    enemy.facing = 'left';
  }

  const dxToPlayer = Math.abs(player.x - enemy.x);
  const diveOffset = dxToPlayer < 160 && player.y > enemy.baseY ? 26 : 0;
  enemy.y = enemy.baseY + Math.sin(enemy.animTimer * 4.2) * 18 + diveOffset;
}

function stepGroundEnemyAi(
  enemy: EnemyState,
  dt: number,
  tiles: TileId[][],
  tileSize: number,
  player: PlayerState,
): void {
  const baseSpeed = getEnemySpeed(enemy.kind);
  const dxToPlayer = player.x - enemy.x;
  const dyToPlayer = Math.abs(player.y - enemy.y);

  const aggro =
    (enemy.kind === 'mining_bot' || enemy.kind === 'miner_skeleton') &&
    Math.abs(dxToPlayer) < 220 &&
    dyToPlayer < tileSize * 1.5;

  if (aggro) {
    enemy.facing = dxToPlayer >= 0 ? 'right' : 'left';
  }

  const speed = aggro ? baseSpeed * 1.35 : baseSpeed;
  const dir = enemy.facing === 'right' ? 1 : -1;
  enemy.vx = dir * speed;

  enemy.vy = Math.min(MINE_RUSH_CONFIG.maxFallSpeed, enemy.vy + MINE_RUSH_CONFIG.gravity * dt);

  enemy.x += enemy.vx * dt;

  if (enemy.x <= enemy.patrolMinX) {
    enemy.x = enemy.patrolMinX;
    enemy.facing = 'right';
  } else if (enemy.x >= enemy.patrolMaxX) {
    enemy.x = enemy.patrolMaxX;
    enemy.facing = 'left';
  }

  if (checkWallAhead(enemy, tiles, tileSize)) {
    enemy.facing = enemy.facing === 'right' ? 'left' : 'right';
  }

  enemy.y += enemy.vy * dt;
  enemy.onGround = false;
  resolveEnemyGroundCollision(enemy, tiles, tileSize);

  if (enemy.onGround && enemy.kind !== 'spider' && !hasGroundAhead(enemy, tiles, tileSize)) {
    enemy.facing = enemy.facing === 'right' ? 'left' : 'right';
  }

  if (enemy.onGround && enemy.kind === 'spider' && enemy.animTimer >= 2.2) {
    enemy.animTimer = 0;
    enemy.vy = -340;
    enemy.onGround = false;
  }
}

function checkWallAhead(enemy: EnemyState, tiles: TileId[][], tileSize: number): boolean {
  const probeX = enemy.facing === 'right' ? enemy.x + enemy.width + 2 : enemy.x - 2;
  const col = Math.floor(probeX / tileSize);
  const topRow = Math.max(0, Math.floor((enemy.y + 4) / tileSize));
  const bottomRow = Math.min(tiles.length - 1, Math.floor((enemy.y + enemy.height - 4) / tileSize));

  for (let r = topRow; r <= bottomRow; r++) {
    if (isSolidTile(tiles[r]?.[col])) {
      if (enemy.facing === 'right') {
        enemy.x = col * tileSize - enemy.width;
      } else {
        enemy.x = (col + 1) * tileSize;
      }
      return true;
    }
  }
  return false;
}

function hasGroundAhead(enemy: EnemyState, tiles: TileId[][], tileSize: number): boolean {
  const lookAheadX = enemy.facing === 'right' ? enemy.x + enemy.width + 4 : enemy.x - 4;
  const col = Math.floor(lookAheadX / tileSize);
  const footRow = Math.floor((enemy.y + enemy.height + 4) / tileSize);
  const tileBelow = tiles[footRow]?.[col];
  return isSolidTile(tileBelow) || tileBelow === 4;
}

function resolveEnemyGroundCollision(enemy: EnemyState, tiles: TileId[][], tileSize: number): void {
  const startCol = Math.max(0, Math.floor((enemy.x + 4) / tileSize));
  const endCol = Math.min(
    (tiles[0]?.length ?? 1) - 1,
    Math.floor((enemy.x + enemy.width - 4) / tileSize),
  );
  const footRow = Math.min(tiles.length - 1, Math.floor((enemy.y + enemy.height) / tileSize));

  for (let c = startCol; c <= endCol; c++) {
    const tile = tiles[footRow]?.[c];
    if (isSolidTile(tile) || tile === 4) {
      const tileTop = footRow * tileSize;
      if (enemy.vy >= 0 && enemy.y + enemy.height >= tileTop) {
        enemy.y = tileTop - enemy.height;
        enemy.vy = 0;
        enemy.onGround = true;
      }
    }
  }
}

function updateEnemyAnimation(enemy: EnemyState): void {
  const frame = Math.floor(enemy.animTimer * 6);

  switch (enemy.kind) {
    case 'bat': {
      const frames = [
        ATLAS_MAP.bats.purpleOpen,
        ATLAS_MAP.bats.purpleSide,
        ATLAS_MAP.bats.purpleFront,
      ];
      enemy.cell = frames[frame % frames.length] ?? ATLAS_MAP.bats.purpleOpen;
      break;
    }
    case 'spider': {
      const frames = [ATLAS_MAP.spiders.red, ATLAS_MAP.spiders.purple];
      enemy.cell = frames[frame % frames.length] ?? ATLAS_MAP.spiders.red;
      break;
    }
    case 'golem': {
      enemy.cell = frame % 2 === 0 ? ATLAS_MAP.enemies.golem1 : ATLAS_MAP.enemies.golem2;
      break;
    }
    case 'skeleton': {
      enemy.cell = frame % 2 === 0 ? ATLAS_MAP.enemies.skeleton1 : ATLAS_MAP.enemies.skeleton2;
      break;
    }
    case 'miner_skeleton': {
      const frames = [
        ATLAS_MAP.enemies.minerSkeleton1,
        ATLAS_MAP.enemies.minerSkeleton2,
        ATLAS_MAP.enemies.minerSkeleton3,
      ];
      enemy.cell = frames[frame % frames.length] ?? ATLAS_MAP.enemies.minerSkeleton1;
      break;
    }
    case 'mining_bot': {
      const frames = [
        ATLAS_MAP.enemies.miningBot1,
        ATLAS_MAP.enemies.miningBot2,
        ATLAS_MAP.enemies.miningBot3,
      ];
      enemy.cell = frames[frame % frames.length] ?? ATLAS_MAP.enemies.miningBot1;
      break;
    }
  }
}
