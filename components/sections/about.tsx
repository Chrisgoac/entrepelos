import { getContent } from '@/content';
import { Reveal } from '@/components/motion/reveal';

export function About({ locale }: { locale: string }) {
  const c = getContent(locale);
  return (
    <section id="about" className="mx-auto max-w-3xl scroll-mt-24 px-6 py-24">
      <Reveal>
        <h2 className="mb-8 text-center font-display text-4xl text-cream">{c.about.heading}</h2>
        {c.about.paragraphs.map((p, i) => (
          <p key={i} className="mb-4 text-center text-lg leading-relaxed text-sand">{p}</p>
        ))}
      </Reveal>
    </section>
  );
}
