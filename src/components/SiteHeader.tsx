import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useRouter } from '../router';
import { BrandLogo } from './BrandLogo';
import { CtaButton } from './CtaButton';

const NAV_ITEMS = [
  { href: '/', label: 'Ana sayfa' },
  { href: '/kalori', label: 'Kalori Rehberi' },
  { href: '/nasil-hesapliyoruz', label: 'Nasıl Hesaplıyoruz' },
  { href: '/sss', label: 'SSS' },
];

export function SiteHeader() {
  const { pathname } = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-sm border-b border-line">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-[64px] flex items-center justify-between gap-4 lg:gap-8">
        <Link href="/" className="shrink-0" aria-label="Porsiyonum AI ana sayfa">
          <BrandLogo size="sm" />
        </Link>

        <nav
          aria-label="Ana menü"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-[14px] font-medium text-muted"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-charcoal ${
                  active
                    ? 'text-charcoal underline decoration-terracotta underline-offset-8 decoration-2'
                    : ''
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden md:block">
            <CtaButton location="menu" size="sm" />
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            className="btn-press md:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full text-charcoal hover:bg-sand cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobil menü"
          className="drawer-enter md:hidden border-t border-line bg-cream px-4 pb-5 pt-3"
        >
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block py-3 px-2 rounded-lg text-[15px] font-medium transition-colors ${
                      active ? 'text-terracotta bg-sand/70' : 'text-charcoal hover:bg-sand/50'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 pt-3 border-t border-line">
            <CtaButton location="menu" size="md" fullWidth />
          </div>
        </nav>
      )}
    </header>
  );
}
