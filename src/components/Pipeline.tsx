import { useEffect, useState } from 'react';
import type { PipelineStep } from '../data/content';
import { usePrefersReducedMotion } from '../lib/hooks';

/**
 * Interactive architecture diagram. A highlight "traces" the pipeline step by
 * step; hovering or focusing a node pins it and reveals its detail.
 */
export default function Pipeline({
  steps,
  tone = 'accent',
  idPrefix = 'step',
}: {
  steps: PipelineStep[];
  tone?: 'accent' | 'teal';
  idPrefix?: string;
}) {
  const reduced = usePrefersReducedMotion();
  const [auto, setAuto] = useState(0);
  const [pinned, setPinned] = useState<number | null>(null);
  const active = pinned ?? auto;

  useEffect(() => {
    if (reduced || pinned !== null) return;
    const id = setInterval(() => setAuto((a) => (a + 1) % steps.length), 1400);
    return () => clearInterval(id);
  }, [reduced, pinned, steps.length]);

  const color = tone === 'teal' ? 'var(--teal)' : 'var(--accent)';
  const soft = tone === 'teal' ? 'var(--teal-soft)' : 'var(--accent-soft)';

  return (
    <div>
      <ol className="flex flex-col gap-0 sm:flex-row sm:flex-wrap sm:items-stretch sm:gap-y-4" aria-label="Pipeline">
        {steps.map((s, i) => {
          const on = i === active;
          const done = i < active;
          return (
            <li key={s.label} className="flex flex-col items-stretch sm:flex-row sm:items-center">
              <button
                type="button"
                onMouseEnter={() => setPinned(i)}
                onMouseLeave={() => setPinned(null)}
                onFocus={() => setPinned(i)}
                onBlur={() => setPinned(null)}
                className="group relative min-w-[118px] rounded-xl border px-3.5 py-2.5 text-left transition-all duration-300"
                style={{
                  borderColor: on ? color : 'var(--line-strong)',
                  background: on ? soft : 'var(--bg-elev)',
                  transform: on ? 'translateY(-2px)' : undefined,
                }}
                aria-describedby={s.detail ? `${idPrefix}-${i}` : undefined}
              >
                <span className="block font-mono text-[0.62rem] uppercase tracking-[0.12em]" style={{ color: on || done ? color : 'var(--muted)' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="mt-0.5 block text-[0.88rem] font-medium text-ink">{s.label}</span>
                {s.detail && (
                  <span id={`${idPrefix}-${i}`} className="block text-[0.74rem] leading-snug text-muted">
                    {s.detail}
                  </span>
                )}
              </button>
              {i < steps.length - 1 && (
                <svg className="mx-auto h-6 w-4 shrink-0 sm:mx-1 sm:h-4 sm:w-7" viewBox="0 0 28 16" aria-hidden="true" preserveAspectRatio="none">
                  <line
                    x1="0"
                    y1="8"
                    x2="28"
                    y2="8"
                    className={done || on ? 'flow-line' : ''}
                    stroke={done || on ? color : 'var(--line-strong)'}
                    strokeWidth="1.5"
                    transform="rotate(0)"
                  />
                </svg>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
