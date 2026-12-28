import { ArrowRight } from 'lucide-react';
import { Link } from '../router';

export function NotFoundPage() {
  return (
    <div className="max-w-[600px] mx-auto px-4 sm:px-6 pt-20 pb-20 text-center">
      <h1 className="font-display text-[36px] sm:text-[44px] text-charcoal">
        Bu sayfa bulunamadı
      </h1>
      <p className="mt-4 text-[16px] text-muted leading-relaxed">
        Aradığın bağlantı değişmiş olabilir. Ana sayfaya ya da kalori rehberine
        dönebilirsin.
      </p>
      <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 min-h-[52px] px-7 rounded-full bg-terracotta text-cream font-medium hover:bg-terracotta-dark transition-colors"
        >
          <span>Ana sayfaya dön</span>
        </Link>
        <Link
          href="/kalori"
          className="inline-flex items-center gap-1.5 text-[15px] font-medium text-charcoal hover:text-terracotta transition-colors"
        >
          <span>Kalori rehberi</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
