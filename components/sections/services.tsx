import { getContent } from '@/content';
import { Reveal } from '@/components/motion/reveal';

export function Services({ locale }: { locale: string }) {
  const c = getContent(locale);
  return (
    <section id="services" className="scroll-mt-24 bg-surface px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-12 text-center font-display text-4xl text-cream">{c.services.heading}</h2>
        <div className="grid gap-12 md:grid-cols-2">
          {c.services.categories.map((cat) => (
            <Reveal key={cat.title}>
              <h3 className="mb-6 font-display text-2xl text-gold">{cat.title}</h3>
              <ul className="space-y-4">
                {cat.items.map((item) => (
                  <li key={item.name} className="flex items-baseline justify-between gap-4 border-b border-sand/20 pb-2">
                    <span className="text-cream">{item.name}</span>
                    <span className="whitespace-nowrap text-sand">{item.price}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
