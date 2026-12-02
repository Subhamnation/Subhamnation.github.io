import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import type { ProjectFigure } from '../data/content';
import { usePrefersReducedMotion } from '../lib/hooks';

const CYCLE_MS = 4200;

/**
 * Card visual: the project's figures cross-fade one after another while the card is on
 * screen. Pauses when the card is hovered (via `paused`), off screen, or the tab is hidden.
 */
export function FigureCarousel({ figures, paused = false }: { figures: ProjectFigure[]; paused?: boolean }) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || paused || !visible || figures.length < 2) return;
    const id = setInterval(() => {
      if (!document.hidden) setIdx((i) => (i + 1) % figures.length);
    }, CYCLE_MS);
    return () => clearInterval(id);
  }, [reduced, paused, visible, figures.length]);

  const current = figures[idx];

  return (
    <div ref={ref} className="absolute inset-0">
      <div className="absolute inset-x-4 bottom-11 top-4 sm:inset-x-5 sm:top-5">
        {figures.map((f, i) => (
          <img
            key={f.full}
            src={f.thumb}
            width={f.width}
            height={f.height}
            alt={i === idx ? f.title : ''}
            aria-hidden={i === idx ? undefined : true}
            loading="lazy"
            decoding="async"
            className={`fig-frame absolute inset-0 h-full w-full object-contain drop-shadow-[0_6px_16px_rgb(12_22_40/0.18)] ${i === idx ? 'is-active' : ''}`}
          />
        ))}
      </div>
      <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-3 sm:inset-x-5">
        <p className="min-w-0 truncate font-mono text-[0.62rem] uppercase tracking-[0.12em] text-muted" aria-live="polite">
          {current.tag && <span className="mr-2 text-accent">{current.tag}</span>}
          {current.title}
        </p>
        {figures.length > 1 && (
          <span className="flex shrink-0 gap-1" aria-hidden="true">
            {figures.map((f, i) => (
              <span
                key={f.full}
                className={`h-1 rounded-full transition-all duration-500 ${i === idx ? 'w-5 bg-accent' : 'w-1.5 bg-line-strong'}`}
              />
            ))}
          </span>
        )}
      </div>
    </div>
  );
}

/** Case-study viewer: large figure, caption, open-full-size link and a thumbnail strip. */
export function FigureViewer({ figures }: { figures: ProjectFigure[] }) {
  const [idx, setIdx] = useState(0);
  const f = figures[idx];
  const many = figures.length > 1;
  const go = (d: number) => setIdx((i) => (i + d + figures.length) % figures.length);

  return (
    <figure
      className="overflow-hidden rounded-2xl border border-line bg-sunk/50"
      onKeyDown={(e) => {
        if (!many) return;
        if (e.key === 'ArrowRight') go(1);
        if (e.key === 'ArrowLeft') go(-1);
      }}
    >
      <div className="relative bg-white">
        <a href={f.full} target="_blank" rel="noopener noreferrer" className="block" title="Open full size in a new tab">
          <img
            key={f.full}
            src={f.full}
            width={f.width}
            height={f.height}
            alt={f.title + (f.caption ? ` — ${f.caption}` : '')}
            className="mx-auto block max-h-[62vh] w-auto max-w-full animate-[dialog-in_0.3s_ease]"
          />
        </a>
        {many && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute left-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-[#0c1628]/70 text-white backdrop-blur hover:bg-[#0c1628]/90"
              aria-label="Previous figure"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-[#0c1628]/70 text-white backdrop-blur hover:bg-[#0c1628]/90"
              aria-label="Next figure"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>

      <figcaption className="flex flex-wrap items-start justify-between gap-3 border-t border-line px-4 py-3">
        <div className="min-w-0">
          <p className="text-[0.9rem] font-medium text-ink">
            {f.tag && <span className="mr-2 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-accent">{f.tag}</span>}
            {f.title}
            {many && (
              <span className="ml-2 font-mono text-[0.7rem] text-muted">
                {idx + 1} / {figures.length}
              </span>
            )}
          </p>
          {f.caption && <p className="mt-0.5 text-[0.8rem] leading-snug text-muted">{f.caption}</p>}
        </div>
        <a
          href={f.full}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line-strong px-3 py-1 text-[0.78rem] text-ink-2 hover:border-ink hover:text-ink"
        >
          <ExternalLink size={13} aria-hidden="true" /> Full size
        </a>
      </figcaption>

      {many && (
        <div className="flex gap-2 overflow-x-auto border-t border-line px-4 py-3" role="group" aria-label="Choose figure">
          {figures.map((t, i) => (
            <button
              key={t.full}
              type="button"
              onClick={() => setIdx(i)}
              aria-pressed={i === idx}
              aria-label={`${t.tag ? t.tag + ': ' : ''}${t.title}`}
              className={`h-14 w-24 shrink-0 overflow-hidden rounded-lg border bg-white transition-all ${
                i === idx ? 'border-accent ring-2 ring-accent/30' : 'border-line opacity-70 hover:opacity-100'
              }`}
            >
              <img src={t.thumb} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}
