import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import { useTranslations } from 'next-intl';

export default function ClientsPage() {
  const t = useTranslations('Clients');
  const clients = t.raw('list') as string[];

  return (
    <div className="py-24 bg-brand-sand min-h-screen flex flex-col justify-center">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-brand-navy mb-12 text-center">
          {t('title')}
        </h1>
        
        <Card className="border-none shadow-lg overflow-hidden relative">
          <div className="absolute top-0 left-0 w-2 h-full bg-brand-gold" />
          <CardContent className="p-8 md:p-12">
            <p className="text-xl md:text-2xl text-brand-navy font-medium leading-relaxed mb-12 text-center text-balance">
              {t.rich('text', {
                highlight: (chunks) => <span className="text-brand-gold font-bold">{chunks}</span>
              })}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
              {clients.map((client, idx) => (
                <div key={idx} className="flex items-center text-brand-navy font-medium p-3 bg-white rounded-md shadow-sm">
                  <CheckCircle2 className="w-5 h-5 text-brand-gold mr-3 flex-shrink-0" />
                  <span>{client}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
