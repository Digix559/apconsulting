import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Building2, Globe, Layout, LineChart, Target } from "lucide-react";
import { useTranslations } from 'next-intl';
import React from 'react';

export default function ServicesPage() {
  const t = useTranslations('Services');
  const servicesRaw = t.raw('list') as { title: string, short: string, items: string[] }[];
  
  const icons = [
    <Target key="i1" className="w-8 h-8" />,
    <Briefcase key="i2" className="w-8 h-8" />,
    <Building2 key="i3" className="w-8 h-8" />,
    <Layout key="i4" className="w-8 h-8" />,
    <Target key="i5" className="w-8 h-8" />, // Placeholder for property rights
    <LineChart key="i6" className="w-8 h-8" />,
    <Globe key="i7" className="w-8 h-8" />
  ];

  const services = servicesRaw.map((s, i) => ({
    ...s,
    id: `service-${i}`,
    icon: icons[i] || <Target className="w-8 h-8" />
  }));

  return (
    <div className="py-24 bg-white min-h-screen">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-brand-navy mb-6">
            {t('title')}
          </h1>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service) => (
            <Card key={service.id} id={service.id} className="border-brand-sand shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-start gap-4 pb-4">
                <div className="p-3 bg-brand-sand rounded-lg text-brand-navy shrink-0">
                  {service.icon}
                </div>
                <div>
                  <CardTitle className="text-xl text-brand-navy leading-tight mb-2">
                    {service.title}
                  </CardTitle>
                  <p className="text-sm font-medium text-brand-gold">
                    {service.short}
                  </p>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mt-2">
                  {service.items.map((item, idx) => (
                    <li key={idx} className="flex items-start text-sm text-brand-navy/80">
                      <span className="mr-2 text-brand-navy">●</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
