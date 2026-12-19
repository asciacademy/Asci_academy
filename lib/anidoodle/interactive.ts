// Interactive Anidoodle DOM host: turns pointer, focus, press, and scroll into a deterministic InputLog.
import type { Ctx, Env, Layer } from './core';
import { HZ, stateAt, type InputEvent, type InputLog, type Piece } from './input';

export type MountOptions = {
  root?: ParentNode;
  maxScale?: number;
  reducedMotion?: 'auto' | boolean;
  onStatusChange?: (paused: boolean) => void;
};

export type Controller = {
  el: HTMLElement;
  canvas: HTMLCanvasElement;
  pause(): void;
  play(): void;
  readonly paused: boolean;
  poke(): void;
  destroy(): void;
};

const surfaceFor = () => (w: number, h: number): Layer => {
  const c =
    typeof OffscreenCanvas !== 'undefined'
      ? new OffscreenCanvas(w, h)
      : Object.assign(document.createElement('canvas'), { width: w, height: h });
  return { canvas: c, ctx: c.getContext('2d') as Ctx };
};

const newEnv = (piece: Piece, scale: number): Env => ({
  W: piece.meta.W,
  H: piece.meta.H,
  scale,
  cache: new Map(),
  canvas: surfaceFor(),
});

const q = (v: number, step: number) => Math.round(v / step) * step;

export function mountAnidoodle(
  el: HTMLElement,
  canvas: HTMLCanvasElement,
  piece: Piece,
  opts: MountOptions = {},
): Controller {
  const { W, H } = piece.meta;
  const root = opts.root ?? document;
  const clock = () => performance.now();
  const ctx = canvas.getContext('2d', { alpha: false }) as CanvasRenderingContext2D;

  const log: InputLog = [];
  let t0 = 0;
  let started = false;
  let paused = false;
  let pausedAt = 0;
  let pausedTotal = 0;
  let lastDrawn = -1;
  let destroyed = false;

  const clockTick = () => (started ? Math.floor(((paused ? pausedAt : clock()) - t0 - pausedTotal) * HZ / 1000) : 0);
  const push = (e: Omit<InputEvent, 'tick'>) => {
    const ev: InputEvent = { tick: Math.max(lastDrawn + 1, clockTick()), ...e };
    const last = log[log.length - 1];
    const merge =
      last &&
      last.tick === ev.tick &&
      last.type === ev.type &&
      last.target === ev.target &&
      (ev.type === 'move' || ev.type === 'rect' || ev.type === 'view');
    if (merge) log[log.length - 1] = ev;
    else log.push(ev);
    wake();
  };

  const box = () => canvas.getBoundingClientRect();
  const toPiece = (cx: number, cy: number, r = box()): [number, number] => [
    q(((cx - r.left) * W) / (r.width || 1), 0.25),
    q(((cy - r.top) * H) / (r.height || 1), 0.25),
  ];

  const targets = new Map<Element, string>();
  const rects = new Map<string, string>();
  const scan = () => {
    targets.clear();
    root.querySelectorAll('[data-anidoodle]').forEach((t) => {
      targets.set(t, t.getAttribute('data-anidoodle') || 'target');
    });
  };
  const nameOf = (t: EventTarget | null) => {
    for (let n = t as Element | null; n; n = n.parentElement) {
      const k = targets.get(n);
      if (k) return { el: n, name: k };
    }
    return null;
  };

  const poll = () => {
    const r = box();
    if (!r.width) return;
    targets.forEach((name, t) => {
      const b = t.getBoundingClientRect();
      const [x, y] = toPiece(b.left, b.top, r);
      const [x1, y1] = toPiece(b.right, b.bottom, r);
      const k = `${x},${y},${x1},${y1}`;
      if (rects.get(name) !== k) {
        rects.set(name, k);
        push({ type: 'rect', target: name, x, y, w: x1 - x, h: y1 - y });
      }
    });
  };

  const maxScale = opts.maxScale ?? 2;
  const wantScale = () => {
    const w = box().width || W;
    return Math.max(0.5, Math.min(maxScale, q((w * (window.devicePixelRatio || 1)) / W, 0.25)));
  };

  let env = newEnv(piece, wantScale());
  let pending: { env: Env; gen: Iterator<unknown> } | null = null;
  const size = (e: Env) => {
    canvas.width = Math.round(W * e.scale);
    canvas.height = Math.round(H * e.scale);
  };
  const step = (gen: Iterator<unknown>, budget: number) => {
    const t = performance.now();
    while (performance.now() - t < budget) if (gen.next().done) return true;
    return false;
  };

  let rescaleTimer = 0;
  const rescale = () => {
    const s = wantScale();
    if ((s === env.scale && !pending) || pending?.env.scale === s) return;
    clearTimeout(rescaleTimer);
    rescaleTimer = window.setTimeout(() => {
      if (s === env.scale) {
        pending = null;
        return;
      }
      const e = newEnv(piece, s);
      pending = { env: e, gen: (piece.bake?.(e) ?? [])[Symbol.iterator]() };
      wake();
    }, 180);
  };

  const draw = (tick: number) => {
    const s = stateAt(tick, log, piece.input);
    piece.draw(ctx, tick, env, s);
    lastDrawn = tick;
  };

  let raf = 0;
  let visible = true;
  let polls = 0;
  const running = () => started && !paused && visible && !destroyed && document.visibilityState === 'visible';
  const loop = () => {
    raf = 0;
    if (destroyed) return;
    if (pending && step(pending.gen, 6)) {
      env = pending.env;
      pending = null;
      size(env);
      push({ type: 'view', value: env.scale });
      draw(Math.max(lastDrawn, clockTick()));
    }
    if (++polls % 30 === 0) {
      poll();
      rescale();
    }
    const tick = clockTick();
    if (tick > lastDrawn) draw(tick);
    if (running() || pending) raf = requestAnimationFrame(loop);
  };
  const wake = () => {
    if (!raf && (running() || pending)) raf = requestAnimationFrame(loop);
  };

  const offs: (() => void)[] = [];
  const on = <K extends keyof WindowEventMap>(
    t: EventTarget,
    type: K | string,
    fn: (e: Event) => void,
    o: AddEventListenerOptions = { passive: true },
  ) => {
    t.addEventListener(type, fn, o);
    offs.push(() => t.removeEventListener(type, fn, o));
  };

  let pressed: Element | null = null;
  let hovered: Element | null = null;

  on(window, 'pointermove', (e) => {
    const p = e as PointerEvent;
    const [x, y] = toPiece(p.clientX, p.clientY);
    push({ type: 'move', x, y, value: p.pointerType || 'mouse' });
  });
  on(document, 'pointerout', (e) => {
    if (!(e as PointerEvent).relatedTarget) push({ type: 'leave' });
  });
  on(window, 'blur', () => push({ type: 'leave' }));
  on(window, 'pointerover', (e) => {
    const h = nameOf(e.target);
    if (h?.el === hovered) return;
    if (hovered) push({ type: 'exit', target: targets.get(hovered) });
    hovered = h?.el ?? null;
    if (h) push({ type: 'enter', target: h.name });
  });
  on(window, 'pointerdown', (e) => {
    const p = e as PointerEvent;
    if (p.pointerType !== 'mouse') {
      const [x, y] = toPiece(p.clientX, p.clientY);
      push({ type: 'move', x, y, value: p.pointerType });
    }
    const h = nameOf(e.target);
    const self = e.target === canvas;
    if (!h && !self) return;
    pressed = h?.el ?? canvas;
    push({ type: 'down', target: h?.name ?? 'self' });
  });
  on(window, 'pointerup', (e) => {
    const p = e as PointerEvent;
    const h = nameOf(e.target);
    const onIt = pressed && (pressed === canvas ? e.target === canvas : !!h && h.el === pressed);
    if (pressed) push(onIt ? { type: 'up', target: pressed === canvas ? 'self' : targets.get(pressed) } : { type: 'cancel' });
    pressed = null;
    if (p.pointerType === 'touch') {
      if (hovered) push({ type: 'exit', target: targets.get(hovered) });
      hovered = null;
      push({ type: 'leave' });
    }
  });
  on(window, 'pointercancel', () => {
    if (pressed) push({ type: 'cancel' });
    pressed = null;
  });
  on(window, 'click', (e) => {
    if ((e as MouseEvent).detail !== 0) return;
    const h = nameOf(e.target);
    if (!h) return;
    push({ type: 'down', target: h.name });
    push({ type: 'up', target: h.name });
  });
  on(window, 'focusin', (e) => {
    const h = nameOf(e.target);
    if (!h) return;
    const el2 = e.target as Element;
    if (el2.matches?.(':focus-visible') || el2.matches?.('input,textarea,select')) push({ type: 'focus', target: h.name });
  });
  on(window, 'focusout', (e) => {
    const h = nameOf(e.target);
    if (h) push({ type: 'blur', target: h.name });
  });

  let pollQueued = false;
  const queuePoll = () => {
    if (pollQueued) return;
    pollQueued = true;
    requestAnimationFrame(() => {
      pollQueued = false;
      poll();
      rescale();
    });
  };
  on(window, 'scroll', queuePoll);
  on(window, 'resize', queuePoll);
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(queuePoll) : null;
  ro?.observe(canvas);

  const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  const reduced = () => (opts.reducedMotion === undefined || opts.reducedMotion === 'auto' ? !!mq?.matches : opts.reducedMotion);
  if (mq && (opts.reducedMotion ?? 'auto') === 'auto') {
    const f = () => push({ type: 'motion', value: reduced() ? 'reduce' : 'full' });
    mq.addEventListener?.('change', f);
    offs.push(() => mq.removeEventListener?.('change', f));
  }
  const io =
    typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver((es) => {
          visible = es.some((x) => x.isIntersecting);
          wake();
        })
      : null;
  io?.observe(canvas);
  on(document, 'visibilitychange', () => wake());

  scan();
  push({ type: 'motion', value: reduced() ? 'reduce' : 'full' });
  poll();
  push({ type: 'view', value: env.scale });

  void (async () => {
    size(env);
    const gen = (piece.bake?.(env) ?? [])[Symbol.iterator]();
    await new Promise<void>((res) => {
      const go = () => (destroyed || step(gen, 12) ? res() : requestAnimationFrame(go));
      go();
    });
    if (destroyed) return;
    started = true;
    t0 = clock();
    draw(0);
    canvas.style.opacity = '1';
    wake();
  })();

  const api: Controller = {
    el,
    canvas,
    pause: () => {
      if (paused) return;
      pausedAt = clock();
      paused = true;
      opts.onStatusChange?.(true);
    },
    play: () => {
      if (!paused) return;
      pausedTotal += clock() - pausedAt;
      paused = false;
      opts.onStatusChange?.(false);
      wake();
    },
    get paused() {
      return paused;
    },
    poke: () => {
      push({ type: 'down', target: 'self' });
      push({ type: 'up', target: 'self' });
    },
    destroy: () => {
      destroyed = true;
      clearTimeout(rescaleTimer);
      offs.forEach((f) => f());
      ro?.disconnect();
      io?.disconnect();
      if (raf) cancelAnimationFrame(raf);
    },
  };
  return api;
}
