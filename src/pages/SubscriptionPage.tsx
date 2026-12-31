import { SUPPORT_EMAIL } from '../config';
import { Link } from '../router';

export function SubscriptionPage() {
  return (
    <article className="max-w-[760px] mx-auto px-5 sm:px-6 pt-10 sm:pt-14 pb-10 break-words">
      <nav aria-label="Sayfa yolu" className="text-[13px] text-muted mb-6 flex items-center gap-2">
        <Link href="/" className="hover:text-charcoal transition-colors">
          Ana sayfa
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-charcoal">Abonelik</span>
      </nav>

      <h1 className="font-display text-[34px] sm:text-[44px] leading-[1.1] tracking-[-0.02em] text-charcoal">
        Aboneliğini yönet
      </h1>
      <p className="mt-4 text-[17px] text-muted leading-relaxed">
        Porsiyonum AI aboneliğini istediğin zaman iPhone&apos;unun Ayarlar bölümünden
        yönetebilir veya iptal edebilirsin.
      </p>

      <div className="mt-10 space-y-8 border-t border-line pt-8">
        <section>
          <h2 className="font-display text-[24px] text-charcoal">
            Aboneliğimi nasıl yönetirim ya da iptal ederim?
          </h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed">
            Abonelik işlemleri doğrudan Apple hesabın üzerinden yürütülür. İptal etmek
            veya plan değiştirmek için şu adımları izle:
          </p>
          <ol className="mt-4 space-y-3 text-[16px] text-charcoal">
            <li className="rounded-[14px] bg-card border border-line px-5 py-4">
              <span className="text-terracotta font-medium tabular-nums mr-2.5">1.</span>
              iPhone&apos;unda <strong>Ayarlar</strong> uygulamasını aç.
            </li>
            <li className="rounded-[14px] bg-card border border-line px-5 py-4">
              <span className="text-terracotta font-medium tabular-nums mr-2.5">2.</span>
              En üstteki <strong>[adın]</strong> bölümüne dokun.
            </li>
            <li className="rounded-[14px] bg-card border border-line px-5 py-4">
              <span className="text-terracotta font-medium tabular-nums mr-2.5">3.</span>
              <strong>Abonelikler</strong> seçeneğine gir.
            </li>
            <li className="rounded-[14px] bg-card border border-line px-5 py-4">
              <span className="text-terracotta font-medium tabular-nums mr-2.5">4.</span>
              Listeden <strong>Porsiyonum AI</strong>&apos;ı seç ve planını yönet veya
              aboneliği iptal et.
            </li>
          </ol>
        </section>

        <section>
          <h2 className="font-display text-[24px] text-charcoal">
            Ücretsiz deneme hakkında
          </h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed max-w-[65ch]">
            Yıllık planda ilk 1 hafta ücretsiz deneme sunulur. Deneme süresi bitmeden
            önce yukarıdaki adımlarla iptal edersen herhangi bir ücret alınmaz.
          </p>
        </section>

        <section>
          <h2 className="font-display text-[24px] text-charcoal">Destek</h2>
          <p className="mt-3 text-[16px] text-muted leading-relaxed">
            Abonelikle ilgili bir sorun yaşarsan{' '}
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="text-charcoal underline underline-offset-2 hover:text-terracotta"
            >
              {SUPPORT_EMAIL}
            </a>{' '}
            adresine yazabilirsin.
          </p>
        </section>
      </div>
    </article>
  );
}
