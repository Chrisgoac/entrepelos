import { getContent } from '@/content';
import { Reveal } from '@/components/motion/reveal';

export function Reviews({ locale }: { locale: string }) {
  const c = getContent(locale);
  if (c.reviews.items.length === 0) return null;
  return (
    <section id="reviews" className="scroll-mt-24 bg-surface px-6 py-24">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="mb-3 font-display text-4xl text-cream">{c.reviews.heading}</h2>
        {c.reviews.summary && (
          <p className="mb-12 text-sm uppercase tracking-widest text-gold">
            <span aria-hidden="true">★</span> {c.reviews.summary.rating} · {c.reviews.summary.count}{' '}
            {c.reviews.summary.source}
          </p>
        )}
        <div className="grid gap-8 md:grid-cols-2">
          {c.reviews.items.map((r, i) => (
            <Reveal key={i}>
              <figure className="rounded-lg border border-sand/20 p-8">
                {r.rating && (
                  <div className="mb-3 text-gold" aria-label={`${r.rating} / 5`}>
                    {'★'.repeat(r.rating)}
                  </div>
                )}
                <blockquote className="font-display text-xl italic text-cream">&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption className="mt-4 text-sm uppercase tracking-widest text-gold">{r.author}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
