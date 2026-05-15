import { useTranslations } from 'next-intl';

export function ServicesList() {
  const t = useTranslations('Services');
  const services = t.raw('list') as { title: string, desc: string }[];

  return (
    <section className="w-full py-24 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-gold text-center mb-16 uppercase">
          {t('title')}
        </h2>
        
        <div className="space-y-12">
          {services.map((service, idx) => (
            <div key={idx} className="text-center">
              <h3 className="font-bold text-lg md:text-xl text-brand-navy mb-2">
                {service.title}
              </h3>
              <p className="text-foreground/80 font-medium">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
