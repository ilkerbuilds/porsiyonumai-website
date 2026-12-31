import { SITE_NAME, SUPPORT_EMAIL } from '../config';
import { Link } from '../router';

export function PrivacyPage() {
  return (
    <article className="max-w-[760px] mx-auto px-5 sm:px-6 pt-10 sm:pt-14 pb-10 break-words">
      <nav aria-label="Sayfa yolu" className="text-[13px] text-muted mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-charcoal transition-colors">
          Ana sayfa
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-charcoal">KVKK Aydınlatma Metni</span>
      </nav>

      <h1 className="font-display text-[34px] sm:text-[44px] leading-[1.1] tracking-[-0.02em] text-charcoal">
        KVKK Aydınlatma Metni
      </h1>
      <p className="mt-4 text-[16px] text-muted leading-relaxed max-w-[65ch]">
        Bu aydınlatma metni, {SITE_NAME} web sitesi ve bekleme listesi kapsamında
        işlenen kişisel verilere ilişkin sade bir bilgilendirmedir. Uygulama içi veri
        işleme detayları için{' '}
        <Link
          href="/privacy"
          className="text-terracotta underline underline-offset-2 hover:text-terracotta-dark transition-colors"
        >
          Genel Gizlilik Politikası
        </Link>{' '}
        sayfasını inceleyebilirsin.
      </p>

      <div id="aydinlatma-metni" className="mt-10 space-y-9 border-t border-line pt-8 scroll-mt-24">
        <section>
          <h2 className="font-display text-[24px] text-charcoal">
            1. Veri sorumlusu
          </h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed max-w-[65ch]">
            {SITE_NAME} — İletişim:{' '}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="text-charcoal underline underline-offset-2 hover:text-terracotta transition-colors"
            >
              {SUPPORT_EMAIL}
            </a>
          </p>
        </section>

        <section>
          <h2 className="font-display text-[24px] text-charcoal">
            2. İşlenen veriler
          </h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed max-w-[65ch]">
            Bekleme listesi için bıraktığın e-posta adresi ve siteyi kullanırken oluşan
            temel teknik erişim kayıtları.
          </p>
        </section>

        <section>
          <h2 className="font-display text-[24px] text-charcoal">
            3. İşleme amacı
          </h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed max-w-[65ch]">
            Uygulama yayına çıktığında sana haber vermek, sorularını yanıtlamak ve site
            güvenliğini sağlamak.
          </p>
        </section>

        <section>
          <h2 className="font-display text-[24px] text-charcoal">
            4. Paylaşım ve saklama
          </h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed max-w-[65ch]">
            Verilerin reklam amacıyla satılmaz ve paylaşılmaz; yalnızca hizmetin
            gerektirdiği altyapı sağlayıcılarıyla sınırlı olarak işlenir. İşleme amacı
            ortadan kalktığında veya talebin üzerine silinir.
          </p>
        </section>

        <section>
          <h2 className="font-display text-[24px] text-charcoal">
            5. KVKK kapsamındaki hakların
          </h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed max-w-[65ch]">
            KVKK madde 11 kapsamındaki bilgi talep etme, düzeltme ve silme hakların için{' '}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="text-charcoal underline underline-offset-2 hover:text-terracotta transition-colors"
            >
              {SUPPORT_EMAIL}
            </a>{' '}
            adresine yazabilirsin.
          </p>
        </section>

        <p className="text-[13px] text-muted pt-4 border-t border-line">
          Son güncelleme: 30 Aralık 2026
        </p>
      </div>
    </article>
  );
}

