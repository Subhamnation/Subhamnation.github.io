import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Briefcase, FlaskConical, Maximize2, X } from 'lucide-react';
import Section from './Section';
import Pipeline from './Pipeline';
import { FigureCarousel, FigureViewer } from './ProjectFigures';
import { otherWork, projects, type Project } from '../data/content';
import { delay } from '../lib/style';

function Badge({ project }: { project: Project }) {
  const research = project.category === 'research';
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[0.66rem] uppercase tracking-[0.1em] ${
        research ? 'bg-teal-soft text-teal' : 'bg-accent-soft text-accent'
      }`}
    >
      {research ? <FlaskConical size={11} aria-hidden="true" /> : <Briefcase size={11} aria-hidden="true" />}
      {research ? 'Research' : 'Industry'}
    </span>
  );
}

function ProjectCard({ project, onOpen, flip }: { project: Project; onOpen: () => void; flip?: boolean }) {
  const [hover, setHover] = useState(false);
  const wide = project.wide;

  return (
    <article
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={`group relative flex w-full flex-col overflow-hidden rounded-3xl border border-line bg-elev shadow-[var(--shadow)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lg)] ${
        wide ? `md:flex-row ${flip ? 'md:flex-row-reverse' : ''}` : ''
      }`}
    >
      <div
        className={`relative border-line bg-sunk/60 ${
          wide ? `aspect-[16/10] border-b md:aspect-auto md:min-h-[360px] md:w-[56%] md:border-b-0 ${flip ? 'md:border-l' : 'md:border-r'}` : 'aspect-[16/10] border-b'
        }`}
      >
        <FigureCarousel figures={project.figures} paused={hover} />
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <Badge project={project} />
          {project.period && <span className="font-mono text-[0.72rem] text-muted">{project.period}</span>}
        </div>
        <h3 className={`mt-3 font-serif leading-snug tracking-tight ${wide ? 'text-[1.65rem]' : 'text-[1.35rem]'}`}>{project.title}</h3>
        <p className="mt-1 text-[0.82rem] text-muted">{project.kicker}</p>
        <p className="mt-3 text-[0.94rem] leading-relaxed text-ink-2">{project.oneLiner}</p>

        {project.metrics && (
          <dl className="mt-5 flex gap-6">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <dd className="font-serif text-[1.7rem] leading-none tracking-tight">{m.value}</dd>
                <dt className="mt-1 font-mono text-[0.66rem] uppercase tracking-[0.1em] text-muted">{m.label}</dt>
              </div>
            ))}
          </dl>
        )}

        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.stack.slice(0, wide ? 7 : 4).map((s) => (
            <li key={s} className="chip">
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-6">
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-[0.85rem] font-medium text-ink transition-colors after:absolute after:inset-0 after:content-[''] hover:border-ink"
            aria-haspopup="dialog"
          >
            <Maximize2 size={14} aria-hidden="true" />
            Read case study
            <span className="sr-only">: {project.title}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

function Points({ items, tone }: { items: string[]; tone: 'accent' | 'teal' }) {
  return (
    <ul className="mt-3 space-y-2.5">
      {items.map((a) => (
        <li key={a} className="relative pl-5 text-[0.93rem] leading-relaxed text-ink-2">
          <span className={`absolute left-0 top-[0.7em] h-1.5 w-1.5 rounded-full ${tone === 'teal' ? 'bg-teal' : 'bg-accent'}`} aria-hidden="true" />
          {a}
        </li>
      ))}
    </ul>
  );
}

function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (project && !d.open) {
      d.showModal();
      d.querySelector<HTMLButtonElement>('[data-close]')?.focus();
      document.body.style.overflow = 'hidden';
    }
    if (!project && d.open) d.close();
    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  const tone = project?.category === 'research' ? 'teal' : 'accent';

  return (
    <dialog
      ref={ref}
      className="project-dialog"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-labelledby="project-dialog-title"
    >
      {project && (
        <div className="max-h-[calc(100dvh-2rem)] overflow-y-auto">
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-elev/90 px-6 py-3 backdrop-blur sm:px-8">
            <div className="flex items-center gap-3">
              <Badge project={project} />
              {project.period && <span className="font-mono text-[0.72rem] text-muted">{project.period}</span>}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="grid h-9 w-9 place-items-center rounded-full text-ink-2 hover:bg-sunk hover:text-ink"
              aria-label="Close case study"
              data-close
            >
              <X size={18} />
            </button>
          </div>

          <div className="px-6 pb-8 pt-6 sm:px-8">
            <p className="eyebrow">{project.kicker}</p>
            <h2 id="project-dialog-title" className="mt-2 font-serif text-[1.8rem] leading-tight tracking-tight sm:text-[2.1rem]">
              {project.title}
            </h2>
            <p className="prose-lead mt-3">{project.oneLiner}</p>

            <div className="mt-6">
              <FigureViewer key={project.id} figures={project.figures} />
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-5">
              <section className="md:col-span-3">
                <h3 className="eyebrow">The problem</h3>
                <p className="mt-2 text-[0.94rem] leading-relaxed text-ink-2">{project.problem}</p>
              </section>
              {project.metrics && (
                <dl className="flex gap-6 md:col-span-2 md:justify-end">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <dd className="font-serif text-[1.8rem] leading-none">{m.value}</dd>
                      <dt className="mt-1 font-mono text-[0.66rem] uppercase tracking-[0.1em] text-muted">{m.label}</dt>
                    </div>
                  ))}
                </dl>
              )}
            </div>

            <section className="mt-8">
              <h3 className="eyebrow">Architecture</h3>
              <div className="mt-3 space-y-4 rounded-2xl border border-line bg-sunk/50 p-4 sm:p-5">
                {project.pipelines.map((p, i) => (
                  <div key={p.name ?? i}>
                    {p.name && <p className="mb-2 font-mono text-[0.66rem] uppercase tracking-[0.14em] text-accent">{p.name}</p>}
                    <Pipeline steps={p.steps} tone={tone} idPrefix={`${project.id}-${i}`} />
                  </div>
                ))}
              </div>
            </section>

            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {project.sections.map((s) => (
                <section key={s.title}>
                  <h3 className="eyebrow">{s.title}</h3>
                  <Points items={s.items} tone="accent" />
                </section>
              ))}
              <section className={project.sections.length % 2 === 0 ? 'md:col-span-2' : ''}>
                <h3 className="eyebrow">My contribution</h3>
                <Points items={project.contribution} tone="teal" />
              </section>
            </div>

            <div className="mt-8 flex flex-wrap items-end justify-between gap-5 border-t border-line pt-6">
              <div>
                <h3 className="eyebrow">Stack & methods</h3>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              {project.links && (
                <div className="flex flex-wrap gap-2">
                  {project.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[0.85rem] font-medium text-bg hover:opacity-85"
                    >
                      {l.label} <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  let wideCount = 0;
  let narrowCount = 0;

  return (
    <Section
      id="projects"
      index="05"
      eyebrow="Featured Projects"
      title="Systems I have designed, built and evaluated."
      intro="Each case study covers the clinical problem, the architecture, and what I personally contributed."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((p) => {
          if (p.wide) {
            const flip = wideCount++ % 2 === 1;
            return (
              <div key={p.id} className="reveal flex md:col-span-2">
                <ProjectCard project={p} flip={flip} onOpen={() => setOpen(p)} />
              </div>
            );
          }
          const d = narrowCount++ % 2;
          return (
            <div key={p.id} className="reveal flex" style={delay(d * 80)}>
              <ProjectCard project={p} onOpen={() => setOpen(p)} />
            </div>
          );
        })}
      </div>

      <div className="reveal mt-16">
        <h3 className="eyebrow">Also built</h3>
        <ul className="mt-4 divide-y divide-line border-y border-line">
          {otherWork.map((w) => (
            <li key={w.title} className="grid gap-2 py-5 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-4">
                <p className="font-medium text-ink">{w.title}</p>
                <p className="text-[0.82rem] text-muted">{w.context}</p>
              </div>
              <p className="text-[0.93rem] leading-relaxed text-ink-2 md:col-span-5">{w.text}</p>
              <ul className="flex flex-wrap content-start gap-1.5 md:col-span-3 md:justify-end">
                {w.tags.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>

      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </Section>
  );
}
