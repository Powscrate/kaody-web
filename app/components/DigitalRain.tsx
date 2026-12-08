'use client';

import { useEffect, useRef } from 'react';

type Glyph = { x: number; y: number; v: number; ch: string; glow: number; size: number };

const ALPHABET = '01<>/\\{}[]()=+-*$#@;:._ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/**
 * Canvas "digital rain": sparse glyphs drifting down a faint grid, a handful
 * of them orange. Runs at ~30 fps, pauses when off-screen or hidden, downsamples
 * on high-DPI screens, and draws a still frame when reduced motion is requested.
 */
export function DigitalRain({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapRef.current;
    if (!canvas || !wrapper) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const GAP = 26;
    let columns = 0;
    let rows = 0;
    let glyphs: Glyph[] = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let last = 0;
    let visible = true;
    let hidden = false;

    const randChar = () => ALPHABET[(Math.random() * ALPHABET.length) | 0];

    // Glow glyphs are drawn from a tiny pre-rendered sprite: shadowBlur is far
    // too expensive to call for dozens of glyphs every frame.
    const glowSprite = document.createElement('canvas');
    const SPRITE = 44;
    glowSprite.width = SPRITE * 2;
    glowSprite.height = SPRITE * 2;
    {
      const g = glowSprite.getContext('2d');
      if (g) {
        g.scale(2, 2);
        g.font = '700 15px "JetBrains Mono Variable", ui-monospace, monospace';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.shadowColor = 'rgba(255, 122, 26, 0.95)';
        g.shadowBlur = 10;
        g.fillStyle = 'rgba(255, 168, 94, 0.95)';
        for (let i = 0; i < 3; i += 1) g.fillText('+', SPRITE / 2, SPRITE / 2);
      }
    }

    const build = () => {
      const rect = wrapper.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      columns = Math.ceil(width / GAP);
      rows = Math.ceil(height / GAP);
      const density = width < 640 ? 0.4 : 0.55;
      const count = Math.min(Math.round(columns * rows * density), 420);

      glyphs = Array.from({ length: count }, () => {
        const col = (Math.random() * columns) | 0;
        return {
          x: col * GAP + GAP * 0.25,
          y: Math.random() * height,
          v: 6 + Math.random() * 22,
          ch: randChar(),
          glow: Math.random() < 0.06 ? 1 : 0,
          size: Math.random() < 0.25 ? 11 : 13,
        };
      });
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (const g of glyphs) {
        const fade = Math.max(0, Math.min(1, 1 - Math.abs(g.y / height - 0.55) * 1.6));

        if (g.glow) {
          ctx.globalAlpha = Math.min(1, 0.55 * fade + 0.2);
          ctx.drawImage(glowSprite, g.x - SPRITE / 2, g.y - SPRITE / 2, SPRITE, SPRITE);
          ctx.globalAlpha = 1;
          continue;
        }

        if (g.v > 20) {
          ctx.fillStyle = `rgba(111, 232, 255, ${0.32 * fade + 0.06})`;
        } else {
          ctx.fillStyle = `rgba(200, 208, 224, ${0.19 * fade + 0.05})`;
        }
        ctx.font = `${g.size}px "JetBrains Mono Variable", ui-monospace, monospace`;
        ctx.fillText(g.ch, g.x, g.y);
      }
    };

    const step = (now: number) => {
      raf = requestAnimationFrame(step);
      if (hidden || !visible) return;
      if (now - last < 33) return; // ~30fps is plenty and keeps the main thread free
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;

      for (const g of glyphs) {
        g.y += g.v * dt;
        if (Math.random() < 0.01) g.ch = randChar();
        if (g.y > height + 20) {
          g.y = -20;
          g.v = 6 + Math.random() * 22;
          g.glow = Math.random() < 0.06 ? 1 : 0;
          g.ch = randChar();
        }
      }
      draw();
    };

    const start = () => {
      cancelAnimationFrame(raf);
      if (reduce.matches) {
        draw(); // a single, still frame
        return;
      }
      last = 0;
      raf = requestAnimationFrame(step);
    };

    const onVisibility = () => {
      hidden = document.hidden;
    };

    const ro = new ResizeObserver(() => {
      build();
      if (reduce.matches) draw();
    });
    ro.observe(wrapper);

    const io = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
    });
    io.observe(wrapper);

    reduce.addEventListener('change', start);
    document.addEventListener('visibilitychange', onVisibility);

    build();
    start();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      reduce.removeEventListener('change', start);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <div ref={wrapRef} className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
