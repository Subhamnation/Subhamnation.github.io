import { ArrowUpRight } from 'lucide-react';
import Section from './Section';
import LogoBadge from './LogoBadge';
import { experience } from '../data/content';
import { delay } from '../lib/style';

export default function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      eyebrow="Experience"
      title="From research labs to clinical software teams."
      aside={
        <p className="flex items-center gap-4 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-teal" aria-hidden="true" /> Research
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" /> Industry
          </span>
        </p>
      }
    >
      <ol className="relative ml-5 border-l border-line-strong sm:ml-6">
        {experience.map((e, i) => {
          const research = e.category === 'research';
          return (
            <li key={e.org + e.start} className="reveal relative pb-9 pl-9 last:pb-0 sm:pl-12" style={delay(i * 50)}>
              <LogoBadge src={e.logo} alt={e.logoAlt} size="sm" className="absolute -left-5 top-0 sm:-left-6 sm:h-12 sm:w-12" />

              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="text-[1.1rem] font-semibold leading-snug tracking-tight">
                  {e.role}
                  <span className="font-normal text-muted"> · </span>
                  {e.href ? (
                    <a href={e.href} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-0.5 font-medium">
                      {e.org}
                      <ArrowUpRight size={14} aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span className="font-medium">{e.org}</span>
                  )}
                </h3>
                <p className="inline-flex items-center gap-2 font-mono text-[0.76rem] text-muted">
                  <span className={`h-1.5 w-1.5 rounded-full ${research ? 'bg-teal' : 'bg-accent'}`} aria-hidden="true" />
                  <span className="sr-only">{research ? 'Research role, ' : 'Industry role, '}</span>
                  {e.start} — {e.end}
                </p>
              </div>
              {e.unit && <p className="text-[0.85rem] text-muted">{e.unit}</p>}

              <p className="mt-2 max-w-3xl text-[0.95rem] leading-relaxed text-ink-2">{e.summary}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Focus areas">
                {e.tags.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
