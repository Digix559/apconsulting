import Image from 'next/image';
import { useTranslations } from 'next-intl';

export function Quote() {
  const t = useTranslations('Quote');

  return (
    <section className="w-full py-20 bg-brand-sand">
      <div className="container mx-auto px-4 flex flex-col items-center">
        <div className="mb-8 w-24 h-24 relative">
           <Image 
            src="/AP_Consulting_Logo_Transparent.png" 
            alt="AP Consulting Logo"
            fill
            className="object-contain"
          />
        </div>
        
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-medium text-brand-navy text-center max-w-3xl leading-snug mb-16">
          {t('text1')} <br/>{t('text2')}
        </h2>
      </div>
      
      <div className="w-full h-[400px] relative">
        <Image 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
          alt="Architecture"
          fill
          className="object-cover grayscale"
        />
        <div className="absolute inset-0 bg-brand-navy/10 mix-blend-multiply" />
      </div>
    </section>
  );
}
