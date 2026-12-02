import { ArrowUp } from 'lucide-react';
import BackgroundFX from './components/BackgroundFX';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Affiliations from './components/Affiliations';
import About from './components/About';
import Experience from './components/Experience';
import Education from './components/Education';
import Publications from './components/Publications';
import Projects from './components/Projects';
import Interests from './components/Interests';
import Skills from './components/Skills';
import Recognition from './components/Recognition';
import Contact from './components/Contact';
import { profile } from './data/content';
import { useReveal, useTheme } from './lib/hooks';

export default function App() {
  const { theme, toggle } = useTheme();
  useReveal();

  return (
    <>
      <BackgroundFX />
      <Nav theme={theme} onToggleTheme={toggle} />
      <main id="main">
        <Hero />
        <Affiliations />
        <About />
        <Experience />
        <Education />
        <Publications />
        <Projects />
        <Interests />
        <Skills />
        <Recognition />
        <Contact />
      </main>
      <footer className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-10 text-[0.82rem] text-muted sm:flex-row sm:items-center sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name} · Bengaluru, India
        </p>
        <div className="flex items-center gap-5">
          <a className="link hover:text-ink" href={`mailto:${profile.email}`}>
            Email
          </a>
          <a className="link hover:text-ink" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="link hover:text-ink" href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="#top" className="inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 hover:text-ink" aria-label="Back to top">
            <ArrowUp size={13} aria-hidden="true" /> Top
          </a>
        </div>
      </footer>
    </>
  );
}
