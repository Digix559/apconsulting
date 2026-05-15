import Image from 'next/image';
import { useTranslations } from 'next-intl';

export function ContactPreview() {
  const t = useTranslations('Contact');

  return (
    <section className="w-full py-24 bg-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          {/* Left Logo Graphic */}
          <div className="flex justify-center md:justify-end">
            <div className="relative w-64 h-64 md:w-80 md:h-80">
               <Image 
                src="/AP_Consulting_Logo_Transparent.png" 
                alt="AP Consulting Logo"
                fill
                className="object-contain"
              />
            </div>
          </div>
          
          {/* Right Content Area */}
          <div className="flex flex-col space-y-10">
            <h2 className="font-heading text-4xl md:text-5xl font-medium text-brand-navy leading-tight">
              {t('title1')} <br/>
              {t('title2')}
            </h2>
            
            <div className="space-y-8 text-brand-navy font-medium text-sm">
              <div>
                <h4 className="font-bold tracking-widest text-brand-gold mb-3 uppercase">
                  AP CONSULTING GMBH
                </h4>
                <address className="not-italic space-y-1">
                  <p>Buchenweg 6</p>
                  <p>FL-9490 Vaduz</p>
                  <p>Liechtenstein</p>
                  <p className="pt-2 opacity-70">Handelsregister-Nr.: FL-0002.727.534-8</p>
                </address>
              </div>
              
              <div>
                <h4 className="font-bold tracking-widest text-brand-gold mb-3 uppercase">
                  {t('directContact')}
                </h4>
                <a href="mailto:info@AP-Consulting.li" className="hover:text-brand-gold transition-colors">
                  info@AP-Consulting.li
                </a>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
