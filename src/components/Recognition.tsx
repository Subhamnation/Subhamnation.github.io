import { Award, Users } from 'lucide-react';
import Section from './Section';
import { awards, service } from '../data/content';
import { delay } from '../lib/style';

export default function Recognition() {
  return (
    <Section id="recognition" index="08" eyebrow="Recognition & Service" title="Awards, teaching and leadership.">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="reveal rounded-3xl border border-line bg-elev p-6 shadow-[var(--shadow)] sm:p-8">
          <p className="eyebrow inline-flex items-center gap-2">
            <Award size={14} className="text-accent" aria-hidden="true" /> Awards
          </p>
          <ul className="mt-5 space-y-5">
            {awards.map((a) => (
              <li key={a.title} className="grid grid-cols-[56px_1fr] gap-4">
                <span className="font-mono text-[0.85rem] text-accent">{a.year}</span>
                <div>
                  <p className="font-medium text-ink">{a.title}</p>
                  <p className="text-[0.88rem] text-muted">{a.by}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className="reveal rounded-3xl border border-line bg-elev p-6 shadow-[var(--shadow)] sm:p-8" style={delay(80)}>
          <p className="eyebrow inline-flex items-center gap-2">
            <Users size={14} className="text-teal" aria-hidden="true" /> Teaching & leadership · IIT Madras
          </p>
          <ul className="mt-5 space-y-5">
            {service.map((s) => (
              <li key={s.title + s.period} className="grid gap-1 sm:grid-cols-[130px_1fr] sm:gap-4">
                <span className="font-mono text-[0.78rem] text-teal">{s.period}</span>
                <div>
                  <p className="font-medium text-ink">{s.title}</p>
                  <p className="text-[0.88rem] text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
