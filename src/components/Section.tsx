import type { ReactNode } from 'react';

interface Props {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
  aside?: ReactNode;
}

/** Consistent section scaffold: numbered mono eyebrow, serif title, optional intro. */
export default function Section({ id, index, eyebrow, title, intro, children, className = '', aside }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <header className="reveal mb-12 grid gap-6 border-t border-line pt-6 sm:mb-16 md:grid-cols-12">
          <p className="eyebrow md:col-span-3">
            <span className="text-accent">{index}</span>
            <span className="mx-2 opacity-50">/</span>
            {eyebrow}
          </p>
          <div className="md:col-span-9">
            <h2 id={`${id}-title`} className="section-title max-w-3xl">
              {title}
            </h2>
            {intro && <p className="prose-lead mt-5 max-w-2xl">{intro}</p>}
            {aside && <div className="mt-6">{aside}</div>}
          </div>
        </header>
        {children}
      </div>
    </section>
  );
}
