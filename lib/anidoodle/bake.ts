// Sprite baking & device-pixel blitting for real-time 60fps Anidoodle web pieces.
import { Env, Gfx, Layer, Medium, PENCIL, type Ctx, type Rect } from './core';

export type Sprite = { c: CanvasImageSource; x: number; y: number; w: number; h: number };

const resettable = (c: unknown): c is { reset(): void } =>
  !!c && typeof (c as { reset?: unknown }).reset === 'function';

const scratch = (env: Env): Layer => {
  const DW = Math.round(env.W * env.scale);
  const DH = Math.round(env.H * env.scale);
  const id = `bake:scratch:${DW}x${DH}`;
  let L = env.cache.get(id) as Layer | undefined;
  if (L && resettable(L.ctx)) L.ctx.reset();
  else {
    L = env.canvas(DW, DH);
    env.cache.set(id, L);
  }
  return L;
};

const sheeted = (
  env: Env,
  L: Layer,
  x0: number,
  y0: number,
  w: number,
  h: number,
  P: { data: Uint8ClampedArray; DW: number },
): Layer => {
  const img = L.ctx.getImageData(0, 0, w, h);
  const d = img.data;
  const f = P.data;
  for (let y = 0; y < h; y++) {
    let i = y * w * 4;
    let j = ((y0 + y) * P.DW + x0) * 4;
    for (let x = 0; x < w; x++, i += 4, j += 4) {
      if (!d[i + 3]) continue;
      d[i] = (d[i] * f[j] + 127) / 255;
      d[i + 1] = (d[i + 1] * f[j + 1] + 127) / 255;
      d[i + 2] = (d[i + 2] * f[j + 2] + 127) / 255;
    }
  }
  const out = env.canvas(w, h);
  out.ctx.putImageData(img, 0, 0);
  return out;
};

export const bake = (
  env: Env,
  id: string,
  fn: (g: Gfx) => void,
  o: { medium?: Medium; frame?: number; full?: boolean; raw?: boolean } = {},
): Sprite => {
  const k = `sprite:${id}@${env.scale}`;
  const hit = env.cache.get(k) as Sprite | undefined;
  if (hit) return hit;

  const S = scratch(env);
  const DW = Math.round(env.W * env.scale);
  const DH = Math.round(env.H * env.scale);
  const c = S.ctx;
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.globalAlpha = 1;
  c.globalCompositeOperation = 'source-over';
  c.clearRect(0, 0, DW, DH);

  const pool = env.cache.get(`pool:${DW}x${DH}`) as (Layer & { dirty?: unknown })[] | undefined;
  if (pool) {
    if (resettable(pool[0]?.ctx)) {
      pool.forEach((L) => {
        if (resettable(L.ctx)) L.ctx.reset();
        L.dirty = null;
      });
    } else {
      pool.length = 0;
    }
  }

  const g = new Gfx(c, env, o.frame ?? 0, o.medium ?? PENCIL);
  fn(g);
  const r: Rect = o.full || !g.drawn ? [0, 0, DW, DH] : g.drawn;
  const w = Math.max(1, r[2] - r[0]);
  const h = Math.max(1, r[3] - r[1]);
  let L = env.canvas(w, h);
  L.ctx.drawImage(S.canvas as CanvasImageSource, r[0], r[1], w, h, 0, 0, w, h);
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, DW, DH);

  const P = env.cache.get('bake:paper') as { data: Uint8ClampedArray; DW: number } | undefined;
  if (P && !o.raw) L = sheeted(env, L, r[0], r[1], w, h, P);

  const s: Sprite = { c: L.canvas as CanvasImageSource, x: r[0], y: r[1], w, h };
  env.cache.set(k, s);
  return s;
};

export const blit = (ctx: Ctx, s: Sprite, dx = 0, dy = 0, alpha = 1) => {
  if (alpha <= 0) return;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = alpha;
  ctx.drawImage(s.c, s.x + Math.round(dx), s.y + Math.round(dy));
  ctx.globalAlpha = 1;
};

export const blitT = (
  ctx: Ctx,
  s: Sprite,
  pivot: [number, number],
  deg: number,
  tx: number,
  ty: number,
  sx = 1,
  sy = 1,
  alpha = 1,
) => {
  if (alpha <= 0) return;
  const kx = Math.min(1, sx);
  const ky = Math.min(1, sy);
  if (Math.abs(deg) < 0.05 && kx === 1 && ky === 1) return blit(ctx, s, tx, ty, alpha);
  const a = (deg * Math.PI) / 180;
  const c = Math.cos(a);
  const n = Math.sin(a);
  ctx.setTransform(c * kx, n * kx, -n * ky, c * ky, pivot[0] + tx, pivot[1] + ty);
  ctx.globalAlpha = alpha;
  ctx.drawImage(s.c, s.x - pivot[0], s.y - pivot[1]);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
};

export const paperFactor = (env: Env, sheets: [string, number][]): Sprite =>
  bake(
    env,
    `paper:${sheets.map((s) => s.join('=')).join(',')}`,
    (g) => {
      const m = g.main;
      m.setTransform(1, 0, 0, 1, 0, 0);
      m.fillStyle = '#ffffff';
      m.fillRect(0, 0, Math.round(env.W * env.scale), Math.round(env.H * env.scale));
      sheets.forEach(([kind, a]) => g.paper(kind, a));
    },
    { full: true, raw: true },
  );

export const applyPaper = (env: Env, sheets: [string, number][]) => {
  if (env.cache.has('bake:paper')) return;
  const f = paperFactor(env, sheets);
  const DW = Math.round(env.W * env.scale);
  const DH = Math.round(env.H * env.scale);
  const R = env.canvas(DW, DH);
  R.ctx.drawImage(f.c, 0, 0);
  env.cache.set('bake:paper', { data: R.ctx.getImageData(0, 0, DW, DH).data, DW });
};

export class Only extends Gfx {
  n = 0;
  census: string[] = [];

  constructor(
    main: Ctx,
    env: Env,
    frame: number,
    medium: Medium,
    public keep: (i: number) => boolean,
  ) {
    super(main, env, frame, medium);
  }

  override group(
    kind: 'ink' | 'paint' | 'plain',
    fn: () => void,
    opts: Parameters<Gfx['group']>[2] = {},
  ) {
    const i = this.n++;
    this.census.push(kind);
    if (this.keep(i)) super.group(kind, fn, opts);
  }
}

export const bakePart = (
  env: Env,
  id: string,
  keep: (i: number) => boolean,
  draw: (g: Gfx) => void,
  o: { medium?: Medium; frame?: number } = {},
): Sprite =>
  bake(
    env,
    id,
    (g0) => {
      const g = new Only(g0.main, env, o.frame ?? 0, o.medium ?? PENCIL, keep);
      draw(g);
      g0.drawn = g.drawn;
    },
    o,
  );
