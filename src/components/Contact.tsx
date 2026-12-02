import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/content';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  const links = [
    { label: 'LinkedIn', value: 'subham-chakraborty', href: profile.linkedin, Icon: Linkedin },
    { label: 'GitHub', value: 'Subhamnation', href: profile.github, Icon: Github },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="px-3 pb-6 pt-10 sm:px-5">
      <div className="reveal relative mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-[#0b1426] px-6 py-16 text-[#e8ecf3] sm:px-12 sm:py-20 dark:bg-elev dark:ring-1 dark:ring-line">
        {/* concentric rings motif */}
        <svg className="pointer-events-none absolute -right-40 -top-40 h-[620px] w-[620px] opacity-[0.14]" viewBox="0 0 200 200" aria-hidden="true">
          {Array.from({ length: 12 }, (_, k) => (
            <ellipse key={k} cx="100" cy="100" rx={20 + k * 7} ry={24 + k * 7.5} fill="none" stroke="#82adff" strokeWidth=".5" />
          ))}
        </svg>

        <div className="relative grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-[#8d97ab]">
              <span className="text-[#82adff]">09</span>
              <span className="mx-2 opacity-50">/</span>Contact
            </p>
            <h2 id="contact-title" className="display mt-6 text-[clamp(2.1rem,1.5rem+2.2vw,3.2rem)] leading-[1.08]">
              Let’s talk about medical imaging, <em className="text-[#82adff]">healthcare AI</em>, or a problem worth solving.
            </h2>
            <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-[#c0c8d6]">
              I’m glad to hear from research groups, clinicians and engineering teams — about collaborations, roles, or
              questions about any of the work on this page.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#e8ecf3] px-5 py-3 text-[0.92rem] font-medium text-[#0b1426] transition-transform hover:-translate-y-0.5"
              >
                <Mail size={16} aria-hidden="true" /> {profile.email}
              </a>
              <button
                type="button"
                onClick={copy}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-3 text-[0.88rem] text-[#e8ecf3] transition-colors hover:border-white/50"
                aria-label="Copy email address"
              >
                {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-end lg:col-span-5">
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {links.map(({ label, value, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-white"
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={18} className="text-[#82adff]" aria-hidden="true" />
                      <span>
                        <span className="block text-[0.95rem]">{label}</span>
                        <span className="block font-mono text-[0.75rem] text-[#8d97ab]">{value}</span>
                      </span>
                    </span>
                    <ArrowUpRight size={18} className="text-[#8d97ab] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li>
                <a href={profile.resume} download className="group flex items-center justify-between gap-4 py-4 hover:text-white">
                  <span className="flex items-center gap-3">
                    <Download size={18} className="text-[#82adff]" aria-hidden="true" />
                    <span>
                      <span className="block text-[0.95rem]">Resume</span>
                      <span className="block font-mono text-[0.75rem] text-[#8d97ab]">PDF · Dec 2026</span>
                    </span>
                  </span>
                  <ArrowUpRight size={18} className="text-[#8d97ab] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" aria-hidden="true" />
                </a>
              </li>
              <li className="flex items-center gap-3 py-4">
                <MapPin size={18} className="text-[#82adff]" aria-hidden="true" />
                <span>
                  <span className="block text-[0.95rem]">{profile.location}</span>
                  <span className="block font-mono text-[0.75rem] text-[#8d97ab]">IST · UTC+5:30</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
