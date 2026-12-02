import Section from './Section';
import { interests } from '../data/content';
import { delay } from '../lib/style';

/** Small line-art glyphs — one per research direction. */
function Glyph({ k }: { k: string }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const g: Record<string, JSX.Element> = {
    neuro: (
      <g {...common}>
        <path d="M24 8c-7 0-13 6-13 15s6 17 13 17 13-8 13-17S31 8 24 8z" />
        <path d="M24 8v32M17 16c3 2 3 6 0 8M31 16c-3 2-3 6 0 8M16 30c3-1 5 0 6 3M32 30c-3-1-5 0-6 3" />
      </g>
    ),
    modalities: (
      <g {...common}>
        <path d="M8 30l16 8 16-8M8 24l16 8 16-8" />
        <path d="M8 18l16-8 16 8-16 8z" />
      </g>
    ),
    radiomics: (
      <g {...common}>
        <rect x="8" y="8" width="18" height="18" rx="2" />
        <path d="M14 8v18M20 8v18M8 14h18M8 20h18" strokeOpacity=".5" />
        <path d="M30 40V30M35 40V22M40 40V27M8 40h34" />
      </g>
    ),
    segmentation: (
      <g {...common}>
        <path d="M14 14c6-6 18-4 21 4s-1 18-10 19-15-4-15-11 1-9 4-12z" />
        <path d="M18 19c4-3 11-2 12 3s-2 9-7 9-8-3-7-7" strokeDasharray="2 3" />
      </g>
    ),
    foundation: (
      <g {...common}>
        <rect x="6" y="8" width="10" height="10" rx="2" />
        <path d="M6 26h10M6 30h7" />
        <rect x="6" y="34" width="10" height="6" rx="1.5" />
        <circle cx="36" cy="24" r="6" />
        <path d="M16 13l14 8M16 28l14-3M16 37l14-9" strokeOpacity=".6" />
      </g>
    ),
    xai: (
      <g {...common}>
        <path d="M24 8v32" strokeOpacity=".5" />
        <path d="M24 12h14M24 19h9M14 26h10M24 33h6M18 40h6" strokeWidth="3.4" />
      </g>
    ),
    cdss: (
      <g {...common}>
        <path d="M6 26h8l4-10 6 18 5-12 3 4h10" />
        <circle cx="38" cy="12" r="5" />
        <path d="M36 12l1.5 1.5L40 10.5" />
      </g>
    ),
    maternal: (
      <g {...common}>
        <path d="M24 8L40 36a20 20 0 0 1-32 0z" />
        <ellipse cx="24" cy="28" rx="6" ry="4.5" />
        <path d="M14 22c6 2 14 2 20 0" strokeOpacity=".5" />
      </g>
    ),
    signals: (
      <g {...common}>
        <path d="M4 26h9l3-4 3 4h3l3-16 4 26 3-10h2l3-3 3 3h7" />
      </g>
    ),
  };
  return (
    <svg viewBox="0 0 48 48" className="h-11 w-11" aria-hidden="true">
      {g[k]}
    </svg>
  );
}

export default function Interests() {
  return (
    <Section
      id="interests"
      index="06"
      eyebrow="Research Interests"
      title="Where I want to keep pushing."
      intro="Three layers that depend on each other: what we image, how we model it, and whether the result survives contact with a real clinical workflow."
    >
      <div className="grid gap-5 lg:grid-cols-3">
        {interests.map((col, ci) => (
          <div key={col.theme} className="reveal rounded-3xl border border-line bg-elev p-2 shadow-[var(--shadow)]" style={delay(ci * 90)}>
            <div className="flex items-center justify-between px-4 pb-2 pt-4">
              <p className="eyebrow">
                <span className="text-accent">L{ci + 1}</span> · {col.theme}
              </p>
              <span className="font-mono text-[0.66rem] text-muted">{['acquire', 'model', 'deploy'][ci]}</span>
            </div>
            <ul>
              {col.items.map((it) => (
                <li key={it.key} className="group flex gap-4 rounded-2xl p-4 transition-colors hover:bg-sunk">
                  <span className={`shrink-0 transition-transform duration-300 group-hover:scale-110 ${ci === 1 ? 'text-accent' : 'text-teal'}`}>
                    <Glyph k={it.key} />
                  </span>
                  <div>
                    <p className="font-medium leading-snug text-ink">{it.title}</p>
                    <p className="mt-1 text-[0.88rem] leading-relaxed text-muted">{it.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
