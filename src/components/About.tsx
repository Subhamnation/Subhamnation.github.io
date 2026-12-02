import Section from './Section';
import { delay } from '../lib/style';

export default function About() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title={
        <>
          An engineer’s view of the image, <em className="text-accent">a clinician’s question</em> behind it.
        </>
      }
    >
      <div className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-9 md:col-start-4">
          <p className="reveal font-serif text-[1.45rem] leading-snug text-ink sm:text-[1.7rem]">
            I work where engineering meets medicine — turning medical images into quantitative evidence that a
            clinician can act on.
          </p>
          <p className="reveal mt-5 max-w-2xl text-[1.04rem] leading-[1.8] text-ink-2" style={delay(60)}>
            My work spans segmentation, radiomics, explainable models and the real-time systems that carry them into
            clinical workflows.
          </p>
        </div>
      </div>
    </Section>
  );
}
