// Interactive Anidoodle hero piece: Bit watches your cursor & reacts to CTA attention.
import type { Env, P } from './core';
import { blit, applyPaper } from './bake';
import {
  attend,
  bakeBit,
  CHEER,
  cheer,
  drawBit2,
  FACE_SHEET,
  idle,
  LOOP,
  meadowSprite,
  restPose,
  SHEETS,
  toSheet,
  type BitPose,
} from './bitRig';
import { attentionOf, centre, clip, reactionSeed, type Discrete, type InputState, type Piece } from './input';

const SHOULDER_S = (side: number) => toSheet([side * 50, -114]);

const pointLift = (d: Discrete, side: number): number => {
  const a = attentionOf(d);
  if (!a || a === 'self' || !d.rects[a]) return 0;
  const c = centre(d.rects[a]);
  const sh = SHOULDER_S(side);
  if ((c[0] - sh[0]) * side <= 0) return 0;
  const phi = (Math.atan2(c[1] - sh[1], (c[0] - sh[0]) * side) * 180) / Math.PI;
  return Math.max(0.2, Math.min(0.6, (62 - phi) / 177));
};

const lookAt = (d: Discrete): P => {
  const a = attentionOf(d);
  if (a && a !== 'self' && d.rects[a]) return centre(d.rects[a]);
  return d.pointer ?? FACE_SHEET;
};

const tri = (u: number) => (u < 0.5 ? u * 2 : 2 - u * 2);

const pose = (t: number, s: InputState): BitPose => {
  const p = restPose();
  const R = s.reduced;
  if (!R) {
    idle(p, t);
    attend(p, s.spring.look as P, s.spring.head as P);
    p.armL = s.spring.armL as number;
    p.armR = s.spring.armR as number;
  }
  const ex = s.spring.excite as number;
  const a = s.attention;
  p.glow += ex * 0.9;
  if (a && a !== 'self') {
    p.brows = 'up';
    p.mouth = a === 'start' ? 'grin' : 'smile';
    if (a === 'tour' && !R) p.tilt += 5 * ex;
  }
  if (s.pressed && s.pressed !== 'self') {
    p.mouth = 'o';
    p.brows = 'up';
    if (!R) p.squash = 0.965;
  }

  const ch = clip(s, 'click:start', CHEER);
  const wave = clip(s, 'click:tour', 64);
  const poke = clip(s, 'click:self', 48);

  if (ch) {
    cheer(p, ch.f, reactionSeed(s, 'click:start'), R);
  } else if (wave) {
    const f = wave.f;
    p.eyes = 'happy';
    p.mouth = 'smile';
    p.brows = 'up';
    p.blush = 1;
    if (!R) {
      p.armR = 0.56 + 0.09 * Math.sin((2 * Math.PI * f) / 16);
      p.tilt = 7 * Math.sin((Math.PI * f) / 64);
      p.look = [2, -1];
    }
  } else if (poke) {
    const f = poke.f;
    p.eyes = 'squint';
    p.mouth = 'grin';
    p.blush = 1;
    p.heart = tri((f % 16) / 16);
    if (!R) {
      p.tilt = 6 * Math.sin((2 * Math.PI * f) / 12) * (1 - f / 48);
      p.squash = 1 - 0.03 * tri((f % 12) / 12);
      p.key += Math.floor(f / 2);
    }
  }

  if (R && (ch || wave || poke)) {
    const c = (ch ?? wave ?? poke)!;
    const len = ch ? CHEER : wave ? 64 : 48;
    p.faceFade = Math.min(1, c.f / 8, (len - c.f) / 8);
  }
  return p;
};

export const mascotHero: Piece = {
  meta: {
    title: 'Bit, watching',
    W: 560,
    H: 560,
    loop: LOOP,
    alt: 'A hand-drawn pencil-and-watercolour wind-up robot in an ice-blue sketchbook meadow who follows your cursor, points to buttons, and cheers when you explore courses.',
  },
  input: {
    springs: {
      look: { omega: 0.3, target: (d) => lookAt(d) },
      head: { omega: 0.11, target: (d) => lookAt(d) },
      armL: { omega: 0.16, target: (d) => pointLift(d, -1) },
      armR: { omega: 0.16, target: (d) => pointLift(d, 1) },
      excite: {
        omega: 0.09,
        target: (d) => {
          const a = attentionOf(d);
          return a && a !== 'self' ? 1 : 0;
        },
      },
    },
  },
  bake: function* (env: Env) {
    yield 'paper';
    applyPaper(env, SHEETS);
    yield 'meadow';
    meadowSprite(env);
    yield* bakeBit(env);
  },
  draw: (ctx, t, env, s) => {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    applyPaper(env, SHEETS);
    blit(ctx, meadowSprite(env));
    drawBit2(ctx, env, pose(t, s));
  },
};
