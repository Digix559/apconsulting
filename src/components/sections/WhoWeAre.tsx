import Image from 'next/image';
import { useTranslations } from 'next-intl';

export function WhoWeAre() {
  const t = useTranslations('WhoWeAre');

  return (
    <section className="relative w-full py-24 bg-white overflow-hidden">
      {/* Background Watermark Logo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 opacity-[0.03] pointer-events-none">
        <Image 
          src="/AP_Consulting_Logo_Transparent.png" 
          alt="AP Consulting Watermark"
          fill
          className="object-contain"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
        <div className="mb-8 w-24 h-24 relative opacity-40">
           <Image 
            src="/AP_Consulting_Logo_Transparent.png" 
            alt="AP Consulting Logo"
            fill
            className="object-contain grayscale"
          />
        </div>
        
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-gold mb-10">
          {t('title')}
        </h2>
        
        <div className="max-w-4xl space-y-6 text-lg md:text-xl text-brand-navy leading-relaxed font-medium">
          <p>{t('p1')}</p>
          <p>{t('p2')}</p>
        </div>
      </div>
    </section>
  );
}
