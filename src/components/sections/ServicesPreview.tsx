import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { FileText, BarChart3, PieChart } from 'lucide-react';
import { useTranslations } from 'next-intl';
import React from 'react';

export function ServicesPreview() {
  const t = useTranslations('WhatWeDo');

  const servicesRaw = t.raw('services') as { title: string, items: string[] }[];
  
  // Assign icons based on index since we can't store JSX in JSON
  const services = servicesRaw.map((service, idx) => ({
    ...service,
    icon: idx === 0 ? <FileText size={28} /> : idx === 1 ? <BarChart3 size={28} /> : <PieChart size={28} />
  }));

  return (
    <section className="w-full py-24 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-brand-gold text-center mb-16">
          {t('title')}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, idx) => (
            <Card key={idx} className="relative pt-12 border-none shadow-md overflow-visible bg-brand-sand/30">
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-brand-navy rounded-full flex items-center justify-center text-white border-4 border-white">
                {service.icon}
              </div>
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-lg tracking-wider text-brand-navy uppercase">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4 mt-6">
                  {service.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start text-brand-navy text-sm font-medium">
                      <span className="mr-3 text-brand-navy mt-1 text-xs">●</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
