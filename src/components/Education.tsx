import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Maximize2, X } from 'lucide-react';
import Section from './Section';
import LogoBadge from './LogoBadge';
import { education, type ResearchFigure } from '../data/content';
import { delay } from '../lib/style';

function FigureDialog({ figure, onClose }: { figure: ResearchFigure | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (figure && !d.open) {
      d.showModal();
      d.querySelector<HTMLButtonElement>('[data-close]')?.focus();
      document.body.style.overflow = 'hidden';
    }
    if (!figure && d.open) d.close();
    return () => {
      document.body.style.overflow = '';
    };
  }, [figure]);

  return (
    <dialog
      ref={ref}
      className="image-dialog"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-labelledby="figure-dialog-title"
    >
      {figure && (
        <div className="max-h-[calc(100dvh-2rem)] overflow-y-auto">
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-elev/90 px-5 py-3 backdrop-blur">
            <div className="min-w-0">
              <h2 id="figure-dialog-title" className="truncate text-[0.95rem] font-semibold">
                {figure.title}
              </h2>
              <p className="truncate text-[0.8rem] text-muted">{figure.caption}</p>
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <a
                href={figure.full}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-9 w-9 place-items-center rounded-full text-ink-2 hover:bg-sunk hover:text-ink"
                aria-label="Open full-size image in a new tab"
                title="Open full size"
              >
                <ExternalLink size={16} />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="grid h-9 w-9 place-items-center rounded-full text-ink-2 hover:bg-sunk hover:text-ink"
                aria-label="Close figure"
                data-close
              >
                <X size={18} />
              </button>
            </div>
          </div>
          <img src={figure.full} width={figure.width} height={figure.height} alt={figure.caption} className="block h-auto w-full bg-white" />
        </div>
      )}
    </dialog>
  );
}

export default function Education() {
  const [pg, ug] = education;
  const [open, setOpen] = useState<ResearchFigure | null>(null);

  return (
    <Section id="education" index="03" eyebrow="Education" title="Trained in signals, specialised in medical imaging.">
      <div className="grid gap-5 lg:grid-cols-3">
        {/* Postgraduate research — emphasised */}
        <article className="reveal relative overflow-hidden rounded-3xl border border-line bg-elev p-6 shadow-[var(--shadow)] sm:p-8 lg:col-span-2">
          <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border border-teal/20" aria-hidden="true" />
          <div className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full border border-teal/25" aria-hidden="true" />
          <div className="relative flex flex-wrap items-start gap-5">
            <LogoBadge src={pg.logo} alt={pg.logoAlt} size="lg" />
            <div className="min-w-0 flex-1">
              <p className="eyebrow text-teal">Postgraduate research · {pg.years}</p>
              <h3 className="mt-2 font-serif text-[1.75rem] leading-tight tracking-tight sm:text-[2rem]">
                {pg.degree}, {pg.field}
              </h3>
              <p className="mt-1 text-[1rem] text-ink-2">
                {pg.institution} <span className="text-muted">· {pg.place}</span>
              </p>
            </div>
            <p className="rounded-full bg-teal-soft px-3 py-1 font-mono text-[0.8rem] text-teal">{pg.score}</p>
          </div>

          {pg.thesisArea && <p className="relative mt-6 max-w-xl text-[0.98rem] leading-relaxed text-ink-2">{pg.thesisArea}</p>}

          {pg.figures && (
            <div className="relative mt-6 border-t border-line pt-6">
              <p className="eyebrow">Research snapshot</p>
              <ul className="mt-4 grid gap-4 sm:grid-cols-3">
                {pg.figures.map((f) => (
                  <li key={f.full}>
                    <button
                      type="button"
                      onClick={() => setOpen(f)}
                      aria-haspopup="dialog"
                      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-line bg-white text-left transition-shadow hover:shadow-[var(--shadow-lg)]"
                    >
                      <span className="relative block h-48 overflow-hidden sm:h-52">
                        <img
                          src={f.thumb}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
                        />
                        <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-[#0c1628]/70 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                          <Maximize2 size={14} aria-hidden="true" />
                        </span>
                      </span>
                      <span className="block flex-1 border-t border-line bg-elev px-4 py-3">
                        <span className="block text-[0.88rem] font-medium text-ink">{f.title}</span>
                        <span className="mt-0.5 block text-[0.78rem] leading-snug text-muted">{f.caption}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>

        <article className="reveal self-start rounded-3xl border border-line bg-elev p-6 shadow-[var(--shadow)] sm:p-7" style={delay(80)}>
          <LogoBadge src={ug.logo} alt={ug.logoAlt} size="lg" />
          <p className="eyebrow mt-5">Undergraduate · {ug.years}</p>
          <h3 className="mt-2 font-serif text-[1.4rem] leading-tight tracking-tight">
            {ug.degree}, {ug.field}
          </h3>
          <p className="mt-1 text-[0.95rem] text-ink-2">
            {ug.institution} <span className="text-muted">· {ug.place}</span>
          </p>
          <p className="mt-4 inline-block rounded-full bg-accent-soft px-3 py-1 font-mono text-[0.8rem] text-accent">{ug.score}</p>
        </article>
      </div>

      <FigureDialog figure={open} onClose={() => setOpen(null)} />
    </Section>
  );
}
