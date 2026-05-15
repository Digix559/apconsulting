"use client";

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const handleLocaleChange = (newLocale: 'en' | 'de') => {
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <div className="flex items-center space-x-2">
      <button
        onClick={() => handleLocaleChange('en')}
        className={`text-sm font-semibold transition-colors ${
          locale === 'en' ? 'text-brand-gold' : 'text-foreground/50 hover:text-brand-gold'
        }`}
      >
        EN
      </button>
      <span className="text-foreground/30 text-sm">|</span>
      <button
        onClick={() => handleLocaleChange('de')}
        className={`text-sm font-semibold transition-colors ${
          locale === 'de' ? 'text-brand-gold' : 'text-foreground/50 hover:text-brand-gold'
        }`}
      >
        DE
      </button>
    </div>
  );
}
