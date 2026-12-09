export const ATLAS_GRID_SIZE = 10; // Matriz 10x10

export interface AtlasCell {
  row: number;
  col: number;
}

export type MinerPose =
  | 'walkLeft'
  | 'walkRight1'
  | 'walkRight2'
  | 'walkRight3'
  | 'back'
  | 'gearWalk'
  | 'gearDig'
  | 'gearRun'
  | 'gearAttack';

export type BatVariant = 'purpleFront' | 'purpleSide' | 'purpleOpen' | 'blackOpen';

export type SpiderVariant =
  'red' | 'green' | 'black' | 'purple' | 'webRed' | 'webBlack' | 'webPurple';

export type MineEnemyVariant =
  | 'golem1'
  | 'golem2'
  | 'skeleton1'
  | 'skeleton2'
  | 'minerSkeleton1'
  | 'minerSkeleton2'
  | 'minerSkeleton3'
  | 'miningBot1'
  | 'miningBot2'
  | 'miningBot3';

export type CrystalVariant = 'blue' | 'purple' | 'green' | 'pink' | 'red' | 'yellow' | 'orange';

export type TreasureVariant =
  | 'goldCoins'
  | 'goldBar'
  | 'chest'
  | 'ruby'
  | 'emerald'
  | 'moneyBag'
  | 'pearls'
  | 'necklace'
  | 'gemGold'
  | 'crown'
  | 'diamond'
  | 'sapphire'
  | 'nugget'
  | 'amethyst';

export type NpcVariant =
  | 'engineer1'
  | 'engineer2'
  | 'engineer3'
  | 'engineer4'
  | 'engineer5'
  | 'vendor1'
  | 'vendor2'
  | 'vendor3'
  | 'vendor4'
  | 'vendor5'
  | 'dog1'
  | 'dog2'
  | 'dog3'
  | 'dogBone'
  | 'dogPickaxe'
  | 'elder1'
  | 'elder2'
  | 'elder3'
  | 'crystalQueen1'
  | 'crystalQueen2'
  | 'crystalQueen3';

export const ATLAS_MAP: {
  miner: Record<MinerPose, AtlasCell>;
  bats: Record<BatVariant, AtlasCell>;
  spiders: Record<SpiderVariant, AtlasCell>;
  enemies: Record<MineEnemyVariant, AtlasCell>;
  crystals: Record<CrystalVariant, AtlasCell>;
  treasures: Record<TreasureVariant, AtlasCell>;
  npcs: Record<NpcVariant, AtlasCell>;
} = {
  miner: {
    walkLeft: { row: 0, col: 0 },
    walkRight1: { row: 0, col: 1 },
    walkRight2: { row: 0, col: 2 },
    walkRight3: { row: 0, col: 3 },
    back: { row: 0, col: 4 },
    gearWalk: { row: 0, col: 5 },
    gearDig: { row: 0, col: 6 },
    gearRun: { row: 0, col: 7 },
    gearAttack: { row: 0, col: 8 },
  },

  bats: {
    purpleFront: { row: 1, col: 0 },
    purpleSide: { row: 1, col: 1 },
    purpleOpen: { row: 1, col: 2 },
    blackOpen: { row: 1, col: 3 },
  },

  spiders: {
    red: { row: 2, col: 0 },
    green: { row: 2, col: 1 },
    black: { row: 2, col: 2 },
    purple: { row: 2, col: 3 },
    webRed: { row: 2, col: 7 },
    webBlack: { row: 2, col: 8 },
    webPurple: { row: 2, col: 9 },
  },

  enemies: {
    golem1: { row: 3, col: 0 },
    golem2: { row: 3, col: 1 },
    skeleton1: { row: 3, col: 2 },
    skeleton2: { row: 3, col: 3 },
    minerSkeleton1: { row: 3, col: 4 },
    minerSkeleton2: { row: 3, col: 5 },
    minerSkeleton3: { row: 3, col: 6 },
    miningBot1: { row: 3, col: 7 },
    miningBot2: { row: 3, col: 8 },
    miningBot3: { row: 3, col: 9 },
  },

  crystals: {
    blue: { row: 4, col: 0 },
    purple: { row: 4, col: 1 },
    green: { row: 4, col: 2 },
    pink: { row: 4, col: 3 },
    red: { row: 4, col: 4 },
    yellow: { row: 4, col: 5 },
    orange: { row: 4, col: 6 },
  },

  treasures: {
    goldCoins: { row: 5, col: 0 },
    goldBar: { row: 5, col: 1 },
    chest: { row: 5, col: 2 },
    ruby: { row: 5, col: 3 },
    emerald: { row: 5, col: 4 },
    moneyBag: { row: 5, col: 5 },
    pearls: { row: 5, col: 6 },
    necklace: { row: 5, col: 7 },
    gemGold: { row: 5, col: 8 },
    crown: { row: 5, col: 9 },
    diamond: { row: 6, col: 0 },
    sapphire: { row: 6, col: 1 },
    nugget: { row: 6, col: 2 },
    amethyst: { row: 6, col: 4 },
  },

  npcs: {
    engineer1: { row: 6, col: 5 },
    engineer2: { row: 6, col: 6 },
    engineer3: { row: 6, col: 7 },
    engineer4: { row: 6, col: 8 },
    engineer5: { row: 6, col: 9 },
    vendor1: { row: 7, col: 2 },
    vendor2: { row: 7, col: 3 },
    vendor3: { row: 7, col: 4 },
    vendor4: { row: 8, col: 0 },
    vendor5: { row: 8, col: 1 },
    dog1: { row: 7, col: 5 },
    dog2: { row: 7, col: 6 },
    dog3: { row: 7, col: 7 },
    dogBone: { row: 8, col: 2 },
    dogPickaxe: { row: 8, col: 6 },
    elder1: { row: 8, col: 7 },
    elder2: { row: 8, col: 8 },
    elder3: { row: 8, col: 9 },
    crystalQueen1: { row: 9, col: 3 },
    crystalQueen2: { row: 9, col: 4 },
    crystalQueen3: { row: 9, col: 5 },
  },
};

export interface RenderableEntity {
  x: number;
  y: number;
  width: number;
  height: number;
  facing?: 'left' | 'right';
  scale?: number;
  cell: AtlasCell;
}

export interface RenderFrameParams {
  ctx: CanvasRenderingContext2D;
  viewportWidth: number;
  viewportHeight: number;
  cameraX: number;
  cameraY: number;
  tileSize: number;
  levelWidthTiles: number;
  levelHeightTiles: number;
  tiles: number[][];
  player: RenderableEntity;
  enemies: RenderableEntity[];
  items: RenderableEntity[];
  npcs?: RenderableEntity[];
  lanternLight?: boolean;
  crystalBoostActive?: boolean;
}

export class MineRushRenderer {
  private atlasImage: HTMLImageElement | null = null;
  private isLoaded = false;

  constructor(imageSrc: string = './images/AtlasMineiro.png') {
    const img = new Image();
    img.onload = () => {
      this.atlasImage = img;
      this.isLoaded = true;
    };
    img.src = imageSrc;
  }

  public isAtlasReady(): boolean {
    return this.isLoaded && this.atlasImage !== null;
  }

  public drawCell(
    ctx: CanvasRenderingContext2D,
    cell: AtlasCell,
    dx: number,
    dy: number,
    dWidth: number,
    dHeight: number,
    flipHorizontal = false,
  ): void {
    if (!this.atlasImage || !this.isLoaded) {
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(dx, dy, dWidth, dHeight);
      return;
    }

    const cellW = this.atlasImage.naturalWidth / ATLAS_GRID_SIZE;
    const cellH = this.atlasImage.naturalHeight / ATLAS_GRID_SIZE;
    const inset = 1.5;

    const sx = cell.col * cellW + inset;
    const sy = cell.row * cellH + inset;
    const sw = Math.max(1, cellW - inset * 2);
    const sh = Math.max(1, cellH - inset * 2);

    ctx.save();
    ctx.imageSmoothingEnabled = false;

    if (flipHorizontal) {
      ctx.translate(Math.round(dx + dWidth), Math.round(dy));
      ctx.scale(-1, 1);
      ctx.drawImage(this.atlasImage, sx, sy, sw, sh, 0, 0, Math.round(dWidth), Math.round(dHeight));
    } else {
      ctx.drawImage(
        this.atlasImage,
        sx,
        sy,
        sw,
        sh,
        Math.round(dx),
        Math.round(dy),
        Math.round(dWidth),
        Math.round(dHeight),
      );
    }

    ctx.restore();
  }

  public render(params: RenderFrameParams): void {
    const {
      ctx,
      viewportWidth,
      viewportHeight,
      cameraX,
      cameraY,
      tileSize,
      levelWidthTiles,
      levelHeightTiles,
      tiles,
      player,
      enemies,
      items,
      npcs = [],
      lanternLight = true,
      crystalBoostActive = false,
    } = params;

    ctx.clearRect(0, 0, viewportWidth, viewportHeight);

    const bgGrad = ctx.createLinearGradient(0, 0, 0, viewportHeight);
    bgGrad.addColorStop(0, '#0f172a');
    bgGrad.addColorStop(1, '#050811');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, viewportWidth, viewportHeight);

    const startCol = Math.max(0, Math.floor(cameraX / tileSize));
    const endCol = Math.min(levelWidthTiles - 1, Math.ceil((cameraX + viewportWidth) / tileSize));
    const startRow = Math.max(0, Math.floor(cameraY / tileSize));
    const endRow = Math.min(levelHeightTiles - 1, Math.ceil((cameraY + viewportHeight) / tileSize));

    for (let r = startRow; r <= endRow; r++) {
      const rowData = tiles[r];
      if (!rowData) continue;

      for (let c = startCol; c <= endCol; c++) {
        const tileId = rowData[c];
        if (!tileId) continue;

        const screenX = Math.round(c * tileSize - cameraX);
        const screenY = Math.round(r * tileSize - cameraY);

        if (tileId === 1) {
          ctx.fillStyle = '#334155';
          ctx.fillRect(screenX, screenY, tileSize, tileSize);
          ctx.strokeStyle = '#475569';
          ctx.strokeRect(screenX + 0.5, screenY + 0.5, tileSize - 1, tileSize - 1);
        } else if (tileId === 2) {
          ctx.fillStyle = '#d97706';
          ctx.fillRect(screenX, screenY, tileSize, tileSize);
          ctx.strokeStyle = '#fde68a';
          ctx.strokeRect(screenX + 2, screenY + 2, tileSize - 4, tileSize - 4);
        } else if (tileId === 3) {
          ctx.fillStyle = '#78350f';
          ctx.fillRect(screenX, screenY, tileSize, tileSize);
          ctx.strokeStyle = '#a16207';
          ctx.strokeRect(screenX + 2, screenY + 2, tileSize - 4, tileSize - 4);
        } else if (tileId === 4) {
          ctx.fillStyle = '#0284c7';
          ctx.fillRect(screenX, screenY, tileSize, Math.max(8, Math.floor(tileSize * 0.28)));
        } else if (tileId === 5) {
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.moveTo(screenX, screenY + tileSize);
          ctx.lineTo(screenX + tileSize * 0.5, screenY + tileSize * 0.25);
          ctx.lineTo(screenX + tileSize, screenY + tileSize);
          ctx.closePath();
          ctx.fill();
        } else if (tileId === 6) {
          ctx.fillStyle = 'rgba(250, 204, 21, 0.25)';
          ctx.fillRect(screenX + 4, screenY + 4, tileSize - 8, tileSize - 8);
          ctx.strokeStyle = '#facc15';
          ctx.lineWidth = 2;
          ctx.strokeRect(screenX + 4, screenY + 4, tileSize - 8, tileSize - 8);
          ctx.lineWidth = 1;
        }
      }
    }

    for (const npc of npcs) {
      const s = npc.scale ?? 1;
      const drawW = npc.width * s;
      const drawH = npc.height * s;
      const drawX = npc.x - cameraX - (drawW - npc.width) * 0.5;
      const drawY = npc.y - cameraY - (drawH - npc.height);
      this.drawCell(ctx, npc.cell, drawX, drawY, drawW, drawH, npc.facing === 'left');
    }

    for (const item of items) {
      const s = item.scale ?? 1;
      const drawW = item.width * s;
      const drawH = item.height * s;
      const drawX = item.x - cameraX - (drawW - item.width) * 0.5;
      const drawY = item.y - cameraY - (drawH - item.height) * 0.5;
      this.drawCell(ctx, item.cell, drawX, drawY, drawW, drawH, item.facing === 'left');
    }

    for (const enemy of enemies) {
      const s = enemy.scale ?? 1;
      const drawW = enemy.width * s;
      const drawH = enemy.height * s;
      const drawX = enemy.x - cameraX - (drawW - enemy.width) * 0.5;
      const drawY = enemy.y - cameraY - (drawH - enemy.height);
      this.drawCell(ctx, enemy.cell, drawX, drawY, drawW, drawH, enemy.facing === 'left');
    }

    const playerScale = player.scale ?? (crystalBoostActive ? 1.22 : 1);
    const drawPlayerW = player.width * playerScale;
    const drawPlayerH = player.height * playerScale;
    const drawPlayerX = player.x - cameraX - (drawPlayerW - player.width) * 0.5;
    const drawPlayerY = player.y - cameraY - (drawPlayerH - player.height);

    if (crystalBoostActive && player.y > -1000) {
      ctx.save();
      ctx.fillStyle = 'rgba(192, 132, 252, 0.22)';
      ctx.beginPath();
      ctx.ellipse(
        drawPlayerX + drawPlayerW * 0.5,
        drawPlayerY + drawPlayerH * 0.5,
        drawPlayerW * 0.65,
        drawPlayerH * 0.62,
        0,
        0,
        Math.PI * 2,
      );
      ctx.fill();
      ctx.restore();
    }

    this.drawCell(
      ctx,
      player.cell,
      drawPlayerX,
      drawPlayerY,
      drawPlayerW,
      drawPlayerH,
      player.facing === 'left',
    );

    if (lanternLight) {
      const px = player.x - cameraX + player.width / 2;
      const py = player.y - cameraY + player.height * 0.35;
      const radius = Math.max(viewportWidth, viewportHeight) * 0.36;

      const lightGrad = ctx.createRadialGradient(px, py, 24, px, py, radius);
      lightGrad.addColorStop(0, 'rgba(254, 240, 138, 0.14)');
      lightGrad.addColorStop(0.5, 'rgba(15, 23, 42, 0.25)');
      lightGrad.addColorStop(1, 'rgba(2, 6, 23, 0.65)');

      ctx.fillStyle = lightGrad;
      ctx.fillRect(0, 0, viewportWidth, viewportHeight);
    }
  }
}
