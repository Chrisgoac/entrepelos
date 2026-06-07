import Image from 'next/image';
import { getContent } from '@/content';
import { Reveal } from '@/components/motion/reveal';

export function Gallery({ locale }: { locale: string }) {
  const c = getContent(locale);
  return (
    <section id="gallery" className="scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-center font-display text-4xl text-cream">{c.gallery.heading}</h2>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {c.gallery.images.map((img, i) => (
            <Reveal key={img.src} delay={i * 0.05}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
