import { useTranslations } from 'next-intl';

export default function ApproachPage() {
  const t = useTranslations('Approach');
  const stepsRaw = t.raw('steps') as { title: string, desc: string }[];
  
  const steps = stepsRaw.map((step, idx) => ({
    ...step,
    number: `0${idx + 1}`
  }));

  return (
    <div className="py-24 bg-white min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-20">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-brand-navy mb-6">
            {t('title')}
          </h1>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-brand-sand">
          {steps.map((step, idx) => (
            <div key={idx} className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active`}>
              {/* Icon / Number */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-brand-gold text-brand-navy font-bold text-sm shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                {step.number}
              </div>
              
              {/* Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-brand-sand/30 p-6 rounded border border-brand-sand shadow-sm hover:shadow-md transition-shadow">
                <h3 className="font-heading font-bold text-xl text-brand-navy mb-2">{step.title}</h3>
                <p className="text-brand-navy/80 font-medium">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
