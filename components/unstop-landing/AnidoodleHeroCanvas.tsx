'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Sparkles } from 'lucide-react';
import { mountAnidoodle, type Controller } from '@/lib/anidoodle/interactive';
import { mascotHero } from '@/lib/anidoodle/mascotHero';

export default function AnidoodleHeroCanvas() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctrlRef = useRef<Controller | null>(null);
  const [paused, setPaused] = useState(false);
  const [poked, setPoked] = useState(0);

  useEffect(() => {
    const el = wrapRef.current;
    const canvas = canvasRef.current;
    if (!el || !canvas) return;
    const ctrl = mountAnidoodle(el, canvas, mascotHero, {
      maxScale: 2,
      onStatusChange: setPaused,
    });
    ctrlRef.current = ctrl;
    return () => {
      ctrl.destroy();
      ctrlRef.current = null;
    };
  }, []);

  const togglePause = () => {
    const ctrl = ctrlRef.current;
    if (!ctrl) return;
    if (ctrl.paused) ctrl.play();
    else ctrl.pause();
  };

  const handleCanvasClick = () => {
    setPoked((n) => n + 1);
  };

  const quips = [
    'Bit watches your cursor & buttons',
    'Hehe! Ready to write some code?',
    'Try hovering "Start learning"!',
    'Hand-drawn in code with Anidoodle',
  ];

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto w-full max-w-[460px] select-none"
    >
      {/* Top-left floating doodle tag */}
      <div className="pointer-events-none absolute -left-3 -top-3 z-30 hidden items-center gap-1.5 rounded-full border border-[#D8D1FB] bg-white px-3 py-1 text-[12px] font-semibold text-[#112C4D] shadow-[0_6px_20px_rgba(17,44,77,0.08)] sm:inline-flex">
        <Sparkles className="h-3.5 w-3.5 text-[#7C63F1]" aria-hidden />
        <span>{quips[poked % quips.length]}</span>
      </div>

      {/* Main canvas stage */}
      <div className="relative overflow-hidden rounded-[24px] border-2 border-[#C2D0E3] bg-[#F2F8FE] shadow-[0_14px_38px_rgba(0,115,230,0.10)]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 grid place-items-center text-[13px] font-semibold text-[#789AC3]"
        >
          <span>Drawing Bit…</span>
        </div>
        <canvas
          ref={canvasRef}
          onClick={handleCanvasClick}
          role="img"
          aria-label={mascotHero.meta.alt}
          className="relative z-10 block aspect-square w-full cursor-pointer opacity-0 transition-opacity duration-200"
          style={{ touchAction: 'manipulation' }}
        />

        {/* Bottom-left live interactive hint */}
        <button
          type="button"
          onClick={() => {
            ctrlRef.current?.poke();
            setPoked((n) => n + 1);
          }}
          className="absolute bottom-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#C2D0E3] bg-white/90 px-3 py-1.5 text-[11.5px] font-semibold text-[#1C4980] backdrop-blur-sm transition-colors hover:border-[#0D6EFD] hover:bg-white focus-visible:outline-2 focus-visible:outline-[#0D6EFD] cursor-pointer"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-[#05C165]" aria-hidden />
          Say hi to Bit
        </button>

        {/* Visible pause/play control (WCAG 2.2.2) */}
        <button
          type="button"
          onClick={togglePause}
          aria-pressed={paused}
          aria-label={paused ? 'Play Bit animation' : 'Pause Bit animation'}
          className="absolute bottom-3 right-3 z-20 grid h-9 w-9 place-items-center rounded-full border border-[#C2D0E3] bg-white/90 text-[#112C4D] backdrop-blur-sm transition-colors hover:border-[#0D6EFD] hover:text-[#0D6EFD] focus-visible:outline-2 focus-visible:outline-[#0D6EFD] cursor-pointer"
        >
          {paused ? <Play className="h-3.5 w-3.5 fill-current" /> : <Pause className="h-3.5 w-3.5" />}
        </button>
      </div>
    </div>
  );
}
