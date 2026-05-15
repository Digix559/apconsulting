import { Card, CardContent } from "@/components/ui/card";
import { useTranslations } from 'next-intl';

export default function ContactPage() {
  const t = useTranslations('Contact');

  return (
    <div className="py-24 bg-brand-sand/30 min-h-[80vh] flex flex-col justify-center">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-16">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-brand-navy mb-6">
            {t('pageTitle')}
          </h1>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        {/* Contact Info Centered */}
        <Card className="border-none shadow-xl bg-brand-navy text-white text-center">
          <CardContent className="p-8 md:p-16 space-y-12">
            <div>
              <h3 className="font-heading text-3xl font-bold text-brand-gold mb-6">
                AP Consulting GmbH
              </h3>
              <div className="space-y-2 opacity-90 text-lg md:text-xl font-medium tracking-wide">
                <p>Buchenweg 6</p>
                <p>FL-9490 Vaduz</p>
                <p>Liechtenstein</p>
              </div>
            </div>

            <div className="pt-8 border-t border-white/20">
              <h4 className="font-heading font-semibold text-brand-gold mb-4 uppercase tracking-widest text-sm">
                {t('directContact')}
              </h4>
              <p className="text-xl md:text-2xl font-medium">
                <a href="mailto:info@AP-Consulting.li" className="hover:text-brand-gold transition-colors">
                  info@AP-Consulting.li
                </a>
              </p>
            </div>

            <div className="pt-8 border-t border-white/20">
              <p className="opacity-70 text-sm tracking-widest">
                Handelsregister-Nr.: FL-0002.727.534-8
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
