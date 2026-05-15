import { useTranslations } from 'next-intl';

export default function TermsPage() {
  const t = useTranslations('Legal.terms');

  return (
    <div className="py-24 bg-white min-h-[80vh]">
      <div className="container mx-auto px-4 max-w-3xl prose prose-lg prose-blue text-brand-navy">
        <h1 className="font-heading text-4xl font-bold mb-10 text-brand-gold">{t('title')}</h1>
        
        <div className="space-y-8">
          <p className="text-lg font-medium">{t('intro')}</p>

          <section>
            <h2 className="text-2xl font-bold mb-4">{t('scope')}</h2>
            <p className="text-foreground/80">{t('scopeDesc')}</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">{t('services')}</h2>
            <p className="text-foreground/80">{t('servicesDesc')}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
