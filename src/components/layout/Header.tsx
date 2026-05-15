import { Link } from '@/i18n/routing';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Header() {
  const t = useTranslations('Navigation');

  const navigation = [
    { name: t('home'), href: '/' },
    { name: t('about'), href: '/about' },
    { name: t('services'), href: '/services' },
    { name: t('clients'), href: '/clients' },
    { name: t('approach'), href: '/approach' },
    { name: t('contact'), href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-sand">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex-shrink-0">
          <Link href="/" className="flex items-center">
            <div className="relative h-12 w-12 mr-3">
              <Image 
                src="/AP_Consulting_Logo_Transparent.png" 
                alt="AP Consulting Logo" 
                fill
                className="object-contain"
                priority
              />
            </div>
            <span className="font-heading font-bold text-xl text-brand-navy hidden sm:block tracking-wide">
              AP CONSULTING
            </span>
          </Link>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                href={item.href as any}
                className="text-sm font-medium text-foreground/80 hover:text-brand-gold transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>
          
          <div className="border-l border-foreground/10 pl-8">
            <LanguageSwitcher />
          </div>
        </div>
        
        <div className="md:hidden flex items-center gap-4">
          <LanguageSwitcher />
          <button type="button" className="text-foreground p-2">
            <span className="sr-only">Open main menu</span>
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
