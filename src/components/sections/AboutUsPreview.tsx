import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Network, Users } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function AboutUsPreview() {
  const t = useTranslations('About');

  // get array of strings from translations
  const values = t.raw('values') as string[];
  const management = t.raw('management') as { name: string, role: string }[];

  return (
    <section className="w-full py-24 bg-brand-sand">
      <div className="container mx-auto px-4">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-gold text-center mb-16">
          {t('title')}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Corporate Values Card */}
          <Card className="relative pt-12 border-none shadow-md overflow-visible">
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-brand-navy rounded-full flex items-center justify-center text-white border-4 border-brand-sand">
              <Network size={28} />
            </div>
            <CardHeader className="text-center pb-2">
              <CardTitle className="text-xl tracking-wider text-brand-navy">{t('valuesTitle')}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4 mt-6">
                {values.map((value, idx) => (
                  <li key={idx} className="flex items-start text-brand-navy font-medium">
                    <span className="mr-3 text-brand-gold">❖</span>
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Management Card */}
          <Card className="relative pt-12 border-none shadow-md overflow-visible">
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-brand-navy rounded-full flex items-center justify-center text-white border-4 border-brand-sand">
              <Users size={28} />
            </div>
            <CardHeader className="text-center pb-2">
              <CardTitle className="text-xl tracking-wider text-brand-navy">{t('managementTitle')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-8 mt-6 text-center">
                {management.map((person, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <h4 className="font-bold text-lg text-brand-navy">{person.name}</h4>
                    <p className="text-brand-gold font-medium mt-1">{person.role}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
