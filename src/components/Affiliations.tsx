import { ArrowUpRight } from 'lucide-react';
import { affiliations } from '../data/content';
import { delay } from '../lib/style';

/**
 * Logo strip of the institutions and organisations Subham has studied or worked
 * at. Each tile links to the organisation's official website (new tab); logos
 * keep their true colours on white tiles in both themes.
 */
export default function Affiliations() {
  return (
    <div className="border-y border-line bg-sunk/60">
      <div className="reveal mx-auto flex max-w-6xl flex-col gap-5 px-5 py-7 sm:px-8 md:flex-row md:items-center md:gap-10">
        <p className="eyebrow shrink-0">Where I’ve learned &amp; contributed</p>
        <ul className="flex flex-wrap items-center gap-2.5">
          {affiliations.map((a, i) => (
            <li key={a.name} className="logo-pop" style={delay(i * 70)}>
              <a
                href={a.href}
                target="_blank"
                rel="noopener noreferrer"
                title={`${a.name} — official website`}
                className="logo-tile group flex h-12 items-center gap-2 rounded-xl bg-white px-3 ring-1 ring-black/5 grayscale-[30%] hover:grayscale-0 focus-visible:grayscale-0 dark:ring-white/10"
              >
                <img
                  src={a.logo}
                  alt={a.label ? '' : a.name}
                  loading="lazy"
                  decoding="async"
                  className={`w-auto object-contain transition-transform duration-300 group-hover:scale-105 ${a.label ? 'h-9' : 'h-6 max-w-[120px]'}`}
                />
                {a.label && <span className="text-[0.8rem] font-medium leading-tight text-[#1b2333]">{a.label}</span>}
                <ArrowUpRight
                  size={13}
                  className="-ml-1 w-0 text-[#1f56b8] opacity-0 transition-all duration-300 group-hover:ml-0 group-hover:w-[13px] group-hover:opacity-100 group-focus-visible:ml-0 group-focus-visible:w-[13px] group-focus-visible:opacity-100"
                  aria-hidden="true"
                />
                <span className="sr-only">{a.label ? a.name : ''} (opens official website in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
