import { BookPlaceholder } from '@/components/book-placeholder';
import { KiwifyPurchaseLink } from '@/components/purchase-links';
import { siteContent } from '@/lib/site-content';

export function ClosingSection() {
  return (
    <section className="closing-section overflow-hidden bg-primary text-primary-foreground">
      <div className="container-shell grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[.58fr_1.42fr] lg:gap-20">
        <div className="closing-section__book">
          <BookPlaceholder compact label="No Barco com Jesus · Simone Leite" />
        </div>
        <div className="relative z-10">
          <p className="text-xs font-semibold uppercase tracking-[.2em] text-primary-foreground/60">
            O próximo capítulo começa aqui
          </p>
          <h2 className="mt-6 max-w-3xl font-heading text-4xl leading-[1.08] tracking-[-.035em] sm:text-5xl lg:text-6xl">
            {siteContent.closing.heading}
          </h2>
          <div className="mt-6 max-w-xl space-y-4 text-base leading-7 text-primary-foreground/90">
            {siteContent.closing.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <KiwifyPurchaseLink className="mt-9 bg-primary-foreground text-primary hover:bg-primary-foreground/90" />
          <p className="mt-4 text-sm leading-6 text-primary-foreground">
            <a href="#comprar" className="underline underline-offset-4">
              Também disponível na Amazon e em edição física autografada.
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
