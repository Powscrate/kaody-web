'use client';

import {
  createElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from 'react';

/* ─────────────────────────────────────────────────────────────────────────────
   Shared preferences
   ───────────────────────────────────────────────────────────────────────────── */

const reducedMotionQuery = () => window.matchMedia('(prefers-reduced-motion: reduce)');

/** False during SSR — effects only ever run in the browser. */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = reducedMotionQuery();
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return reduced;
}

/* ─────────────────────────────────────────────────────────────────────────────
   Scroll reveal
   ───────────────────────────────────────────────────────────────────────────── */

export function Reveal({
  children,
  delay = 0,
  as = 'div',
  className,
  style,
  decorative = false,
  ...rest
}: {
  children: ReactNode;
  delay?: number;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  /**
   * For purely visual content (e.g. text shown next to an equal-text heading):
   * hides the node from assistive tech and crawlers instead of exporting
   * duplicated, unreadable content.
   */
  decorative?: boolean;
  [key: string]: unknown;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!('IntersectionObserver' in window)) {
      node.dataset.in = 'true';
      return;
    }
    // Anything already on screen (or above it) appears without waiting for a callback.
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.05) {
      node.dataset.in = 'true';
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.dataset.in = 'true';
            io.disconnect();
          }
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return createElement(
    as,
    {
      ref,
      'data-reveal': '',
      'data-in': 'false',
      ...(decorative ? { 'aria-hidden': true } : {}),
      className,
      style: { transitionDelay: `${delay}ms`, ...style },
      ...rest,
    },
    children,
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Decode / scramble headings
   ───────────────────────────────────────────────────────────────────────────── */

const GLYPHS = '!<>-_\\/[]{}—=+*^?#%$&@01ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/**
 * Renders `text` and, when it scrolls into view, resolves random glyphs into
 * the final characters. Preserves start/end spaces so words don't jump.
 */
export function DecodeText({
  text,
  className,
  as = 'span',
  delay = 0,
  duration = 900,
}: {
  text: string;
  className?: string;
  as?: ElementType;
  delay?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [display, setDisplay] = useState(text);
  const [decoding, setDecoding] = useState(false);

  useEffect(() => {
    const node = ref.current;
    // Always show the current text first (e.g. after a language switch), even if no animation runs.
    setDisplay(text);
    if (!node) return;

    if (reducedMotionQuery().matches) return;
    if (!('IntersectionObserver' in window)) return;

    let raf = 0;
    let start = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const chars = [...text];
    // Characters reveal left → right in a staggered wave.
    const settleAt = chars.map((char, i) => {
      if (char === ' ') return 0;
      return 0.3 + (i / Math.max(chars.length, 1)) * 0.6 + Math.random() * 0.08;
    });
    const settleTarget = chars.length; // spaces count too — otherwise it never resolves

    const tick = (now: number) => {
      if (!start) start = now;
      const progress = Math.min((now - start) / duration, 1.2);
      let settled = 0;

      const next = chars.map((char, i) => {
        if (char === ' ') {
          settled += 1;
          return ' ';
        }
        if (progress >= settleAt[i]) {
          settled += 1;
          return char;
        }
        return GLYPHS[(Math.random() * GLYPHS.length) | 0];
      });

      setDisplay(next.join(''));
      if (settled < settleTarget) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
        setDecoding(false);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        setDecoding(true);
        timer = setTimeout(() => {
          setDisplay(chars.map((c) => (c === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join(''));
          raf = requestAnimationFrame(tick);
        }, delay);
      },
      { threshold: 0.3 },
    );
    io.observe(node);

    return () => {
      io.disconnect();
      if (timer) clearTimeout(timer);
      cancelAnimationFrame(raf);
      setDecoding(false);
    };
  }, [text, delay, duration]);

  // The full text stays in the DOM for assistive tech & SEO.
  return createElement(
    as,
    { ref, className, 'aria-hidden': true, suppressHydrationWarning: true },
    <span className={decoding ? 'is-decoding tabular-nums' : undefined}>{display}</span>,
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   Magnetic hover (pointer devices only)
   ───────────────────────────────────────────────────────────────────────────── */

export function Magnetic({
  children,
  strength = 0.28,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (reducedMotionQuery().matches) return;

    const el = node;
    let raf = 0;

    const move = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - (rect.left + rect.width / 2)) * strength;
      const y = (event.clientY - (rect.top + rect.height / 2)) * strength * 0.8;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
    };

    const reset = () => {
      cancelAnimationFrame(raf);
      el.style.transform = 'translate3d(0, 0, 0)';
    };

    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', reset);
    el.addEventListener('blur', reset);

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', reset);
      el.removeEventListener('blur', reset);
    };
  }, [strength]);

  return (
    <span ref={ref} className={className} style={{ display: 'inline-block', transition: 'transform 300ms cubic-bezier(0.22,1,0.36,1)' }}>
      {children}
    </span>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
   3D tilt on pointer move (hero phone)
   ───────────────────────────────────────────────────────────────────────────── */

export function Tilt({
  children,
  max = 8,
  className,
  style,
}: {
  children: ReactNode;
  max?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (reducedMotionQuery().matches) return;

    const el = node;
    let raf = 0;

    const move = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `perspective(1200px) rotateY(${(px * max).toFixed(2)}deg) rotateX(${(-py * max).toFixed(2)}deg) translateZ(0)`;
      });
    };

    const reset = () => {
      cancelAnimationFrame(raf);
      el.style.transform = 'perspective(1200px) rotateY(0deg) rotateX(0deg)';
    };

    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', reset);

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', reset);
    };
  }, [max]);

  return (
    <div
      ref={ref}
      className={className}
      style={{ transition: 'transform 400ms cubic-bezier(0.22,1,0.36,1)', transformStyle: 'preserve-3d', ...style }}
    >
      {children}
    </div>
  );
}
