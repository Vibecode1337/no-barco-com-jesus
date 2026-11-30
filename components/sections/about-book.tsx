import Image from 'next/image';
import { KiwifyPurchaseLink } from '@/components/purchase-links';
import { siteContent } from '@/lib/site-content';

export function AboutBook() {
  return (
    <section id="livro" className="about-section section-space scroll-mt-24">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:gap-24">
          <header className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow">Conheça a obra</p>
            <h2 className="section-title mt-5">{siteContent.about.heading}</h2>
            <figure className="about-author-photo mt-10">
              <Image
                alt="Simone Leite lendo No Barco com Jesus"
                height="1536"
                sizes="(max-width: 1024px) calc(100vw - 2rem), 330px"
                src="/images/simone-leite-lendo.jpg"
                width="1152"
              />
              <figcaption>A autora durante a leitura da obra</figcaption>
            </figure>
          </header>

          <div className="about-editorial space-y-5 py-7 text-base leading-8 text-muted-foreground sm:py-9">
            {siteContent.about.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={index === 0 ? 'editorial-lead' : undefined}
              >
                {paragraph}
              </p>
            ))}
            <KiwifyPurchaseLink className="mt-2" />
          </div>
        </div>
      </div>
    </section>
  );
}
