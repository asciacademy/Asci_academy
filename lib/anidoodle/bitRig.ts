// Rigged Bit sprites + Unstop-themed sketchbook stage background.
import { GRAPHITE, TINT, arc, heart, line, oval, rng, turn, type Ctx, type Env, type Gfx, type P } from './core';
import { bake, bakePart, blit, paperFactor, type Sprite } from './bake';
import { SHADE, drawBit, hand, limb } from './storybook';

export const SHEET = 560;
const X = 272;
const Y = 492;
const S = 2.75 * (SHEET / 1080);
const SEED = 3;
const REST = { look: 0, tilt: 0, lean: 0, handL: [-80, -58] as P, handR: [94, -178] as P };
export const HIP: P = [0, -40];
export const NECK: P = [0, -140];
export const FACE: P = [0, -194];
export const BULB: P = [39, -130 - 200];
export const toSheet = (p: P): P => [X + p[0] * S, Y + p[1] * S];
export const BOIL = 2;
export const KEY_PHASES = 8;
export const ARM_CELS = 16;
export const ARM_MAX = 0.8;

export type M = [number, number, number, number, number, number];
export const I: M = [1, 0, 0, 1, 0, 0];
export const mul = (m: M, n: M): M => [
  m[0] * n[0] + m[2] * n[1],
  m[1] * n[0] + m[3] * n[1],
  m[0] * n[2] + m[2] * n[3],
  m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4],
  m[1] * n[4] + m[3] * n[5] + m[5],
];
export const tr = (x: number, y: number): M => [1, 0, 0, 1, x, y];
export const about = (p: [number, number], deg: number, sx = 1, sy = 1): M => {
  const a = (deg * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  return mul(tr(p[0], p[1]), mul([c * sx, s * sx, -s * sy, c * sy, 0, 0], tr(-p[0], -p[1])));
};
export const apply = (m: M, p: [number, number]): [number, number] => [
  m[0] * p[0] + m[2] * p[1] + m[4],
  m[1] * p[0] + m[3] * p[1] + m[5],
];

export const blitM = (ctx: Ctx, s: Sprite, m: M, alpha = 1) => {
  if (alpha <= 0) return;
  if (m[0] === 1 && m[1] === 0 && m[2] === 0 && m[3] === 1) return blit(ctx, s, m[4], m[5], alpha);
  ctx.setTransform(m[0], m[1], m[2], m[3], m[4], m[5]);
  ctx.globalAlpha = alpha;
  ctx.drawImage(s.c, s.x, s.y);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
};

const glowSprite = (env: Env) =>
  bake(env, 'bit:glow', (g) => {
    const c = toSheet(BULB);
    const r = 46 * S * 1.2;
    g.group('plain', () => {
      g.touch(c[0] - r * 2, c[1] - r * 2, c[0] + r * 2, c[1] + r * 2);
      g.glow(c[0], c[1], r, TINT.glow, 1);
    });
  });

const headLayer = (env: Env, w: number, h: number) => {
  const key = `bit:headLayer:${w}x${h}`;
  let L = env.cache.get(key) as ReturnType<Env['canvas']> | undefined;
  if (!L) {
    L = env.canvas(w, h);
    env.cache.set(key, L);
  }
  return L;
};

const dev = (env: Env, p: P): [number, number] => {
  const q = toSheet(p);
  return [q[0] * env.scale, q[1] * env.scale];
};

const part = (env: Env, name: string, groups: number[], v: number, frame = v * 4) =>
  bakePart(
    env,
    `bit:${name}:${v}`,
    (i) => groups.includes(i),
    (g) => {
      g.push(X, Y, S);
      drawBit(g, frame, SEED, REST);
      g.pop();
    },
    { frame },
  );

export const LEGS = [0, 3, 4, 5, 6, 7, 8];
export const KEY = [1, 2];
export const BODY = [17, 18, 19, 20];
export const HEAD = [22, 23, 24, 25];
export const BLUSH = [26];

const legs = (env: Env, v: number) => part(env, 'legs', LEGS, v);
const body = (env: Env, v: number) => part(env, 'body', BODY, v);
const head = (env: Env, v: number) => part(env, 'head', HEAD, v);
const blush = (env: Env) => part(env, 'blush', BLUSH, 0);
const key = (env: Env, i: number) => part(env, `key${i}`, KEY, 0, (i * Math.PI) / KEY_PHASES / 0.22);

const SHOULDER = (side: number): P => [side * 50, -114];
const armAngle = (u: number) => 62 - 177 * u;
const armLen = (u: number) => 64 + 12 * Math.min(1, u / 0.66);
export const handAt = (side: number, u: number): P => {
  const a = (armAngle(u) * Math.PI) / 180;
  const L = armLen(u);
  const s = SHOULDER(side);
  return [s[0] + side * Math.cos(a) * L, s[1] + Math.sin(a) * L];
};
export const armCel = (u: number) => Math.max(0, Math.min(ARM_CELS - 1, Math.round((u / ARM_MAX) * (ARM_CELS - 1))));

const arm = (env: Env, side: number, cel: number) =>
  bake(env, `bit:arm:${side}:${cel}`, (g) => {
    const u = (cel / (ARM_CELS - 1)) * ARM_MAX;
    const s = SHOULDER(side);
    const h = handAt(side, u);
    const bend = side * 14;
    const mid = line(s, h, bend)[1];
    g.push(X, Y, S);
    limb(g, s, h, bend, 7.5, SEED + (side < 0 ? 40 : 50));
    hand(g, h, Math.atan2(h[1] - mid[1], h[0] - mid[0]), u < 0.16 ? 'rest' : 'open', SEED + (side < 0 ? 60 : 80));
    g.pop();
  });

const GAP = 31;
const FS = SEED + 170;
const eyeC = (s: number): P => [FACE[0] + s * GAP, FACE[1] + (s > 0 ? -1 : 0)];
const face = (env: Env, name: string, draw: (g: Gfx) => void) =>
  bake(env, `bit:face:${name}`, (g) => {
    g.push(X, Y, S);
    draw(g);
    g.pop();
  });

const eye = (env: Env, s: number) =>
  face(env, `eye${s}`, (g) =>
    g.group('ink', () => {
      const c = eyeC(s);
      const k = g.cur;
      g.touch(c[0] - 13, c[1] - 13, c[0] + 13, c[1] + 13);
      k.fillStyle = GRAPHITE;
      k.beginPath();
      k.ellipse(c[0], c[1], 8.4, 10.8, 0, 0, Math.PI * 2);
      k.fill();
      k.fillStyle = '#FFFFFF';
      k.beginPath();
      k.arc(c[0] - 2.6, c[1] - 3.8, 3.3, 0, Math.PI * 2);
      k.fill();
      k.globalAlpha = 0.85;
      k.beginPath();
      k.arc(c[0] + 2.8, c[1] + 3.6, 1.5, 0, Math.PI * 2);
      k.fill();
      k.globalAlpha = 1;
    }),
  );

export type Eyes = 'open' | 'happy' | 'shut' | 'blink' | 'squint';
const lids = (env: Env, kind: Exclude<Eyes, 'open'>, s: number) =>
  face(env, `lid-${kind}${s}`, (g) =>
    g.group('ink', () => {
      const [x, y] = eyeC(s);
      const o = { w: 2.6, seed: FS + 40 + s, wobble: 0.3, boil: 0.25, taper: 0.5 };
      if (kind === 'happy') g.pen(arc(x, y + 4, 9, 8, 1.1 * Math.PI, 1.9 * Math.PI, 6), o);
      if (kind === 'blink') g.pen(arc(x, y - 3, 9, 4, 0.12 * Math.PI, 0.88 * Math.PI, 5), o);
      if (kind === 'shut') g.pen([[x - 8 * s, y - 7], [x + 5 * s, y], [x - 8 * s, y + 7]], { ...o, w: 2.9 });
      if (kind === 'squint') g.pen(arc(x, y + 1, 9, 5, 1.08 * Math.PI, 1.92 * Math.PI, 5), { ...o, w: 3 });
    }),
  );

export type Brows = 'neutral' | 'up' | 'worried' | 'none';
const brow = (env: Env, kind: Exclude<Brows, 'none'>, s: number) =>
  face(env, `brow-${kind}${s}`, (g) =>
    g.group('ink', () => {
      const [x, y] = eyeC(s);
      const lift = kind === 'up' ? -6 : kind === 'worried' ? -3 : 0;
      const pts = arc(x, y - 13 + lift, 10, 6, 1.25 * Math.PI, 1.75 * Math.PI, 4);
      g.pen(kind === 'worried' ? turn(pts, x, y - 13 + lift, s * 16) : pts, {
        w: 2.1,
        seed: FS + 14 + (s > 0 ? 1 : 0),
        wobble: 0.3,
        opacity: kind === 'neutral' ? 0.55 : 0.75,
        retrace: false,
      });
    }),
  );

export type Mouth = 'smile' | 'grin' | 'o' | 'wobble' | 'flat';
const mouth = (env: Env, kind: Mouth) =>
  face(env, `mouth-${kind}`, (g) => {
    const [x, y] = [FACE[0], FACE[1] + 20];
    const o = { w: 2.9, seed: FS + 20, wobble: 0.3, boil: 0.3 };
    if (kind === 'grin') {
      const lip: P[] = [
        [x - 13, y - 3], [x - 6, y - 4], [x, y - 4], [x + 6, y - 4], [x + 13, y - 3],
      ];
      const cup: P[] = [...lip, ...arc(x, y - 3, 13, 12, 0.05 * Math.PI, 0.95 * Math.PI, 9)];
      g.group('paint', () => {
        g.fill(cup, '#5b3a44', 0.92);
        g.wash(oval(x + 1, y + 5, 7, 4, 8), TINT.blush, { alpha: 0.9, seed: FS + 23, dx: 0, dy: 0, shrink: 1, rim: false });
      });
      g.group('ink', () => g.pen(cup, { ...o, closed: true, w: 2.6, taper: 0.4 }));
    } else {
      g.group('ink', () => {
        if (kind === 'smile') g.pen(arc(x, y, 9, 8, 0.12 * Math.PI, 0.88 * Math.PI, 6), o);
        if (kind === 'o') g.pen(oval(x, y + 3, 5.5, 6.5, 8), { ...o, closed: true, w: 2.6, taper: 0.4 });
        if (kind === 'wobble') g.pen([[x - 10, y + 5], [x - 5, y + 2], [x, y + 5], [x + 5, y + 2], [x + 10, y + 5]], { ...o, w: 2.5 });
        if (kind === 'flat') g.pen(line([x - 7, y + 4], [x + 7, y + 3], 0.5), o);
      });
    }
  });

const cheeks = (env: Env) =>
  face(env, 'cheeks', (g) =>
    g.group('ink', () =>
      [-1, 1].forEach((s) => {
        const c: P = [FACE[0] + s * (GAP + 22) - 7, FACE[1] + 17];
        g.hatch(c[0], c[1], 13, { n: 3, len: 9, color: TINT.blush, pw: 2.6, opacity: 0.9, seed: FS + 30 + s });
      }),
    ),
  );

const HEART: P = [0, -86 - 13];
const BIG = 1.25;
const heartBig = (env: Env) =>
  face(env, 'heart', (g) => {
    g.group('paint', () =>
      g.wash(heart(HEART[0], HEART[1], 10 * BIG), TINT.blush, { alpha: 0.95, seed: SEED + 102, dx: 0, dy: 0, shrink: 1, rim: false }),
    );
    g.group('ink', () =>
      g.pen(heart(HEART[0], HEART[1], 10 * BIG), { closed: true, w: 1.9 * BIG, color: '#E9407A', seed: SEED + 113, wobble: 0.3, taper: 0.4 }),
    );
  });

export const TWINKLE_AT = (v: number): P => [-140 + v * 60, -60];
export const twinkle = (env: Env, v: number) =>
  bake(env, `bit:twinkle:${v}`, (g) => {
    const c: P = TWINKLE_AT(v);
    g.push(X, Y, S);
    g.group('paint', () =>
      g.wash(oval(c[0], c[1], 11, 11, 7), TINT.butter, { alpha: 0.9, seed: 900 + v, dx: 0, dy: 0, shrink: 1, rim: false }),
    );
    g.group('ink', () =>
      [0, 1, 2, 3].forEach((i) => {
        const a = (i * Math.PI) / 2 + v * 0.4;
        const r0 = 15;
        const r1 = 34 + (i % 2) * 10;
        g.pen(line([c[0] + Math.cos(a) * r0, c[1] + Math.sin(a) * r0], [c[0] + Math.cos(a) * r1, c[1] + Math.sin(a) * r1]), {
          w: 3,
          seed: 910 + v * 4 + i,
          wobble: 0.3,
          retrace: false,
        });
      }),
    );
    g.pop();
  });

export type BitPose = {
  off: P;
  bob: number;
  squash: number;
  lean: number;
  headOff: P;
  tilt: number;
  look: P;
  armL: number;
  armR: number;
  eyes: Eyes;
  eyesR?: Eyes;
  blink: number;
  brows: Brows;
  mouth: Mouth;
  blush: number;
  glow: number;
  heart: number;
  key: number;
  boil: number;
  twinkles?: { at: P; k: number; a: number; v: number }[];
  faceFade?: number;
};

export const restPose = (): BitPose => ({
  off: [0, 0],
  bob: 0,
  squash: 1,
  lean: 0,
  headOff: [0, 0],
  tilt: 0,
  look: [0, 0],
  armL: 0,
  armR: 0,
  eyes: 'open',
  blink: 0,
  brows: 'neutral',
  mouth: 'smile',
  blush: 0.8,
  glow: 1,
  heart: 0,
  key: 0,
  boil: 0,
});

export const drawBit2 = (ctx: Ctx, env: Env, p: BitPose) => {
  const k = S * env.scale;
  const v = ((p.boil % BOIL) + BOIL) % BOIL;
  const F = mul(tr(Math.round(p.off[0] * k), Math.round(p.off[1] * k)), about(dev(env, [0, 0]), 0, 1, p.squash));
  const U = mul(F, tr(Math.round(p.lean * 1.2 * k), Math.round(p.bob * k)));
  const H = mul(U, mul(tr(p.headOff[0] * k, p.headOff[1] * k), about(dev(env, NECK), p.tilt)));
  const snap = (m: M): M =>
    m[0] === 1 && m[1] === 0 && m[2] === 0 && m[3] === 1 ? [1, 0, 0, 1, Math.round(m[4]), Math.round(m[5])] : m;

  blitM(ctx, legs(env, v), snap(F));
  blitM(ctx, key(env, ((p.key % KEY_PHASES) + KEY_PHASES) % KEY_PHASES), snap(U));
  blitM(ctx, arm(env, -1, armCel(p.armL)), snap(U));
  blitM(ctx, arm(env, 1, armCel(p.armR)), snap(U));
  blitM(ctx, body(env, v), snap(U));
  if (p.heart > 0) {
    const c = dev(env, HEART);
    const s = 1 / BIG + (1 - 1 / BIG) * Math.min(1, p.heart);
    blitM(ctx, heartBig(env), mul(U, about(c, 0, s, s)));
  }

  const b = apply(H, dev(env, BULB));
  const op = Math.min(1, 0.56 * p.glow);
  const gs = glowSprite(env);
  if (op > 0.01) blit(ctx, gs, Math.round(b[0] - (gs.x + gs.w / 2)), Math.round(b[1] - (gs.y + gs.h / 2)), op);

  const hs = head(env, v);
  const bx = hs.x - Math.round(12 * k);
  const by = hs.y - Math.round(8 * k);
  const bw = hs.w + Math.round(24 * k);
  const bh = hs.h + Math.round(16 * k);
  const HL = headLayer(env, bw, bh);
  const outer = ctx;

  HL.ctx.setTransform(1, 0, 0, 1, 0, 0);
  HL.ctx.globalAlpha = 1;
  HL.ctx.globalCompositeOperation = 'source-over';
  HL.ctx.clearRect(0, 0, bw, bh);

  const hctx = HL.ctx;
  const B0 = tr(-bx, -by);
  blitM(hctx, hs, B0);

  const Fc = snap(mul(B0, tr(p.look[0] * 0.45 * k, p.look[1] * 0.35 * k)));
  const Fe = snap(mul(B0, tr(p.look[0] * k, p.look[1] * k)));
  const faceOf = (q: Pick<BitPose, 'eyes' | 'eyesR' | 'blink' | 'brows' | 'mouth' | 'blush'>, al: number) => {
    if (al <= 0) return;
    blitM(hctx, blush(env), Fc, q.blush * al);
    if (q.blush > 0.9) blitM(hctx, cheeks(env), Fc, Math.min(1, (q.blush - 0.9) * 10) * al);
    [-1, 1].forEach((s) => {
      const e = s > 0 && q.eyesR ? q.eyesR : q.eyes;
      if (e === 'open') {
        const bl = Math.max(0, Math.min(1, q.blink));
        if (bl < 0.85) {
          const c = apply(Fe, dev(env, eyeC(s)));
          blitM(hctx, eye(env, s), mul(about(c, 0, 1, 1 - bl * 0.9), Fe), al);
        } else {
          blitM(hctx, lids(env, 'blink', s), Fc, al);
        }
      } else {
        blitM(hctx, lids(env, e, s), Fc, al);
      }
      if (q.brows !== 'none') blitM(hctx, brow(env, q.brows, s), Fc, al);
    });
    blitM(hctx, mouth(env, q.mouth), Fc, al);
  };

  if (p.faceFade !== undefined) {
    const a = Math.max(0, Math.min(1, p.faceFade));
    faceOf({ eyes: 'open', blink: 0, brows: 'neutral', mouth: 'smile', blush: 0.8 }, 1 - a);
    faceOf(p, a);
  } else {
    faceOf(p, 1);
  }
  blitM(outer, { c: HL.canvas as CanvasImageSource, x: bx, y: by, w: bw, h: bh }, snap(H));
  (p.twinkles ?? []).forEach((t) => {
    const tv = t.v % 3;
    const c = dev(env, TWINKLE_AT(tv));
    blitM(
      ctx,
      twinkle(env, tv),
      mul(tr(t.at[0] * env.scale - c[0], t.at[1] * env.scale - c[1]), about(c, t.v * 17, t.k, t.k)),
      t.a,
    );
  });
};

export function* bakeBit(env: Env): Generator<string> {
  yield 'legs';
  legs(env, 0);
  yield 'key';
  key(env, 0);
  yield 'arms';
  arm(env, -1, 0);
  arm(env, 1, 0);
  yield 'body';
  body(env, 0);
  yield 'head';
  head(env, 0);
  yield 'face';
  blush(env);
  cheeks(env);
  [-1, 1].forEach((s) => {
    eye(env, s);
    brow(env, 'neutral', s);
  });
  mouth(env, 'smile');
  for (let v = 1; v < BOIL; v++) {
    yield `boil${v}`;
    legs(env, v);
    body(env, v);
    head(env, v);
  }
  for (let i = 1; i < KEY_PHASES; i++) {
    yield `key${i}`;
    key(env, i);
  }
  for (let c = 1; c < ARM_CELS; c++) {
    yield `arm${c}`;
    arm(env, -1, c);
    arm(env, 1, c);
  }
  yield 'expressions';
  [-1, 1].forEach((s) => {
    (['happy', 'blink', 'shut', 'squint'] as const).forEach((l) => lids(env, l, s));
    (['up', 'worried'] as const).forEach((b) => brow(env, b, s));
  });
  (['grin', 'o', 'wobble', 'flat'] as const).forEach((m) => mouth(env, m));
  heartBig(env);
  [0, 1, 2].forEach((v) => twinkle(env, v));
}

// Crisp Unstop ice-blue & gold sketchbook backdrop with watercolour washes and pencil construction marks.
export const meadow = (g: Gfx) => {
  const ctx = g.main;
  const env = g.env;
  ctx.setTransform(env.scale, 0, 0, env.scale, 0, 0);
  ctx.fillStyle = '#F2F8FE';
  ctx.fillRect(0, 0, env.W, env.H);

  g.group('paint', () => {
    g.wash(
      [
        [36, 40], [170, 32], [300, 38], [430, 30], [522, 40], [528, 170],
        [520, 300], [526, 430], [518, 488], [400, 480], [280, 490], [150, 482],
        [42, 490], [34, 380], [42, 250], [36, 130],
      ],
      '#DEEDFC',
      { alpha: 0.72, seed: 2 },
    );
    g.wash(oval(158, 146, 146, 102, 9), '#BFDCF9', { alpha: 0.35, seed: 3 });
    g.wash(oval(420, 324, 120, 148, 9), '#EBE7FD', { alpha: 0.52, seed: 4 });
    g.wash(oval(318, 96, 82, 70, 8), '#FFEBA0', { alpha: 0.58, seed: 5 });
    g.wash([[34, 470], [150, 452], [300, 460], [430, 450], [530, 466], [524, 530], [300, 538], [44, 530]], '#9BE6C1', { alpha: 0.56, seed: 6 });
    g.wash([[60, 486], [200, 474], [330, 480], [330, 500], [190, 506], [70, 504]], '#50D493', { alpha: 0.25, seed: 7 });
    g.wash(oval(292, 494, 124, 13, 10), '#C1B6F8', { alpha: 0.45, seed: 8 });
  });

  g.group('ink', () => {
    const U = '#789AC3';
    g.pen(turn(oval(300, 214, 128, 104, 12), 300, 214, 6), { closed: true, w: 1.4, color: U, seed: 9, opacity: 0.4, wobble: 2 });
    g.pen(oval(292, 392, 86, 92, 10), { closed: true, w: 1.4, color: U, seed: 10, opacity: 0.36, wobble: 2 });
    g.pen([[318, 96], [300, 214], [288, 400], [286, 500]], { w: 1.3, color: U, seed: 11, opacity: 0.36 });
    g.pen([[170, 232], [300, 214], [432, 196]], { w: 1.3, color: U, seed: 12, opacity: 0.34 });
    g.pen([[36, 470], [150, 454], [300, 461], [430, 452], [530, 468]], { w: 2, seed: 13, opacity: 0.5 });
    [[66, 0], [84, 1], [104, 0], [128, 1], [430, 0], [452, 1], [474, 0], [500, 1]].forEach(([x, k], i) =>
      g.pen([[x, 472], [x + (k ? 5 : -4), 456 - (i % 3) * 4], [x + (k ? 9 : -8), 444 - (i % 3) * 5]], {
        w: 1.9,
        color: '#049A51',
        seed: 20 + i,
        retrace: false,
      }),
    );
    [[176, 512, 9, 5], [396, 516, 11, 6], [232, 524, 6, 4]].forEach(([x, y, a, b], i) =>
      g.pen(oval(x, y, a, b, 7), { closed: true, w: 1.6, seed: 40 + i, opacity: 0.55 }),
    );
  });

  (
    [
      [64, 440, '#F396B6', 50],
      [488, 430, '#AA9AF6', 60],
      [446, 452, '#73B2F1', 70],
      [98, 462, '#FFD233', 80],
    ] as [number, number, string, number][]
  ).forEach(([x, y, c, seed]) => {
    g.group('paint', () => {
      const flat = { dx: 3, dy: 2, shrink: 0.94, rim: true };
      [0, 1, 2, 3, 4].forEach((i) =>
        g.wash(oval(x + Math.cos(i * 1.256 + 0.4) * 9, y + Math.sin(i * 1.256 + 0.4) * 9, 7.5, 7.5, 6), c, {
          alpha: 0.88,
          seed: seed + i,
          ...flat,
        }),
      );
      g.wash(oval(x, y, 3.4, 3.4, 5), TINT.butter, { alpha: 0.95, seed: seed + 6, ...flat });
    });
    g.group('ink', () => {
      g.pen([[x, y + 9], [x + 2, y + 24], [x - 1, y + 40]], { w: 1.8, color: '#049A51', seed: seed + 7, retrace: false });
      g.pen(oval(x, y, 16, 16, 9), { closed: true, w: 1.5, seed: seed + 8, opacity: 0.5, wobble: 2 });
    });
  });

  splatter(g);
  g.vignette('rgba(17,44,77,0.08)');
};

export const splatter = (g: Gfx) =>
  g.group('paint', () => {
    const c = g.cur;
    (
      [
        [5, 22, [50, 60, 510, 470], '#73B2F1', 3],
        [8, 12, [60, 380, 500, 520], '#2ACA7C', 2.6],
      ] as [number, number, number[], string, number][]
    ).forEach(([sd, n, box, col, rmax]) => {
      const r = rng(sd);
      for (let i = 0; i < n; i++) {
        const x = box[0] + r() * (box[2] - box[0]);
        const y = box[1] + r() * (box[3] - box[1]);
        const k = r();
        g.touch(x - 5, y - 5, x + 5, y + 5);
        c.globalAlpha = 0.45 * (0.5 + r() * 0.5);
        c.fillStyle = col;
        c.beginPath();
        c.arc(x, y, 0.5 + k * k * rmax, 0, Math.PI * 2);
        c.fill();
      }
      c.globalAlpha = 1;
    });
  });

export const LOOP = 480;
const tri = (u: number) => (u < 0.5 ? u * 2 : 2 - u * 2);
export const FACE_SHEET = toSheet(FACE);

export const idle = (p: BitPose, t: number) => {
  const lt = t % LOOP;
  p.key = Math.floor(t / 4);
  p.boil = Math.floor(t / 8);
  p.bob = -1.2 * Math.sin((2 * Math.PI * t) / 120);
  p.glow = 1 + 0.25 * Math.sin((2 * Math.PI * t) / 60);
  const b = lt >= 100 && lt < 108 ? (lt - 100) / 8 : lt >= 330 && lt < 338 ? (lt - 330) / 8 : -1;
  if (b >= 0) p.blink = tri(b);
};

export const attend = (p: BitPose, look: P, head: P) => {
  const gz = gazeAt(FACE_SHEET, look, 6 * S, 160);
  const hg = gazeAt(FACE_SHEET, head, 1, 260);
  p.look = [gz[0] / S, Math.max(-4, Math.min(4, gz[1] / S))];
  p.headOff = [hg[0] * 5, hg[1] * 3];
  p.tilt = hg[0] * 4;
  p.lean = hg[0] * 2;
};

const gazeAt = (eye: P, at: P, reach: number, near: number): P => {
  const dx = at[0] - eye[0];
  const dy = at[1] - eye[1];
  const d = Math.hypot(dx, dy);
  if (d < 1e-6) return [0, 0];
  const k = reach * Math.tanh(d / near);
  return [(dx / d) * k, (dy / d) * k];
};

export const CHEER = 72;
export const cheer = (p: BitPose, f: number, seed: number, reduced: boolean) => {
  p.eyes = 'happy';
  p.mouth = 'grin';
  p.brows = 'up';
  p.blush = 1;
  p.heart = tri((f % 18) / 18);
  if (reduced) return;
  p.squash = f < 6 ? 1 - 0.05 * (f / 6) : f >= 30 && f < 38 ? 1 - 0.05 * tri((f - 30) / 8) : 1;
  if (f >= 6 && f < 30) p.off = [0, -24 * Math.sin((Math.PI * (f - 6)) / 24)];
  p.armL = Math.min(ARM_MAX, 0.6 + 0.07 * Math.sin((2 * Math.PI * f) / 12));
  p.armR = Math.min(ARM_MAX, 0.6 + 0.07 * Math.sin((2 * Math.PI * (f + 3)) / 12));
  p.key += f;
  p.look = [0, -2];
  p.headOff = [0, -2];
  p.tilt = 0;
  p.lean = 0;
  const r = rng(seed);
  p.twinkles = [];
  for (let i = 0; i < 7; i++) {
    const side = i % 2 ? 1 : -1;
    const ang = -Math.PI * (0.5 + side * (0.12 + 0.36 * r()));
    const dist = 175 + r() * 60;
    const f0 = 6 + i * 3;
    const u = f - f0;
    if (u < 0) continue;
    const at: P = [
      FACE_SHEET[0] + Math.cos(ang) * dist,
      FACE_SHEET[1] + 60 + Math.sin(ang) * dist * 0.8,
    ];
    p.twinkles.push({
      at,
      k: Math.min(1, 0.45 + u / 10),
      a: Math.max(0, Math.min(1, (CHEER - f) / 14)),
      v: i,
    });
  }
};

export const meadowSprite = (env: Env) => bake(env, 'meadow:unstop', (g) => meadow(g), { full: true });
export const SHEETS: [string, number][] = [
  ['paper', 0.1],
  ['coldpress', 0.16],
];
