import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../lib/hooks';

/**
 * A small "scan viewer": cycles through axial, coronal and sagittal brain views
 * and, within each view, through three segmentation overlays. Images are tiles
 * cut from the supplied figures (see scripts/optimize-images.mjs).
 *
 * Motion: cross-fade + slow zoom per frame and a sweeping scan line. Auto-play
 * pauses off-screen, in a background tab and while hovered, and is disabled for
 * prefers-reduced-motion (the view tabs still work).
 */

const VIEWS = [
  { key: 'ax', label: 'Axial', short: 'Ax' },
  { key: 'cor', label: 'Coronal', short: 'Cor' },
  { key: 'sag', label: 'Sagittal', short: 'Sag' },
] as const;

const LAYERS = [
  { key: 't1', label: 'T1 · ventricles', colors: ['#ff2a2a', '#22e04a', '#22d3ee'] },
  { key: 'tissue', label: 'Tissue · CSF', colors: ['#9b7bff', '#2f5bff', '#ff9a2e'] },
  { key: 'deep', label: 'Deep structures', colors: ['#f5e82a', '#8ef08e', '#ff9ec7'] },
] as const;

/** time on each overlay; a full view (3 overlays) therefore lasts 3 × FRAME_MS */
export const FRAME_MS = 1400;
const frames = VIEWS.flatMap((v) => LAYERS.map((l) => ({ view: v, layer: l, src: `images/scan/${v.key}-${l.key}.webp` })));

interface Props {
  className?: string;
  /** called whenever the displayed view (axial / coronal / sagittal) changes — not on first render */
  onViewChange?: (viewIndex: number) => void;
}

export default function BrainViewer({ className = '', onViewChange }: Props) {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const visible = useRef(true);

  // pause when the panel is off-screen or the tab is hidden
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      setPlaying(e.isIntersecting && !document.hidden);
    });
    io.observe(el);
    const onVis = () => setPlaying(!document.hidden && visible.current);
    document.addEventListener('visibilitychange', onVis);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  const auto = playing && !hovered && !reduced;
  useEffect(() => {
    if (!auto) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % frames.length), FRAME_MS);
    return () => window.clearTimeout(t);
  }, [auto, index]);

  const current = frames[index];
  const viewIndex = Math.floor(index / LAYERS.length);
  const firstView = useRef(true);
  useEffect(() => {
    if (firstView.current) {
      firstView.current = false;
      return;
    }
    onViewChange?.(viewIndex);
  }, [viewIndex, onViewChange]);

  return (
    <div
      ref={root}
      className={`scan-viewer relative overflow-hidden rounded-[28px] border border-white/10 bg-[#03060c] shadow-[var(--shadow-lg)] ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* image stack */}
      <div
        className="absolute inset-x-3 bottom-7 top-12 sm:inset-x-5 sm:bottom-10 sm:top-14"
        role="img"
        aria-label={`Brain MRI, ${current.view.label.toLowerCase()} view with ${current.layer.label} segmentation overlay`}
      >
        {frames.map((f, i) => (
          <img
            key={f.src}
            src={f.src}
            alt=""
            width={560}
            height={560}
            decoding="async"
            loading={i < 3 ? 'eager' : 'lazy'}
            className={`scan-frame absolute inset-0 h-full w-full object-contain ${i === index ? 'is-active' : ''}`}
          />
        ))}
      </div>

      {/* scan line + vignette */}
      {!reduced && <div className="scan-line pointer-events-none absolute inset-x-0 top-0 h-px" aria-hidden="true" />}
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_80px_30px_#03060c]" aria-hidden="true" />

      {/* top: view tabs + overlay colour key */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 px-2.5 pt-2.5 sm:gap-3 sm:px-4 sm:pt-4">
        <div role="group" aria-label="Choose view" className="flex gap-0.5 rounded-full bg-white/[0.06] p-1 ring-1 ring-white/10 backdrop-blur">
          {VIEWS.map((v, i) => (
            <button
              key={v.key}
              type="button"
              aria-pressed={viewIndex === i}
              onClick={() => setIndex(i * LAYERS.length)}
              className={`rounded-full px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] transition-colors ${
                viewIndex === i ? 'bg-white/90 text-[#0b1220]' : 'text-white/60 hover:text-white'
              }`}
            >
              {/* short labels where the viewer is narrow: phones and the 1024–1279px desktop range */}
              <span className="sm:hidden lg:inline xl:hidden" aria-hidden="true">{v.short}</span>
              <span className="max-sm:sr-only lg:max-xl:sr-only">{v.label}</span>
            </button>
          ))}
        </div>
        <span className="flex items-center gap-1 pr-1" aria-hidden="true">
          {current.layer.colors.map((c) => (
            <span key={c} className="h-1.5 w-1.5 rounded-full transition-colors duration-500" style={{ background: c }} />
          ))}
        </span>
      </div>

      {/* bottom-right: current overlay + progress through the overlays of this view */}
      <div className="pointer-events-none absolute bottom-0 right-0 flex items-center gap-3 px-4 pb-3 font-mono sm:px-5 sm:pb-4 text-[0.6rem] uppercase tracking-[0.14em] text-white/60">
        <span aria-live="polite" className="max-sm:sr-only">{current.layer.label}</span>
        <span className="flex gap-1" aria-hidden="true">
          {LAYERS.map((l, i) => (
            <span
              key={l.key}
              className={`h-1 rounded-full transition-all duration-500 ${index % LAYERS.length === i ? 'w-5 bg-[#5fd0c6]' : 'w-1.5 bg-white/25'}`}
            />
          ))}
        </span>
      </div>
    </div>
  );
}
