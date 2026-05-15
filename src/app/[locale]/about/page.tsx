import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import { useTranslations } from 'next-intl';

export default function AboutPage() {
  const t = useTranslations('About');
  
  const blocks = t.raw('profile') as string[];
  const values = t.raw('coreValues') as string[];

  return (
    <div className="py-24 bg-brand-sand/30 min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-brand-navy mb-12 text-center">
          {t('title')}
        </h1>
        
        <div className="prose prose-lg prose-blue mx-auto mb-16 text-brand-navy leading-relaxed font-medium">
          <p>{t('text')}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle className="text-2xl text-brand-gold">{t('profileTitle')}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {blocks.map((block, idx) => (
                  <li key={idx} className="flex items-center text-brand-navy font-medium">
                    <CheckCircle2 className="w-5 h-5 text-brand-navy mr-3 flex-shrink-0" />
                    <span>{block}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-none shadow-md bg-brand-navy text-white">
            <CardHeader>
              <CardTitle className="text-2xl text-brand-gold">{t('coreValuesTitle')}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col justify-center h-[calc(100%-4rem)]">
              <div className="space-y-6">
                {values.map((value, idx) => (
                  <div key={idx} className="text-2xl font-heading font-medium tracking-wide">
                    {value}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
