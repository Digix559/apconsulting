import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';

export function Footer() {
  const t = useTranslations('Footer');
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: 'Impressum', href: '/legal/impressum' },
    { name: 'Privacy Policy', href: '/legal/privacy-policy' },
    { name: 'Cookie Settings', href: '/legal/cookie-settings' },
    { name: 'Terms / AGB', href: '/legal/terms' },
    { name: 'Disclaimer', href: '/legal/disclaimer' },
  ];

  return (
    <footer className="bg-brand-navy text-brand-sand py-12 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="font-heading font-bold text-2xl mb-4 text-brand-gold">
              AP CONSULTING GMBH
            </h3>
            <p className="max-w-md text-sm opacity-80 leading-relaxed text-balance">
              {t('text')}
            </p>
          </div>
          
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4 text-white">{t('contact')}</h4>
            <address className="not-italic text-sm opacity-80 space-y-2">
              <p>Buchenweg 6</p>
              <p>FL-9490 Vaduz</p>
              <p>Liechtenstein</p>
              <p className="pt-2">
                <a href="mailto:info@AP-Consulting.li" className="hover:text-brand-gold transition-colors">
                  info@AP-Consulting.li
                </a>
              </p>
            </address>
          </div>
          
          <div>
            <h4 className="font-heading font-semibold text-lg mb-4 text-white">{t('legal')}</h4>
            <ul className="space-y-2 text-sm opacity-80">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    href={link.href as any} 
                    className="hover:text-brand-gold transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs opacity-60">
          <p>&copy; {currentYear} AP Consulting GmbH. {t('rights')}</p>
          <p className="mt-2 md:mt-0">Handelsregister-Nr.: FL-0002.727.534-8</p>
        </div>
      </div>
    </footer>
  );
}
