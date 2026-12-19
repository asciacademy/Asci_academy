// Portable Anidoodle Canvas Core — deterministic, zero-dependency 2D drawing primitives.
// Adapted from N:\Skills_Hub\01_Frontend_and_UI\anidoodle\engine\src\canvas-core\core.ts.

export type P = [number, number];
export type Ctx = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
export type Layer = { canvas: CanvasImageSource & { width: number; height: number }; ctx: Ctx };
export type Env = {
  W: number;
  H: number;
  scale: number;
  canvas(w: number, h: number): Layer;
  cache: Map<string, unknown>;
  root?: boolean;
};

export const rng = (seed: number) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const noiseCache = new Map<number, { perm: Uint16Array; gx: Float32Array; gy: Float32Array }>();
const table = (seed: number) => {
  let t = noiseCache.get(seed);
  if (!t) {
    const r = rng(seed * 7919 + 13);
    const perm = new Uint16Array(512);
    const gx = new Float32Array(256);
    const gy = new Float32Array(256);
    const p = Array.from({ length: 256 }, (_, i) => i);
    for (let i = 255; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      [p[i], p[j]] = [p[j], p[i]];
    }
    for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
    for (let i = 0; i < 256; i++) {
      const a = r() * Math.PI * 2;
      gx[i] = Math.cos(a);
      gy[i] = Math.sin(a);
    }
    t = { perm, gx, gy };
    noiseCache.set(seed, t);
  }
  return t;
};

const noise2 = (seed: number, x: number, y: number, px = 0, py = 0): number => {
  const { perm, gx, gy } = table(seed);
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = x - x0;
  const fy = y - y0;
  const w = (v: number, p: number) => (p > 0 ? ((v % p) + p) % p : v) & 255;
  const g = (ix: number, iy: number, dx: number, dy: number) => {
    const h = perm[perm[w(ix, px)] + w(iy, py)];
    return gx[h] * dx + gy[h] * dy;
  };
  const sx = fx * fx * (3 - 2 * fx);
  const sy = fy * fy * (3 - 2 * fy);
  const a = g(x0, y0, fx, fy);
  const b = g(x0 + 1, y0, fx - 1, fy);
  const c = g(x0, y0 + 1, fx, fy - 1);
  const d = g(x0 + 1, y0 + 1, fx - 1, fy - 1);
  return a + sx * (b - a) + sy * (c + sx * (d - c) - (a + sx * (b - a)));
};

export const fractal = (seed: number, x: number, y: number, fx: number, fy: number, oct: number, tile = 0): number => {
  let sum = 0;
  let amp = 1;
  let px = tile ? Math.max(1, Math.round(fx * tile)) : 0;
  let py = tile ? Math.max(1, Math.round(fy * tile)) : 0;
  let kx = tile ? px / tile : fx;
  let ky = tile ? py / tile : fy;
  for (let o = 0; o < oct; o++) {
    sum += noise2(seed + o * 101, x * kx, y * ky, px, py) * amp;
    amp *= 0.5;
    kx *= 2;
    ky *= 2;
    px *= 2;
    py *= 2;
  }
  return (sum + 1) / 2;
};

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

export const jitter = (pts: P[], amt: number, seed: number): P[] => {
  if (amt <= 0) return pts;
  const r = rng(seed);
  return pts.map(([x, y]) => [x + (r() - 0.5) * 2 * amt, y + (r() - 0.5) * 2 * amt]);
};

export const sample = (pts: P[], closed = false, per = 10): P[] => {
  if (pts.length < 2) return pts;
  const n = pts.length;
  const at = (i: number): P => (closed ? pts[((i % n) + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  const out: P[] = [];
  const segs = closed ? n : n - 1;
  for (let i = 0; i < segs; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let k = 0; k < per; k++) {
      const t = k / per;
      const t2 = t * t;
      const t3 = t2 * t;
      out.push([
        0.5 *
          (2 * p1[0] +
            (-p0[0] + p2[0]) * t +
            (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 +
            (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 *
          (2 * p1[1] +
            (-p0[1] + p2[1]) * t +
            (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 +
            (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
      ]);
    }
  }
  out.push(closed ? out[0] : pts[n - 1]);
  return out;
};

const densify = (s: P[], step: number): P[] => {
  const out: P[] = [s[0]];
  for (let i = 1; i < s.length; i++) {
    const a = s[i - 1];
    const b = s[i];
    const n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
    for (let k = 1; k <= n; k++) {
      out.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]);
    }
  }
  return out;
};

const ribbon = (s0: P[], width: number, seed: number, taper: number, pressure: number, rough = 0): P[] => {
  const s = rough ? densify(s0, 1.5) : s0;
  const a = (seed % 17) * 0.37;
  const b = (seed % 11) * 0.53;
  const L: P[] = [];
  const R: P[] = [];
  const r = rng(seed * 31 + 7);
  for (let i = 0; i < s.length; i++) {
    const t = i / Math.max(1, s.length - 1);
    const p = s[i];
    const q = s[Math.min(s.length - 1, i + 1)];
    const o = s[Math.max(0, i - 1)];
    const dx = q[0] - o[0];
    const dy = q[1] - o[1];
    const len = Math.hypot(dx, dy) || 1;
    const ends = Math.min(1, t / 0.14, (1 - t) / 0.2);
    const tp = 1 - taper + taper * Math.pow(Math.max(0.04, ends), 0.7);
    const pr = Math.max(0.14, 1 - 0.26 * pressure + pressure * (0.3 * Math.sin(t * 5.5 + a) + 0.14 * Math.sin(t * 17 + b)));
    const w = (width * tp * pr) / 2;
    const j1 = (r() - 0.5) * rough;
    const j2 = (r() - 0.5) * rough;
    L.push([p[0] - (dy / len) * (w + j1), p[1] + (dx / len) * (w + j1)]);
    R.push([p[0] + (dy / len) * (w + j2), p[1] - (dx / len) * (w + j2)]);
  }
  return [...L, ...R.reverse()];
};

export const oval = (cx: number, cy: number, rx: number, ry = rx, n = 10, a0 = -1.9): P[] =>
  Array.from({ length: n }, (_, i) => {
    const a = a0 + (i / n) * Math.PI * 2;
    return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry] as P;
  });

export const arc = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n = 6): P[] =>
  Array.from({ length: n }, (_, i) => {
    const a = a0 + (i / (n - 1)) * (a1 - a0);
    return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry] as P;
  });

export const line = (a: P, b: P, bow = 0): P[] => {
  const nx = -(b[1] - a[1]);
  const ny = b[0] - a[0];
  const l = Math.hypot(nx, ny) || 1;
  return [a, [(a[0] + b[0]) / 2 + (nx / l) * bow, (a[1] + b[1]) / 2 + (ny / l) * bow], b];
};

export const turn = (pts: P[], cx: number, cy: number, deg: number): P[] => {
  const a = (deg * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  return pts.map(([x, y]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]);
};

export const heart = (cx: number, cy: number, s: number): P[] =>
  Array.from({ length: 14 }, (_, i) => {
    const t = (i / 14) * Math.PI * 2;
    return [
      cx + s * Math.sin(t) ** 3,
      cy - (s * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))) / 16,
    ] as P;
  });

export const tube = (centre: P[], r0: number, r1 = r0, cap = true): P[] => {
  const c = sample(centre, false, 5);
  const L: P[] = [];
  const R: P[] = [];
  c.forEach((p, i) => {
    const q = c[Math.min(c.length - 1, i + 1)];
    const o = c[Math.max(0, i - 1)];
    const dx = q[0] - o[0];
    const dy = q[1] - o[1];
    const len = Math.hypot(dx, dy) || 1;
    const r = r0 + ((r1 - r0) * i) / (c.length - 1);
    L.push([p[0] - (dy / len) * r, p[1] + (dx / len) * r]);
    R.push([p[0] + (dy / len) * r, p[1] - (dx / len) * r]);
  });
  const e = c[c.length - 1];
  const e0 = c[c.length - 2];
  const ex = e[0] - e0[0];
  const ey = e[1] - e0[1];
  const el = Math.hypot(ex, ey) || 1;
  const tip: P[] = cap ? [[e[0] + (ex / el) * r1, e[1] + (ey / el) * r1]] : [];
  const thin = (a: P[]) => a.filter((_, i) => i % 3 === 0 || i === a.length - 1);
  return [...thin(L), ...tip, ...thin(R).reverse()];
};

const bbox = (s: P[]) => {
  let x0 = 1e9;
  let y0 = 1e9;
  let x1 = -1e9;
  let y1 = -1e9;
  s.forEach(([x, y]) => {
    x0 = Math.min(x0, x);
    y0 = Math.min(y0, y);
    x1 = Math.max(x1, x);
    y1 = Math.max(y1, y);
  });
  return { x0, y0, x1, y1, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
};

const scaled = (s: P[], k: number, dx = 0, dy = 0): P[] => {
  const b = bbox(s);
  return s.map(([x, y]) => [b.cx + (x - b.cx) * k + dx, b.cy + (y - b.cy) * k + dy]);
};

export const displace = (pts: P[], amp: number, freq: number, oct: number, seed: number): P[] =>
  pts.map(([x, y]) => [
    x + (fractal(seed, x, y, freq, freq, oct) - 0.5) * amp,
    y + (fractal(seed + 50, x, y, freq, freq, oct) - 0.5) * amp,
  ]);

const TILE = 512;
type TileSpec = { fx: number; fy?: number; oct: number; seed: number; k?: number; o?: number; gray?: boolean };
export const TILES: Record<string, TileSpec> = {
  pencilTooth: { fx: 1.3, oct: 1, seed: 8, k: -2.0, o: 2.05 },
  washGran: { fx: 0.09, oct: 2, seed: 11, k: -0.45, o: 1.2 },
  paper: { fx: 0.75, oct: 3, seed: 21, gray: true },
  coldpress: { fx: 0.16, oct: 4, seed: 23, gray: true },
};

const tile = (env: Env, kind: string): Layer => {
  const key = `tile:${kind}:${env.scale}`;
  let L = env.cache.get(key) as Layer | undefined;
  if (L) return L;
  const sp = TILES[kind];
  const n = Math.round(TILE * env.scale);
  L = env.canvas(n, n);
  const img = L.ctx.createImageData(n, n);
  const d = img.data;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const lx = x / env.scale;
      const ly = y / env.scale;
      const i = (y * n + x) * 4;
      const v = fractal(sp.seed, lx, ly, sp.fx, sp.fy ?? sp.fx, sp.oct, TILE);
      if (sp.gray) {
        const lin = clamp((v + fractal(sp.seed + 7, lx, ly, sp.fx, sp.fy ?? sp.fx, sp.oct, TILE)) / 2);
        const g = 255 * (lin <= 0.0031308 ? lin * 12.92 : 1.055 * Math.pow(lin, 1 / 2.4) - 0.055);
        d[i] = d[i + 1] = d[i + 2] = g;
        d[i + 3] = 255;
      } else {
        d[i] = d[i + 1] = d[i + 2] = 0;
        d[i + 3] = 255 * clamp((sp.k ?? 1) * v + (sp.o ?? 0));
      }
    }
  }
  L.ctx.putImageData(img, 0, 0);
  env.cache.set(key, L);
  return L;
};

export type Medium = { nib: number; taper: number; pressure: number; retrace: boolean; wobble: number; rough: number };
export const PENCIL: Medium = { nib: 1.45, taper: 1, pressure: 1, retrace: true, wobble: 1, rough: 1.15 };

// Unstop-harmonized graphite & watercolour tints
export const GRAPHITE = '#112C4D';
export const TINT = {
  white: '#FFFFFF',
  blush: '#F6B3CA',
  rose: '#F396B6',
  butter: '#FFD233',
  sky: '#DEEDFC',
  denim: '#0073E6',
  sage: '#9BE6C1',
  lilac: '#D8D1FB',
  peach: '#FCB982',
  glow: '#FFEBA0',
};

type PenOpts = {
  w?: number;
  color?: string;
  seed?: number;
  closed?: boolean;
  wobble?: number;
  boil?: number;
  taper?: number;
  opacity?: number;
  retrace?: boolean;
  progress?: number;
};

export type Rect = [number, number, number, number];
type Tracked = Layer & { dirty?: Rect | null };

export class Gfx {
  drawn: Rect | null = null;
  cur: Ctx;
  private pool: Tracked[] = [];
  private stack: [number, number, number, number][] = [[0, 0, 1, 0]];
  private box: Rect | null = null;

  constructor(
    public main: Ctx,
    public env: Env,
    public frame: number,
    public medium: Medium,
  ) {
    this.cur = main;
    this.base(main);
    const key = `pool:${Math.round(env.W * env.scale)}x${Math.round(env.H * env.scale)}`;
    let pool = env.cache.get(key) as Tracked[] | undefined;
    if (!pool) {
      pool = [];
      env.cache.set(key, pool);
    }
    this.pool = pool;
  }

  private get m() {
    return this.stack[this.stack.length - 1];
  }
  private get DW() {
    return Math.round(this.env.W * this.env.scale);
  }
  private get DH() {
    return Math.round(this.env.H * this.env.scale);
  }

  private base(c: Ctx) {
    const [x, y, s, r] = this.m;
    const k = this.env.scale;
    if (r === 0) {
      c.setTransform(k * s, 0, 0, k * s, k * x, k * y);
      return;
    }
    const co = Math.cos(r);
    const si = Math.sin(r);
    c.setTransform(k * s * co, k * s * si, -k * s * si, k * s * co, k * x, k * y);
  }

  private dev(c: Ctx) {
    c.setTransform(1, 0, 0, 1, 0, 0);
  }

  private clip(r: Rect, pad = 0): Rect {
    return [
      Math.max(0, Math.floor(r[0] - pad)),
      Math.max(0, Math.floor(r[1] - pad)),
      Math.min(this.DW, Math.ceil(r[2] + pad)),
      Math.min(this.DH, Math.ceil(r[3] + pad)),
    ];
  }

  private join(a: Rect | null, b: Rect): Rect {
    return a ? [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])] : b;
  }

  private boxOf(pts: P[], pad: number): Rect {
    const [tx, ty, s, r] = this.m;
    const k = this.env.scale;
    let x0 = 1e9;
    let y0 = 1e9;
    let x1 = -1e9;
    let y1 = -1e9;
    for (const [x, y] of pts) {
      if (x < x0) x0 = x;
      if (y < y0) y0 = y;
      if (x > x1) x1 = x;
      if (y > y1) y1 = y;
    }
    x0 -= pad;
    y0 -= pad;
    x1 += pad;
    y1 += pad;
    if (r === 0) return this.clip([k * (tx + x0 * s), k * (ty + y0 * s), k * (tx + x1 * s), k * (ty + y1 * s)]);
    const co = Math.cos(r);
    const si = Math.sin(r);
    const cs = [
      [x0, y0],
      [x1, y0],
      [x0, y1],
      [x1, y1],
    ];
    let a0 = 1e9;
    let b0 = 1e9;
    let a1 = -1e9;
    let b1 = -1e9;
    for (const [x, y] of cs) {
      const ax = k * (tx + s * (co * x - si * y));
      const by = k * (ty + s * (si * x + co * y));
      if (ax < a0) a0 = ax;
      if (by < b0) b0 = by;
      if (ax > a1) a1 = ax;
      if (by > b1) b1 = by;
    }
    return this.clip([a0, b0, a1, b1]);
  }

  mark(pts: P[], pad = 4) {
    this.box = this.join(this.box, this.boxOf(pts, pad));
  }

  touch(x0: number, y0: number, x1: number, y1: number) {
    this.mark(
      [
        [x0, y0],
        [x1, y1],
      ],
      0,
    );
  }

  layer(): Tracked {
    let L = this.pool.pop();
    if (!L) {
      L = this.env.canvas(this.DW, this.DH) as Tracked;
      L.dirty = null;
    }
    this.dev(L.ctx);
    L.ctx.globalCompositeOperation = 'source-over';
    L.ctx.globalAlpha = 1;
    if (L.dirty) {
      const d = L.dirty;
      L.ctx.clearRect(d[0], d[1], d[2] - d[0], d[3] - d[1]);
      L.dirty = null;
    }
    return L;
  }

  release(L: Tracked, dirty: Rect | null) {
    L.dirty = dirty ? this.join(L.dirty ?? null, dirty) : L.dirty;
    this.pool.push(L);
  }

  push(x: number, y: number, s: number, r = 0) {
    const [px, py, ps, pr] = this.m;
    if (pr === 0) {
      this.stack.push([px + x * ps, py + y * ps, ps * s, r]);
      this.base(this.cur);
      return;
    }
    const co = Math.cos(pr);
    const si = Math.sin(pr);
    this.stack.push([px + ps * (co * x - si * y), py + ps * (si * x + co * y), ps * s, pr + r]);
    this.base(this.cur);
  }

  pop() {
    this.stack.pop();
    this.base(this.cur);
  }

  path(c: Ctx, pts: P[]) {
    c.beginPath();
    pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.closePath();
  }

  soften(L: Tracked, radius: number, r: Rect): Rect {
    const rp = this.clip(r, radius * this.env.scale * 3);
    const steps = Math.max(1, Math.round(Math.log2(Math.max(2, radius * this.env.scale * 1.6))));
    const T = this.layer();
    const U = this.layer();
    let w = rp[2] - rp[0];
    let h = rp[3] - rp[1];
    if (w < 2 || h < 2) {
      this.release(T, null);
      this.release(U, null);
      return rp;
    }
    const sizes: [number, number][] = [[w, h]];
    let src: Tracked = L;
    let sx = rp[0];
    let sy = rp[1];
    let a = T;
    let b = U;
    for (let i = 0; i < steps; i++) {
      const nw = Math.max(1, Math.ceil(w / 2));
      const nh = Math.max(1, Math.ceil(h / 2));
      a.ctx.clearRect(0, 0, nw + 1, nh + 1);
      a.ctx.imageSmoothingEnabled = true;
      a.ctx.drawImage(src.canvas as CanvasImageSource, sx, sy, w, h, 0, 0, nw, nh);
      sizes.push([nw, nh]);
      src = a;
      sx = 0;
      sy = 0;
      w = nw;
      h = nh;
      [a, b] = [b, a];
    }
    for (let i = steps - 1; i >= 1; i--) {
      const [dw, dh] = sizes[i];
      a.ctx.clearRect(0, 0, dw + 1, dh + 1);
      a.ctx.drawImage(src.canvas as CanvasImageSource, 0, 0, w, h, 0, 0, dw, dh);
      src = a;
      w = dw;
      h = dh;
      [a, b] = [b, a];
    }
    this.dev(L.ctx);
    L.ctx.clearRect(rp[0], rp[1], rp[2] - rp[0], rp[3] - rp[1]);
    L.ctx.imageSmoothingEnabled = true;
    L.ctx.drawImage(src.canvas as CanvasImageSource, 0, 0, w, h, rp[0], rp[1], rp[2] - rp[0], rp[3] - rp[1]);
    const used: Rect = [0, 0, sizes[1][0] + 1, sizes[1][1] + 1];
    this.release(T, used);
    this.release(U, used);
    return rp;
  }

  tooth(L: Tracked, kind: string, r: Rect, texK = 1) {
    const c = L.ctx;
    const t = tile(this.env, kind);
    c.save();
    c.setTransform(texK, 0, 0, texK, 0, 0);
    c.globalCompositeOperation = 'destination-in';
    const pat = c.createPattern(t.canvas as CanvasImageSource, 'repeat');
    if (pat) {
      c.fillStyle = pat;
      c.beginPath();
      c.rect(r[0] / texK, r[1] / texK, (r[2] - r[0]) / texK, (r[3] - r[1]) / texK);
      c.clip();
      c.fillRect(r[0] / texK - 1, r[1] / texK - 1, (r[2] - r[0]) / texK + 2, (r[3] - r[1]) / texK + 2);
    }
    c.restore();
  }

  group(
    kind: 'ink' | 'paint' | 'plain',
    fn: () => void,
    opts: { blend?: GlobalCompositeOperation; alpha?: number; off?: P; textures?: string[]; blur?: number } = {},
  ) {
    const L = this.layer();
    const prev = this.cur;
    const outer = this.box;
    this.cur = L.ctx;
    this.box = null;
    this.base(L.ctx);
    fn();
    this.cur = prev;
    if (prev !== this.main) this.base(prev);
    let r: Rect = this.box ?? [0, 0, this.DW, this.DH];
    this.box = outer;
    const k = this.m[2];
    if (kind === 'paint') {
      r = this.soften(L, 0.9 * k, r);
      this.tooth(L, 'washGran', r, k);
    }
    if (kind === 'ink') this.tooth(L, 'pencilTooth', r, k);
    if (opts.blur) r = this.soften(L, opts.blur, r);
    (opts.textures ?? []).forEach((t) => this.tooth(L, t, r));
    const m = this.main;
    const w = r[2] - r[0];
    const h = r[3] - r[1];
    if (w > 0 && h > 0) {
      const ox = Math.round((opts.off?.[0] ?? 0) * this.env.scale);
      const oy = Math.round((opts.off?.[1] ?? 0) * this.env.scale);
      this.drawn = this.join(this.drawn, this.clip([r[0] + ox, r[1] + oy, r[2] + ox, r[3] + oy]));
      m.save();
      this.dev(m);
      m.globalCompositeOperation = opts.blend ?? 'source-over';
      m.globalAlpha = opts.alpha ?? 1;
      m.drawImage(L.canvas as CanvasImageSource, r[0], r[1], w, h, r[0] + ox, r[1] + oy, w, h);
      m.restore();
    }
    this.release(L, r);
  }

  private upTo(s: P[], progress: number): P[] {
    if (progress >= 1) return s;
    const n = (s.length - 1) * progress;
    const i = Math.floor(n);
    const f = n - i;
    const head = s.slice(0, i + 1);
    if (f > 1e-9 && i + 1 < s.length) {
      head.push([s[i][0] + (s[i + 1][0] - s[i][0]) * f, s[i][1] + (s[i + 1][1] - s[i][1]) * f]);
    }
    return head.length > 1 ? head : s.slice(0, 2);
  }

  pen(pts: P[], o: PenOpts = {}) {
    const {
      w = 3.4,
      color = GRAPHITE,
      seed = 1,
      closed = false,
      wobble = 1.1,
      boil = 0.55,
      taper = 1,
      opacity = 0.96,
      retrace = true,
      progress = 1,
    } = o;
    const M = this.medium;
    const b = Math.floor(this.frame / 4);
    const c = this.cur;
    if (progress <= 0) return;
    const ctrl = closed ? [...pts, pts[0], pts[1]] : pts;
    const basePts = jitter(ctrl, wobble * M.wobble, seed);
    const W = w * M.nib;
    const main = ribbon(this.upTo(sample(jitter(basePts, boil, seed * 911 + b)), progress), W, seed, taper * M.taper, M.pressure, M.rough);
    this.mark(main, 2);
    c.fillStyle = color;
    c.globalAlpha = opacity;
    this.path(c, main);
    c.fill();
    if (retrace && M.retrace) {
      const re = ribbon(this.upTo(sample(jitter(basePts, boil + 1.3 * M.wobble, seed * 577 + b)), progress), W * 0.5, seed + 5, 1, M.pressure, M.rough);
      this.mark(re, 2);
      c.globalAlpha = opacity * 0.4;
      this.path(c, re);
      c.fill();
    }
    c.globalAlpha = 1;
  }

  hatch(x: number, y: number, w: number, o: { n?: number; len?: number; angle?: number; color?: string; seed?: number; pw?: number; opacity?: number } = {}) {
    const { n = 8, len = 16, angle = -1.05, color = GRAPHITE, seed = 1, pw = 1.9, opacity = 0.55 } = o;
    const r = rng(seed);
    for (let i = 0; i < n; i++) {
      const px = x + (w * i) / Math.max(1, n - 1) + (r() - 0.5) * 3;
      const l = len * (0.7 + r() * 0.6);
      const a = angle + (r() - 0.5) * 0.18;
      this.pen(
        [
          [px, y],
          [px + Math.cos(a) * l * 0.5, y + Math.sin(a) * l * 0.5],
          [px + Math.cos(a) * l, y + Math.sin(a) * l],
        ],
        { w: pw, color, seed: seed + i, wobble: 0.6, opacity, retrace: false },
      );
    }
  }

  fill(pts: P[], color: string, alpha = 1) {
    const c = this.cur;
    this.mark(pts, 2);
    c.globalAlpha = alpha;
    c.fillStyle = color;
    this.path(c, pts);
    c.fill();
    c.globalAlpha = 1;
  }

  wash(pts: P[], color: string, o: { alpha?: number; seed?: number; dx?: number; dy?: number; shrink?: number; rim?: boolean } = {}) {
    const { alpha = 0.62, seed = 1, dx = 3, dy = 2, shrink = 0.94, rim = true } = o;
    const c = this.cur;
    const s = displace(scaled(sample(jitter(pts, 2.2, seed), true, 8), shrink, dx, dy), 13, 0.022, 3, 5);
    this.mark(s, 5);
    c.globalAlpha = alpha;
    c.fillStyle = color;
    this.path(c, s);
    c.fill();
    if (rim) {
      c.globalAlpha = alpha * 0.55;
      c.strokeStyle = color;
      c.lineWidth = 3.5;
      c.lineJoin = 'round';
      c.stroke();
    }
    c.globalAlpha = 1;
  }

  form(pts: P[], color: string, shade: string, o: { seed?: number; light?: P; alpha?: number; hi?: number[] } = {}) {
    const { seed = 1, light = [-8, -9], alpha = 0.98, hi } = o;
    const s = displace(sample(jitter(pts, 1.2, seed), true, 8), 13, 0.022, 3, 5);
    const k = this.m[2];
    const r = this.boxOf(s, 3);
    this.box = this.join(this.box, r);
    const T = this.layer();
    this.base(T.ctx);
    T.ctx.fillStyle = shade;
    this.path(T.ctx, s);
    T.ctx.fill();
    const U = this.layer();
    this.base(U.ctx);
    U.ctx.fillStyle = color;
    U.ctx.translate(light[0], light[1]);
    this.path(U.ctx, s);
    U.ctx.fill();
    const ru = this.soften(
      U,
      5 * k,
      this.boxOf(
        s.map(([x, y]) => [x + light[0], y + light[1]] as P),
        2,
      ),
    );
    const w = r[2] - r[0];
    const h = r[3] - r[1];
    T.ctx.save();
    this.base(T.ctx);
    this.path(T.ctx, s);
    T.ctx.clip();
    this.dev(T.ctx);
    T.ctx.drawImage(U.canvas as CanvasImageSource, r[0], r[1], w, h, r[0], r[1], w, h);
    this.base(T.ctx);
    T.ctx.translate(light[0] * 2.2, light[1] * 2.2);
    T.ctx.fillStyle = color;
    this.path(T.ctx, s);
    T.ctx.fill();
    if (hi) {
      const V = this.layer();
      this.base(V.ctx);
      V.ctx.fillStyle = '#ffffff';
      V.ctx.globalAlpha = 0.75;
      V.ctx.beginPath();
      V.ctx.ellipse(hi[0], hi[1], hi[2], hi[3], ((hi[4] ?? -30) * Math.PI) / 180, 0, Math.PI * 2);
      V.ctx.fill();
      const m = Math.max(hi[2], hi[3]);
      const rv = this.soften(V, 5 * k, this.boxOf([[hi[0] - m, hi[1] - m], [hi[0] + m, hi[1] + m]], 1));
      this.dev(T.ctx);
      T.ctx.drawImage(V.canvas as CanvasImageSource, rv[0], rv[1], rv[2] - rv[0], rv[3] - rv[1], rv[0], rv[1], rv[2] - rv[0], rv[3] - rv[1]);
      this.release(V, rv);
    }
    T.ctx.restore();
    const c = this.cur;
    c.save();
    this.dev(c);
    c.globalAlpha = alpha;
    c.drawImage(T.canvas as CanvasImageSource, r[0], r[1], w, h, r[0], r[1], w, h);
    c.restore();
    this.base(c);
    this.release(T, r);
    this.release(U, ru);
  }

  glow(cx: number, cy: number, r: number, color: string, opacity: number) {
    const c = this.cur;
    const g = c.createRadialGradient(cx, cy, 0, cx, cy, r * 1.7);
    const a = (v: number) => Math.round(255 * clamp(v * opacity)).toString(16).padStart(2, '0');
    [
      [0, 1],
      [0.35, 0.9],
      [0.6, 0.55],
      [0.8, 0.2],
      [1, 0],
    ].forEach(([t, v]) => g.addColorStop(t, color + a(v)));
    this.touch(cx - r * 1.8, cy - r * 1.8, cx + r * 1.8, cy + r * 1.8);
    c.fillStyle = g;
    c.fillRect(cx - r * 2, cy - r * 2, r * 4, r * 4);
  }

  paper(kind: string, opacity: number) {
    const m = this.main;
    const t = tile(this.env, kind);
    m.save();
    this.dev(m);
    m.globalCompositeOperation = 'multiply';
    m.globalAlpha = opacity;
    const pat = m.createPattern(t.canvas as CanvasImageSource, 'repeat');
    if (pat) {
      m.fillStyle = pat;
      m.fillRect(0, 0, this.DW, this.DH);
    }
    m.restore();
    this.base(m);
  }

  vignette(edge: string) {
    const m = this.main;
    const W = this.env.W;
    const H = this.env.H;
    m.save();
    this.base(m);
    m.translate(W / 2, H * 0.46);
    m.scale(1, H / W);
    const g = m.createRadialGradient(0, 0, 0, 0, 0, W * 0.72);
    g.addColorStop(0, 'rgba(255,255,255,0.08)');
    g.addColorStop(0.45, 'rgba(255,255,255,0)');
    g.addColorStop(1, edge);
    m.fillStyle = g;
    m.fillRect(-W, -H, W * 2, H * 2);
    m.restore();
  }
}
