import { SOCIAL_LINKS, SUPPORT_EMAIL } from '../config';
import { Link } from '../router';
import { BrandLogo } from './BrandLogo';

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-cream mt-20 pb-24 md:pb-12">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4 space-y-3">
            <Link href="/" className="inline-flex">
              <BrandLogo size="sm" />
            </Link>
            <p className="text-sm text-muted leading-relaxed max-w-[28ch]">
              Fotoğrafını çek, kalori ve makrolarını saniyeler içinde öğren. Türk ve
              dünya mutfağını tanır.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="font-medium text-charcoal">Keşfet</p>
            <ul className="space-y-2 text-muted">
              <li>
                <Link href="/kalori" className="hover:text-charcoal transition-colors">
                  Kalori Rehberi
                </Link>
              </li>
              <li>
                <Link
                  href="/nasil-hesapliyoruz"
                  className="hover:text-charcoal transition-colors"
                >
                  Nasıl Hesaplıyoruz
                </Link>
              </li>
              <li>
                <Link href="/sss" className="hover:text-charcoal transition-colors">
                  SSS
                </Link>
              </li>
              <li>
                <Link href="/abonelik" className="hover:text-charcoal transition-colors">
                  Abonelik
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-2.5 text-sm">
            <p className="font-medium text-charcoal">Yasal</p>
            <ul className="space-y-2 text-muted">
              <li>
                <Link href="/privacy" className="hover:text-charcoal transition-colors">
                  Gizlilik Politikası
                </Link>
              </li>
              <li>
                <Link
                  href="/gizlilik#aydinlatma-metni"
                  className="hover:text-charcoal transition-colors"
                >
                  Aydınlatma Metni
                </Link>
              </li>
              <li>
                <Link href="/kosullar" className="hover:text-charcoal transition-colors">
                  Kullanım koşulları
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="font-medium text-charcoal">İletişim</p>
            <ul className="space-y-2 text-muted">
              <li>
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="hover:text-charcoal transition-colors"
                >
                  {SUPPORT_EMAIL}
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-charcoal transition-colors"
                >
                  Instagram · @porsiyonum.ai
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-charcoal transition-colors"
                >
                  LinkedIn · Porsiyonum AI
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-muted">
          <p>© 2026 Porsiyonum AI</p>
          <p>iPhone için geliştiriliyor · Türkçe</p>
        </div>
      </div>
    </footer>
  );
}
