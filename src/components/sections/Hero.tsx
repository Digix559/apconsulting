import Image from 'next/image';
import { Button } from '../ui/button';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

export function Hero() {
  const t = useTranslations('Hero');

  return (
    <section className="relative w-full min-h-[80vh] flex flex-col md:flex-row bg-brand-sand">
      {/* Left Content Area */}
      <div className="flex-1 flex flex-col justify-center px-8 md:px-16 lg:px-24 py-16 md:py-0">
        <div className="max-w-xl">
          <div className="mb-8 relative w-24 h-24">
            <Image 
              src="/AP_Consulting_Logo_Transparent.png" 
              alt="AP Consulting"
              fill
              className="object-contain object-left"
              priority
            />
          </div>
          
          <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-brand-navy mb-6 leading-tight">
            {t('title1')} <br className="hidden lg:block" />
            {t('title2')}
          </h1>
          
          <p className="text-lg md:text-xl text-foreground/80 mb-10 max-w-lg leading-relaxed">
            {t('subtitle')}
          </p>
          
          <Link href="/contact">
            <Button variant="outline" size="lg" className="font-semibold px-10">
              {t('button')}
            </Button>
          </Link>
        </div>
      </div>
      
      {/* Right Image Area */}
      <div className="flex-1 relative min-h-[40vh] md:min-h-full">
        <Image 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
          alt="Modern Architecture"
          fill
          className="object-cover grayscale"
          priority
        />
        {/* Overlay to match the mockup's geometric lines / mood slightly */}
        <div className="absolute inset-0 bg-brand-navy/10 mix-blend-multiply" />
      </div>
    </section>
  );
}
