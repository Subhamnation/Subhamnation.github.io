import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import Section from './Section';
import { publications, SELF, type Publication } from '../data/content';

const TYPE_STYLE: Record<Publication['type'], string> = {
  Conference: 'text-accent bg-accent-soft',
  Journal: 'text-teal bg-teal-soft',
  'Book chapter': 'text-ink-2 bg-sunk',
};

function Authors({ authors }: { authors: string[] }) {
  return (
    <p className="mt-2 text-[0.9rem] text-ink-2">
      {authors.map((a, i) => (
        <span key={a}>
          {a.startsWith(SELF) ? (
            <strong className="font-semibold text-ink underline decoration-accent/50 decoration-1 underline-offset-[3px]">{a}</strong>
          ) : (
            a
          )}
          {i < authors.length - 1 && ', '}
        </span>
      ))}
    </p>
  );
}

function CopyDoi({ doi }: { doi: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(`https://doi.org/${doi}`);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        } catch {
          /* clipboard unavailable */
        }
      }}
      className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-muted transition-colors hover:bg-sunk hover:text-ink"
      aria-label={`Copy DOI link ${doi}`}
    >
      {copied ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
      <span className="text-[0.75rem]">{copied ? 'Copied' : 'Copy'}</span>
    </button>
  );
}

export default function Publications() {
  return (
    <Section
      id="publications"
      index="04"
      eyebrow="Research & Publications"
      title="Quantitative MRI for glioma — published work."
      intro="My graduate research asked how much diagnostic and prognostic information is hidden in the sub-regions of a brain tumour on MRI, and how to extract it in a way clinicians can inspect."
    >
      <ol className="divide-y divide-line border-y border-line">
        {publications.map((p, i) => (
          <li key={p.title} className="reveal grid gap-4 py-8 md:grid-cols-12 md:gap-8">
            <div className="flex items-baseline gap-4 md:col-span-2 md:block">
              <p className="font-serif text-[2.2rem] leading-none tracking-tight text-ink">{p.year}</p>
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted md:mt-2">
                [{String(publications.length - i).padStart(2, '0')}]
              </p>
            </div>

            <article className="md:col-span-10">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-2.5 py-0.5 font-mono text-[0.68rem] uppercase tracking-[0.1em] ${TYPE_STYLE[p.type]}`}>
                  {p.type}
                </span>
                <span className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-ink-2">
                  {p.venueShort}
                </span>
              </div>

              <h3 className="mt-3 font-serif text-[1.3rem] leading-snug tracking-tight sm:text-[1.45rem]">
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="group transition-colors hover:text-accent">
                    {p.title}
                    <ArrowUpRight size={18} className="ml-1 inline-block align-[-2px] opacity-50 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  p.title
                )}
              </h3>

              {p.authors && <Authors authors={p.authors} />}

              <p className="mt-1.5 text-[0.88rem] text-muted">
                <em>{p.venue}</em>
                {p.details && <>, {p.details}</>}
                {p.place && <> · {p.place}</>}
                {' · '}
                {p.year}
              </p>

              <p className="mt-4 max-w-3xl text-[0.95rem] leading-relaxed text-ink-2">{p.summary}</p>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3">
                <ul className="flex flex-wrap gap-1.5" aria-label="Keywords">
                  {p.keywords.map((k) => (
                    <li key={k} className="chip">
                      {k}
                    </li>
                  ))}
                </ul>
                {p.doi && (
                  <span className="inline-flex items-center gap-1 font-mono text-[0.76rem]">
                    <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noopener noreferrer" className="link text-accent">
                      doi:{p.doi}
                    </a>
                    <CopyDoi doi={p.doi} />
                  </span>
                )}
              </div>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
