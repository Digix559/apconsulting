import { useTranslations } from 'next-intl';

export default function ImpressumPage() {
  const t = useTranslations('Legal.impressum');

  return (
    <div className="py-24 bg-white min-h-[80vh]">
      <div className="container mx-auto px-4 max-w-3xl prose prose-lg prose-blue text-brand-navy">
        <h1 className="font-heading text-4xl font-bold mb-10 text-brand-gold">{t('title')}</h1>
        
        <div className="space-y-6">
          <div>
            <p className="font-bold text-xl">{t('company')}</p>
            <p className="mt-2 text-foreground/80">
              {t('address1')}<br/>
              {t('address2')}<br/>
              {t('address3')}
            </p>
          </div>

          <div>
            <p><strong>E-Mail:</strong> <a href={`mailto:${t('email')}`} className="text-brand-navy hover:text-brand-gold transition-colors">{t('email')}</a></p>
            <p className="mt-2"><strong>{t('register')}</strong></p>
          </div>

          <div className="pt-6 border-t border-brand-sand">
            <p><strong>{t('management')}</strong></p>
            <p className="mt-2 text-foreground/80">{t('directors')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
