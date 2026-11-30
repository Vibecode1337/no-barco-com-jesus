import { siteContent } from '@/lib/site-content';

export function AudienceSection() {
  return (
    <section
      id="sobre"
      aria-labelledby="audience-heading"
      className="scroll-mt-28 pb-16 sm:pb-24"
    >
      <div className="container-shell">
        <div className="grid gap-8 border-y border-border py-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">Para quem é esta leitura</p>
            <h2
              id="audience-heading"
              className="mt-5 max-w-lg font-heading text-3xl leading-tight sm:text-4xl"
            >
              {siteContent.audience.heading}
            </h2>
          </div>
          <div className="space-y-7 text-base leading-7 text-foreground/85">
            <ul className="list-disc space-y-4 pl-5 text-base leading-7 text-foreground/85 marker:text-primary">
              {siteContent.audience.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            {siteContent.audience.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
