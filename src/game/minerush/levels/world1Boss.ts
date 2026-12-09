import { ATLAS_MAP } from '../mineRushRenderer';
import type { LevelData, TileId } from '../mineRushTypes';

function buildTiles(): TileId[][] {
  const cols = 34;
  const rows = 14;
  const grid: TileId[][] = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => 0 as TileId),
  );

  // Arena fechada com paredes e piso
  for (let c = 0; c < cols; c++) {
    grid[12]![c] = 1;
    grid[13]![c] = 1;
    grid[0]![c] = 1;
  }

  for (let r = 0; r < rows; r++) {
    grid[r]![0] = 1;
    grid[r]![cols - 1] = 1;
  }

  // Plataformas one-way para mobilidade na arena
  for (let c = 6; c <= 9; c++) grid[9]![c] = 4;
  for (let c = 24; c <= 27; c++) grid[9]![c] = 4;
  for (let c = 15; c <= 18; c++) grid[7]![c] = 4;

  // Blocos de apoio com bônus
  grid[6]![8] = 2;
  grid[6]![25] = 2;

  // Portal de saída após vencer/atravessar a câmara
  grid[11]![31] = 6;

  return grid;
}

export const world1Boss: LevelData = {
  id: 'w1-boss',
  world: 1,
  levelNumber: 4,
  title: 'Câmara do Guardião',
  timeLimitSeconds: 180,
  lanternLight: true,
  tiles: buildTiles(),
  spawns: {
    playerSpawn: { col: 2, row: 11 },
    checkpoint: { col: 10, row: 11 },
    goal: { col: 31, row: 11 },
    blockRewards: {
      '6,8': { kind: 'shield_item', value: 1, cell: ATLAS_MAP.treasures.crown },
      '6,25': { kind: 'extra_life', value: 1, cell: ATLAS_MAP.treasures.emerald },
    },
    pickups: [
      {
        id: 'w1b_p1',
        kind: 'diamond',
        col: 16,
        row: 6,
        value: 5,
        cell: ATLAS_MAP.treasures.diamond,
      },
      { id: 'w1b_p2', kind: 'crown', col: 17, row: 6, value: 5, cell: ATLAS_MAP.treasures.crown },
      { id: 'w1b_p3', kind: 'ruby', col: 29, row: 11, value: 4, cell: ATLAS_MAP.treasures.ruby },
    ],
    enemies: [
      { id: 'w1b_boss_1', kind: 'golem', col: 17, row: 11, patrolCols: 8 },
      { id: 'w1b_boss_2', kind: 'mining_bot', col: 22, row: 11, patrolCols: 8 },
      { id: 'w1b_bat_1', kind: 'bat', col: 14, row: 5, patrolCols: 7 },
      { id: 'w1b_bat_2', kind: 'bat', col: 20, row: 5, patrolCols: 7 },
    ],
    npcs: [
      {
        id: 'w1b_queen',
        kind: 'crystal_queen',
        name: 'Rainha dos Cristais',
        col: 30,
        row: 11,
        facing: 'left',
        message: 'A galeria está livre! Entre no portal para concluir o Mundo 1.',
        cell: ATLAS_MAP.npcs.crystalQueen1,
      },
    ],
  },
};
