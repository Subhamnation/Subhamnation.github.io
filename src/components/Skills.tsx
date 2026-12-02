import { BarChart3, BrainCircuit, Code2, Eye, ScanLine, Wrench } from 'lucide-react';
import Section from './Section';
import { skills, type SkillGroup } from '../data/content';
import { delay } from '../lib/style';

const ICONS: Record<SkillGroup['icon'], typeof Code2> = {
  code: Code2,
  brain: BrainCircuit,
  eye: Eye,
  scan: ScanLine,
  chart: BarChart3,
  tools: Wrench,
};

export default function Skills() {
  return (
    <Section
      id="skills"
      index="07"
      eyebrow="Technical Skills"
      title="A toolkit shaped by real imaging problems."
      intro="Grouped by what each tool is for. No proficiency bars — the projects and papers above are the evidence."
    >
      <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => {
          const Icon = ICONS[g.icon];
          return (
            <section key={g.title} className="reveal bg-elev p-6 sm:p-7" style={delay((i % 3) * 70)} aria-labelledby={`skill-${g.icon}`}>
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent-soft text-accent">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <h3 id={`skill-${g.icon}`} className="font-medium leading-snug">
                  {g.title}
                </h3>
              </div>
              <p className="mt-3 text-[0.85rem] text-muted">{g.blurb}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {g.items.map((s) => (
                  <li key={s} className="chip bg-bg">
                    {s}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </Section>
  );
}
