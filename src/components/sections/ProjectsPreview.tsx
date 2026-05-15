import Image from 'next/image';
import { useTranslations } from 'next-intl';

export function ProjectsPreview() {
  const t = useTranslations('Projects');
  const areas = t.raw('areas') as string[];

  return (
    <section className="w-full bg-brand-sand">
      <div className="flex flex-col md:flex-row">
        {/* Left Image Area */}
        <div className="w-full md:w-1/2 relative min-h-[400px] md:min-h-[500px]">
          <Image 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
            alt="Glass Building"
            fill
            className="object-cover grayscale"
          />
          <div className="absolute inset-0 bg-brand-navy/5 mix-blend-multiply" />
        </div>
        
        {/* Right Content Area */}
        <div className="w-full md:w-1/2 flex flex-col justify-center px-8 md:px-16 py-16">
          <h2 className="font-heading text-3xl md:text-4xl font-normal text-brand-navy mb-10 leading-tight">
            {t('title1')} <br/>
            {t('title2')}
          </h2>
          
          <h4 className="font-bold text-sm tracking-widest text-brand-gold mb-6 uppercase">
            {t('focus')}
          </h4>
          
          <ul className="space-y-4">
            {areas.map((area, idx) => (
              <li key={idx} className="flex items-center text-brand-navy font-medium">
                <span className="mr-3 text-brand-navy text-lg leading-none">❖</span>
                <span>{area}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
